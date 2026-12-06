import fs from 'node:fs';
const data=JSON.parse(fs.readFileSync('src/data/fanvil.json','utf8'));
const home=fs.readFileSync('scripts/fanvil-home.html','utf8');
const strip=s=>s.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').trim();
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const categories=[...new Map([...home.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)].filter(m=>m[1].startsWith('/products/')&&m[1].endsWith('index.html')&&!m[1].includes('/p8/')).map(m=>[m[1],{url:m[1],title:strip(m[2]),slug:slug(strip(m[2]))}])).values()];
for(const c of categories){if(c.title==='Accessories'&&c.url.includes('/p5/')){c.title='Security Accessories';c.slug='security-accessories';}}
for(const p of data.products){const matches=categories.filter(c=>decodeURI(p.source).startsWith('https://fanvil.com'+c.url.replace('index.html',''))).sort((a,b)=>b.url.length-a.url.length);p.categorySlugs=[...new Set([...(p.categorySlugs||[]),...matches.map(c=>c.slug)])];if(matches[0]){p.category=matches[0].title;p.categorySlug=matches[0].slug;}p.features??=[];p.gallery??=[];}
const merged=new Map();
for(const p of data.products){const existing=merged.get(p.slug);if(existing){existing.categorySlugs=[...new Set([...existing.categorySlugs,...p.categorySlugs])];existing.gallery=[...new Set([...existing.gallery,...p.gallery])];}else merged.set(p.slug,p);}
data.products=[...merged.values()];
data.categories=categories.filter(c=>data.products.some(p=>p.categorySlugs.includes(c.slug)));
data.products.sort((a,b)=>a.name.localeCompare(b.name));
fs.writeFileSync('src/data/fanvil.json',JSON.stringify(data,null,2));
const broken=data.products.filter(p=>!p.image||!fs.existsSync('public'+p.image));
const slugs=data.products.map(p=>p.slug);
const duplicates=slugs.filter((s,i)=>slugs.indexOf(s)!==i);
console.log(JSON.stringify({products:data.products.length,categories:data.categories.length,solutions:data.solutions.length,missingDescriptions:data.products.filter(p=>!p.description).map(p=>p.name),missingImages:broken.map(p=>p.name),duplicateSlugs:duplicates,failures:data.failures,solutionContent:data.solutions.map(s=>({title:s.title,paragraphs:s.paragraphs?.length,images:s.images?.length}))},null,2));
if(broken.length||duplicates.length)process.exitCode=1;
