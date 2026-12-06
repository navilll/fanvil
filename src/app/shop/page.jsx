import data from '@/data/fanvil.json';
import {FanvilShell,PageTitle} from '@/components/FanvilSite';
import FanvilCatalog from '@/components/FanvilCatalog';
export const metadata={title:'Fanvil Product Catalog | MarketPro',description:'Browse Fanvil IP phones, intercoms, door phones, gateways and accessories.'};
export default async function Shop({searchParams}){const params=await searchParams;return <FanvilShell><PageTitle title="Explore Fanvil products" subtitle="Find the right device for your workspace, building or industry."/><FanvilCatalog key={`${params.q || ""}-${params.category || ""}`} products={data.products} categories={data.categories} initialQuery={params.q||''} initialCategory={params.category||''}/></FanvilShell>}

