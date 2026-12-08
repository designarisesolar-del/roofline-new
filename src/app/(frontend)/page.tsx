import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import { BRAND, PRODUCTS } from '@/lib/brand'

export const dynamic = "force-dynamic"

export default async function Home() {
  const payload = await getPayload({ config })
  const [{ totalDocs }, featured] = await Promise.all([
    payload.count({ collection: 'retailers', where: { active: { equals: true } } }),
    payload.find({ collection: 'retailers', where: { featured: { equals: true } }, limit: 5 }),
  ])
  return (
    <>
      <header className="hero"><div className="wrap">
        <div className="nav">
          <Link href="/" className="logo">{BRAND.name}</Link>
          <nav><Link href="/find">All retailers</Link><Link href="/find?product=battery">Batteries</Link><Link href="/find?product=hot-water">Hot water</Link></nav>
        </div>
        <h1>{BRAND.tagline}</h1>
        <p>Enter your postcode or suburb. We list only retailers on the NETCC or Solar Victoria registers.</p>
        <form className="search" action="/find" role="search">
          <input type="text" name="q" placeholder="Postcode or suburb" aria-label="Postcode or suburb" />
          <button type="submit">Show retailers</button>
          <div className="chips" style={{ width: '100%' }}>
            {PRODUCTS.map(p => (
              <label key={p.value}><input type="radio" name="product" value={p.value} /><span>{p.label}</span></label>
            ))}
          </div>
        </form>
      </div></header>

      <section><div className="wrap">
        <h2>What are you after?</h2>
        <ul className="rows">
          {PRODUCTS.map(p => (
            <li key={p.value}>
              <Link href={`/find?product=${p.value}`}><h3>{p.label}</h3><span className="meta">{p.note}</span></Link>
              <Link href={`/find?product=${p.value}`} className="meta">See retailers</Link>
            </li>
          ))}
        </ul>
      </div></section>

      <section className="band"><div className="wrap">
        <h2>Featured retailers</h2>
        {featured.docs.length === 0 ? (
          <p className="meta">No featured retailers yet. Tick “featured” on a retailer in the admin panel.</p>
        ) : (
          <ul className="rows">
            {featured.docs.map(r => (
              <li key={r.id}>
                <Link href={`/retailers/${r.slug}`}><h3>{r.name}</h3><span className="meta">{r.suburb}, {r.state}</span></Link>
                <span>{r.netcc && <span className="tag">NETCC</span>}{r.solarVic && <span className="tag">Solar Vic</span>}</span>
              </li>
            ))}
          </ul>
        )}
        <p className="meta" style={{ marginTop: '1.5rem' }}>{totalDocs.toLocaleString('en-AU')} active retailers in the directory.</p>
      </div></section>
    </>
  )
}
