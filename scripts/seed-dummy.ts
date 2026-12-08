// Run: npx tsx scripts/seed-dummy.ts   (creates ~590 dummy retailers; delete them before going live)
import { getPayload } from 'payload'
import config from '@payload-config'

const CT: Record<string, [number, number, string, number]> = {
  Melbourne:[-37.81,144.96,'VIC',120],Geelong:[-38.15,144.36,'VIC',25],Ballarat:[-37.56,143.85,'VIC',15],Bendigo:[-36.76,144.28,'VIC',15],
  Frankston:[-38.14,145.12,'VIC',20],Mildura:[-34.19,142.16,'VIC',4],Sydney:[-33.87,151.21,'NSW',80],Newcastle:[-32.93,151.78,'NSW',20],
  Wollongong:[-34.42,150.89,'NSW',12],Albury:[-36.08,146.92,'NSW',5],Canberra:[-35.28,149.13,'ACT',20],Brisbane:[-27.47,153.03,'QLD',50],
  'Gold Coast':[-28,153.4,'QLD',25],'Sunshine Coast':[-26.65,153.07,'QLD',15],Townsville:[-19.26,146.82,'QLD',12],Cairns:[-16.92,145.77,'QLD',12],
  Mackay:[-21.14,149.19,'QLD',5],Rockhampton:[-23.38,150.51,'QLD',5],Perth:[-31.95,115.86,'WA',45],Bunbury:[-33.33,115.64,'WA',5],
  Kalgoorlie:[-30.75,121.47,'WA',3],Geraldton:[-28.78,114.61,'WA',3],Adelaide:[-34.93,138.6,'SA',35],Hobart:[-42.88,147.33,'TAS',20],
  Launceston:[-41.44,147.14,'TAS',6],Darwin:[-12.46,130.84,'NT',10],'Alice Springs':[-23.7,133.88,'NT',3],
}
const PR: Record<string, [number, number]> = { VIC:[3000,3999],NSW:[2000,2599],ACT:[2600,2618],QLD:[4000,4899],SA:[5000,5799],WA:[6000,6797],TAS:[7000,7470],NT:[800,899] }
const A = ['Bright','Sunny','Harbour','Southern','Coastal','Summit','Evergreen','Bluegum','Redgum','Ironbark','Wattle','Horizon','Solstice','Clearwater','Northern','Golden','Pacific','Outback']
const B = ['Solar','Energy','Power','Electrical','Renewables','Solar and Heating','Green Energy']
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)]
const jit = (n: number) => (Math.random() + Math.random() + Math.random() - 1.5) * n

const payload = await getPayload({ config })
let i = 0
for (const [suburb, [lat, lng, state, n]] of Object.entries(CT)) {
  for (let k = 0; k < n; k++, i++) {
    const [lo, hi] = PR[state], x = Math.random()
    const products = x < .55 ? ['solar-pv','battery'] : x < .7 ? ['solar-pv','hot-water'] : x < .8 ? ['hot-water'] : x < .9 ? ['solar-pv','ev-charging'] : ['solar-pv','battery','hot-water','ev-charging']
    const name = `${pick(A)} ${pick(B)}`
    await payload.create({ collection: 'retailers', data: {
      name: `${name} (dummy ${i})`, slug: `${name.toLowerCase().replace(/[^a-z]+/g, '-')}-${i}`,
      abn: String(10000000000 + i), suburb, state, postcode: String(lo + Math.floor(Math.random() * (hi - lo))).padStart(4, '0'),
      products, netcc: Math.random() < .7, solarVic: state === 'VIC' && Math.random() < .6, active: true,
      location: [lng + jit(.45), lat + jit(.35)],
    } as any })
  }
}
console.log(`Created ${i} dummy retailers`)
process.exit(0)
