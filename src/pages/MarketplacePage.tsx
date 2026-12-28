import { ShoppingBag } from 'lucide-react';
import { ItemArt } from '../components/art/ItemArt';
import { PageLayout } from '../components/layout/PageLayout';
import { Avatar } from '../components/ui/Avatar';
import { QuickForm } from '../components/ui/QuickForm';
import { pkr } from '../lib/format';
import { useApp, useUser } from '../state/AppContext';

export function MarketplacePage() {
  const { listings, setListings, notify } = useApp();
  const user = useUser();
  return (
    <PageLayout
      title="Marketplace"
      subtitle="Buy, sell and offer services to other students, in PKR"
      form={{
        title: 'Sell something',
        action: 'Sell',
        render: (done) => (
          <QuickForm
            fields={[
              { name: 'title', label: 'What are you listing?', placeholder: 'e.g. Scientific calculator' },
              { name: 'price', label: 'Price in PKR', placeholder: '0', type: 'number' },
            ]}
            submit="Add listing"
            onSubmit={({ title, price }) => {
              const amount = Number(price);
              if (!(amount > 0)) return 'Enter a price above 0.';
              setListings((old) => [{ id: Date.now(), title, seller: user.name, pricePKR: amount, description: 'Student listing.' }, ...old]);
              notify({ icon: ShoppingBag, tone: 'green', title: 'Listing added', message: `${title} is for sale at ${pkr(amount)}.` });
              done();
            }}
          />
        ),
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {listings.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-2xl border border-line bg-card">
            <ItemArt name={item.art} />
            <div className="flex flex-col gap-2.5 p-[18px]">
              <div className="flex items-start justify-between gap-3">
                <h2 className="min-w-0 break-words text-base font-bold">{item.title}</h2>
                <p className="shrink-0 text-large font-bold text-primary">{pkr(item.pricePKR)}</p>
              </div>
              <p>{item.description}</p>
              <p className="flex items-center gap-2 text-caption text-subtle"><Avatar name={item.seller} size={24} />{item.seller}</p>
            </div>
          </article>
        ))}
      </div>
    </PageLayout>
  );
}
