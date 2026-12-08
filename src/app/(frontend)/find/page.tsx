import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import { PRODUCTS, STATES } from '@/lib/brand'

type SP = { q?: string; product?: string; state?: string }

export default async function Find({ searchParams }: { searchParams: Promise<SP> }) {
  const { q = '', product, state } = await searchParams
  const payload = await getPayload({ config })
  const and: any[] = [{ active: { equals: true } }]
  if (product) and.push({ products: { contains: product } })
  if (state) and.push({ state: { equals: state } })
  if (q) and.push({ or: [
    { postcode: { equals: q } }, { suburb: { like: q } }, { name: { like: q } },
  ] })
  const res = await payload.find({ collection: 'retailers', where: { and }, sort: '-featured', limit: 30 })

  const href = (p: Partial<SP>) => {
    const sp = new URLSearchParams(Object.entries({ q, product, state, ...p }).filter(([, v]) => v) as [string, string][])
    return `/find?${sp}`
  }
  return (
    <main className="wrap" style={{ padding: '2rem 1.25rem 4rem' }}>
      <Link href="/" className="logo">Roofline</Link>
      <h1 style={{ fontSize: '2.6rem', margin: '2rem 0 1rem' }}>{res.totalDocs} retailers{q && ` for “${q}”`}</h1>
      <div className="filters" aria-label="Product">
        <Link href={href({ product: undefined })} aria-current={!product}>All products</Link>
        {PRODUCTS.map(p => <Link key={p.value} href={href({ product: p.value })} aria-current={product === p.value}>{p.label}</Link>)}
      </div>
      <div className="filters" aria-label="State">
        <Link href={href({ state: undefined })} aria-current={!state}>All states</Link>
        {STATES.map(s => <Link key={s} href={href({ state: s })} aria-current={state === s}>{s}</Link>)}
      </div>
      {res.docs.length === 0 ? (
        <p>No retailers match. Try a nearby postcode, or clear a filter above.</p>
      ) : (
        <ul className="rows">
          {res.docs.map(r => (
            <li key={r.id}>
              <Link href={`/retailers/${r.slug}`}><h3>{r.name}</h3><span className="meta">{r.suburb}, {r.state} {r.postcode}</span></Link>
              <span>{r.netcc && <span className="tag">NETCC</span>}{r.solarVic && <span className="tag">Solar Vic</span>}</span>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
