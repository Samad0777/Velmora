import { ArrowRight } from "lucide-react";

const metrics = [
  { label: "Total orders", value: "128", detail: "Orders placed this month" },
  { label: "Total products", value: "24", detail: "Published in your collection" },
  { label: "Total sales", value: "$6,842", detail: "Paid orders this month" },
];

const orders = [
  { id: "#VM-0128", customer: "Olivia Bennett", date: "30 Jun 2026", status: "Processing", total: "$112.00" },
  { id: "#VM-0127", customer: "James Wilson", date: "30 Jun 2026", status: "Shipped", total: "$48.00" },
  { id: "#VM-0126", customer: "Sophie Chen", date: "29 Jun 2026", status: "Delivered", total: "$100.00" },
  { id: "#VM-0125", customer: "Noah Davis", date: "29 Jun 2026", status: "Processing", total: "$72.00" },
];

const Dashboard = () => {
  return (
    <div className="mx-auto w-full max-w-[1440px]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-[30px] leading-tight text-forest sm:text-[34px]">
            Store overview
          </h1>
          <p className="mt-1.5 text-[12px] text-warm-gray">
            A clear view of your boutique. Here’s how things are going.
          </p>
        </div>
        <p className="pt-1 text-[11px] text-warm-gray">1–30 June 2026</p>
      </div>

      <section
        aria-label="Store performance"
        className="mt-6 grid grid-cols-1 divide-y divide-[#e8e5de] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0"
      >
        {metrics.map((metric) => (
          <article key={metric.label} className="px-5 py-4 sm:px-6 sm:py-5">
            <h2 className="text-[11px] text-warm-gray">{metric.label}</h2>
            <p className="mt-1.5 text-[25px] leading-none font-medium text-forest">
              {metric.value}
            </p>
            <p className="mt-2.5 text-[11px] text-warm-gray">{metric.detail}</p>
          </article>
        ))}
      </section>

      <section className="mt-6" aria-labelledby="recent-orders-title">
        <div className="mb-3 flex items-center justify-between gap-4">
          <h2
            id="recent-orders-title"
            className="font-serif text-[19px] text-forest"
          >
            Recent orders
          </h2>
          <a
            href="#recent-orders"
            className="inline-flex items-center gap-1 text-[11px] font-medium text-forest hover:underline"
          >
            View all orders <ArrowRight size={13} aria-hidden="true" />
          </a>
        </div>

        <div id="recent-orders" className="overflow-x-auto bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead className="bg-[#efeee8] text-[9px] font-medium tracking-[0.04em] text-charcoal">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">ORDER</th>
                <th scope="col" className="px-4 py-3 font-medium">CUSTOMER</th>
                <th scope="col" className="px-4 py-3 font-medium">DATE</th>
                <th scope="col" className="px-4 py-3 font-medium">STATUS</th>
                <th scope="col" className="px-4 py-3 font-medium">TOTAL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e8e5de] text-[11px]">
              {orders.map((order) => (
                <tr key={order.id} className="h-[49px]">
                  <td className="px-4 py-3 font-medium">{order.id}</td>
                  <td className="px-4 py-3">{order.customer}</td>
                  <td className="px-4 py-3">{order.date}</td>
                  <td className="px-4 py-3 text-forest">{order.status}</td>
                  <td className="px-4 py-3">{order.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <aside className="mt-7 flex flex-wrap items-center justify-between gap-5 bg-[#e9ebe4] px-5 py-5 sm:px-6">
        <div>
          <h2 className="font-serif text-[16px] text-forest">A little stock check</h2>
          <p className="mt-1 text-[11px] text-warm-gray">
            3 products are running low. Keep your everyday favourites available.
          </p>
        </div>
        <a
          href="#products"
          className="inline-flex min-h-9 items-center justify-center border border-[#e5e3dd] bg-white px-5 text-[11px] font-medium text-forest transition-colors hover:bg-warm-ivory"
        >
          Manage products
        </a>
      </aside>
    </div>
  );
};

export default Dashboard;
