import {redirect} from 'next/navigation';
import data from '@/data/fanvil.json';
export default function ProductDetails(){redirect('/products/'+(data.products.find(p=>p.name.startsWith('V67 '))||data.products[0]).slug)}
