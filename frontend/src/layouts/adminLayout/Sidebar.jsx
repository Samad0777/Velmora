import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-[#e6e3dc] bg-white px-5 py-5 md:min-h-screen md:w-[clamp(170px,16vw,240px)] md:border-r md:border-b-0 md:px-6 md:py-8">
      <NavLink
        to="/admin"
        className="w-fit text-forest"
        aria-label="Velmora store admin home"
      >
        <span className="block font-serif text-[21px] leading-none tracking-[0.02em]">
          VELMORA
        </span>
        <span className="mt-2 block text-[9px] font-semibold tracking-[0.2em] text-warm-gray">
          STORE ADMIN
        </span>
      </NavLink>

      <nav className="mt-7 flex gap-2 overflow-x-auto md:mt-10 md:flex-col md:gap-1">
        <NavLink
          to="/admin"
          end
          className={({ isActive }) =>
            `shrink-0 px-3 py-2.5 text-[12px] font-medium md:px-3 ${
              isActive
                ? "bg-forest text-white"
                : "text-warm-gray hover:text-forest"
            }`
          }
        >
          Overview
        </NavLink>
        <NavLink
          to="/admin/products"
          className={({ isActive }) =>
            `shrink-0 px-3 py-2.5 text-[12px] ${
              isActive
                ? "bg-forest font-medium text-white"
                : "text-warm-gray hover:text-forest"
            }`
          }
        >
          Products
        </NavLink>
        <NavLink
          to="/admin/orders"
          className={({ isActive }) =>
            `shrink-0 px-3 py-2.5 text-[12px] ${
              isActive
                ? "bg-forest font-medium text-white"
                : "text-warm-gray hover:text-forest"
            }`
          }
        >
          Orders
        </NavLink>
        <NavLink
          to="/admin/customers"
          className={({ isActive }) =>
            `shrink-0 px-3 py-2.5 text-[12px] ${
              isActive
                ? "bg-forest font-medium text-white"
                : "text-warm-gray hover:text-forest"
            }`
          }
        >
          Customers
        </NavLink>
      </nav>

      <div className="mt-5 hidden bg-warm-ivory px-3 py-3.5 md:mt-16 md:block">
        <p className="text-[11px] font-medium text-forest">
          Your boutique, at a glance.
        </p>
        <p className="mt-1.5 text-[11px] leading-[1.55] text-warm-gray">
          Simple tools for everyday store management.
        </p>
      </div>

      <div className="mt-auto hidden pt-10 md:block">
        <a
          href="mailto:hello@velmora.com"
          className="text-[10px] text-warm-gray hover:text-forest"
        >
          hello@velmora.com
        </a>
        <a
          href="/"
          className="mt-3 block w-fit text-[11px] font-medium text-forest hover:underline"
        >
          Back to storefront <span aria-hidden="true">↗</span>
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;
