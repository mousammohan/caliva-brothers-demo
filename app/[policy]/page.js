export function generateStaticParams(){return Object.keys(policies).map(policy=>({policy}))}
import { notFound } from 'next/navigation';
import { policies } from '@/lib/data';
export default async function Policy({ params }) {
  const { policy } = await params;
  const title = policies[policy];
  if (!title) notFound();
  return (
    <div className="page">
      <h1 className="display">{title}</h1>
      <div className="prose" style={{ marginTop: '2rem' }}>
        <p>Placeholder policy copy for the base. The real policy text goes in during the design step, using the store's actual rules.</p>
        <p>Last updated: to be confirmed.</p>
      </div>
    </div>
  );
}
