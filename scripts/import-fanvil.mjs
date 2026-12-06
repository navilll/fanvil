import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
const base = 'https://fanvil.com';
const clean = s => s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/\s+/g,' ').trim();
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const absolute = u => new URL(u,base).href;
const failures=[];
async function get(u){const r=await fetch(absolute(u),{signal:AbortSignal.timeout(45000)});if(!r.ok)throw Error(`${r.status}: ${u}`);return r;}
async function html(u){return (await get(u)).text();}
await fs.mkdir('public/assets/fanvil',{recursive:true});await fs.mkdir('src/data',{recursive:true});
const cache=new Map();
async function asset(u){if(!u)return '';u=absolute(u);if(cache.has(u))return cache.get(u);const task=(async()=>{try{const name=crypto.createHash('sha1').update(u).digest('hex').slice(0,14)+(path.extname(new URL(u).pathname)||'.png');const dest='public/assets/fanvil/'+name;try{await fs.access(dest);}catch{await fs.writeFile(dest,Buffer.from(await (await get(u)).arrayBuffer()));}return '/assets/fanvil/'+name;}catch(e){failures.push(e.message);return '';}})();cache.set(u,task);return task;}
async function pool(items,fn,n=6){let i=0;await Promise.all(Array.from({length:n},async()=>{while(i<items.length){const item=items[i++];try{await fn(item);}catch(e){failures.push(e.message);}}}));}
const home=await html('/');
await fs.writeFile('scripts/fanvil-home.html',home);
const links=[...home.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)].map(m=>({url:m[1],title:clean(m[2])}));
const unique=a=>[...new Map(a.map(v=>[v.url,v])).values()];
const categories=unique(links.filter(x=>x.url.startsWith('/products/')&&x.url.endsWith('index.html')&&!x.url.includes('/p8/'))).map(c=>({...c,slug:slug(c.title)}));
for(const c of categories){if(c.title==='Accessories'&&c.url.includes('/p5/')){c.title='Security Accessories';c.slug='security-accessories';}}
const products=[];
await pool(categories,async c=>{const t=await html(c.url);const list=t.match(/<ul class="pro-list[^>]*>([\s\S]*?)<\/ul>/i)?.[1]||'';for(const m of list.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)){const name=clean(m[2]);const img=m[2].match(/<img[^>]*src="([^"]+)"/i)?.[1];if(name&&img&&!products.some(p=>p.source===absolute(m[1])))products.push({name,slug:slug(name),category:c.title,categorySlug:c.slug,source:absolute(m[1]),imageUrl:img});}});
console.log(`Found ${products.length} products across ${categories.length} categories`);
await pool(products,async p=>{const t=await html(p.source);const detail=t.split('id="contentdetail"')[1]?.split('id="guige"')[0]||'';const intro=detail.match(/<div class="txt">([\s\S]*?)<\/div>/i)?.[1]||'';p.description=clean(intro);p.features=[...detail.matchAll(/<(?:h[234]|p)\b[^>]*>([\s\S]*?)<\/(?:h[234]|p)>/gi)].map(m=>clean(m[1])).filter(s=>s.length>18&&s.length<500&&s!==p.description).filter((s,i,a)=>a.indexOf(s)===i).slice(0,12);const gallery=detail.match(/<div class="slick-img1">([\s\S]*?)<\/div>\s*<div class="txt">/i)?.[1]||'';p.image=await asset(p.imageUrl);p.gallery=[];for(const m of [...gallery.matchAll(/<img[^>]*src="([^"]+)"/gi)].slice(0,3)){const a=await asset(m[1]);if(a)p.gallery.push(a);}delete p.imageUrl;});
const solutions=unique(links.filter(x=>x.url.startsWith('/solution/')&&x.title.endsWith('Solution'))).map(s=>({...s,slug:slug(s.title),source:absolute(s.url)}));
await pool(solutions,async s=>{const t=await html(s.url);const main=t.slice(t.indexOf('class="nav-item"')>0?t.indexOf('</script>',t.indexOf("$.get('/linkvil"))+9:0);const body=main.split(/class="(?:footer|ft)"/)[0];s.paragraphs=[...body.matchAll(/<(?:p|h[1-4])\b[^>]*>([\s\S]*?)<\/(?:p|h[1-4])>/gi)].map(m=>clean(m[1])).filter(x=>x.length>45&&!/Become a Fanvil Partner|Sign Up Now/.test(x)).filter((s,i,a)=>a.indexOf(s)===i).slice(0,25);s.images=[];for(const m of [...body.matchAll(/<img[^>]*src="([^"]*\/upload\/images\/[^\"]+)"/gi)].slice(0,4)){const a=await asset(m[1]);if(a)s.images.push(a);}});
for(const p of products){const matches=categories.filter(c=>decodeURI(p.source).startsWith(base+c.url.replace('index.html',''))).sort((a,b)=>b.url.length-a.url.length);p.categorySlugs=matches.map(c=>c.slug);if(matches[0]){p.category=matches[0].title;p.categorySlug=matches[0].slug;}}
const data={importedAt:new Date().toISOString(),source:base,categories:categories.filter(c=>products.some(p=>p.categorySlugs.includes(c.slug))),products,solutions,failures};
await fs.writeFile('src/data/fanvil.json',JSON.stringify(data,null,2));console.log(JSON.stringify({products:products.length,solutions:solutions.length,failures},null,2));
