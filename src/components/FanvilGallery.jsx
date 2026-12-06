'use client';
import {useState} from 'react';
export default function FanvilGallery({product}){const images=[...new Set([product.image,...(product.gallery||[])].filter(Boolean))];const [active,setActive]=useState(images[0]);return <div><div className="fv-detail-image"><img src={active} alt={product.name}/></div><div className="fv-thumbnails">{images.map((src,i)=><button key={src} onClick={()=>setActive(src)} aria-label={'View image '+(i+1)} aria-pressed={active===src} className={active===src?'active':''}><img src={src} alt=""/></button>)}</div></div>}

