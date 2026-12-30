export function generateStaticParams(){return categories.map(c=>({slug:c.slug}))}
import {categories} from '@/lib/data';
import ShopTemplate from '@/components/shop-template';
export default async function Collection({ params }) {
  const { slug } = await params;
  const title = slug.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
  return <ShopTemplate title={title} crumb={title} intro="A considered collection, selected for material, proportion and finish." />;
}
