import {products} from '@/lib/data';
export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export default function Layout({children}){return children}
