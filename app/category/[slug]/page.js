export function generateStaticParams(){return categories.map(c=>({slug:c.slug}))}
import ShopTemplate from '@/components/shop-template';
import { categories } from '@/lib/data';
export default async function Category({ params }) {
  const { slug } = await params;
  const title = slug.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
  const cat = categories.find(c => c.slug === slug);
  return <ShopTemplate title={title} crumb={title} count={cat?.count} />;
}
