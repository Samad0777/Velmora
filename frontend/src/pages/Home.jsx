import { ArrowRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import useAdminProducts from "../hooks/useAdminProducts";
import { useEffect } from "react";
import { useSelector } from "react-redux";

const newArrivals = [
  {
    name: "Linen everyday shirt",
    details: "Natural · 3 colors",
    price: "₹3,800",
    image:
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=600&q=80",
    imageAlt: "Linen everyday shirt from the new arrivals collection",
  },
  {
    name: "Relaxed cotton tee",
    details: "Forest · 4 colors",
    price: "₹2,200",
    image:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=600&q=80",
    imageAlt: "Relaxed cotton tee from the new arrivals collection",
  },
  {
    name: "Wide-leg linen trousers",
    details: "Oat · 2 colors",
    price: "₹5,100",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80",
    imageAlt: "Wide-leg linen trousers from the new arrivals collection",
  },
  {
    name: "Everyday knit cardigan",
    details: "Clay · 3 colors",
    price: "₹6,200",
    image:
      "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=600&q=80",
    imageAlt: "Everyday knit cardigan from the new arrivals collection",
  },
];

const Home = () => {
  const products = useSelector((state) => state.adminProducts.products);
  const { getAllProducts } = useAdminProducts();
  const fetchProducts = async () => {
    try {
      await getAllProducts({ page: 1, limit: 4 });
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  console.log(products);

  return (
    <div className="bg-warm-ivory">
      <section className="home-hero">
        <div className="flex flex-col justify-center px-6 py-10 sm:px-[4vw] sm:py-8 lg:px-[5.3vw]">
          <p className="text-[10px] tracking-[0.14em] text-forest">
            THE EVERYDAY EDIT / 2026
          </p>
          <h1 className="mt-5 font-serif text-[30px] leading-[1.12] text-forest sm:text-[32px] lg:text-5xl">
            Style That Feels
            <br />
            Like You.
          </h1>
          <p className="mt-5 max-w-[280px] text-[13px] leading-relaxed text-warm-gray">
            Thoughtful essentials for the way you live. Natural textures. Easy
            silhouettes. Always you.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/men"
              className="inline-flex min-h-10 items-center justify-center bg-forest px-6 text-[12px] text-white transition-colors hover:bg-forest-hover"
            >
              Shop Men
            </Link>
            <Link
              to="/women"
              className="inline-flex min-h-10 items-center justify-center border border-forest px-6 text-[12px] text-forest transition-colors hover:bg-forest hover:text-white"
            >
              Shop Women
            </Link>
          </div>
          <p className="mt-10 text-[9px] tracking-[0.14em] text-warm-gray">
            LESS, BUT BETTER.
          </p>
        </div>

        <figure className="home-hero-image relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1400&q=85"
            alt="A model in a light floral dress from the new season"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <figcaption className="absolute right-5 bottom-4 bg-warm-ivory px-3 py-2 text-[9px] tracking-[0.12em] text-charcoal sm:right-8 sm:bottom-6">
            01 / THE NEW SEASON
          </figcaption>
        </figure>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 pt-8 pb-10 sm:px-8 lg:px-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.12em] text-warm-gray">
              A fresh perspective
            </p>
            <h2 className="mt-2 font-serif text-[28px] leading-tight text-forest sm:text-[32px]">
              New arrivals
            </h2>
          </div>
          <Link
            to="/men"
            className="mb-1 inline-flex shrink-0 items-center gap-2 text-[11px] text-charcoal transition-colors hover:text-terracotta"
          >
            View the collection <ArrowRight aria-hidden="true" size={13} />
          </Link>
        </div>

        <div className="home-arrivals-grid mt-5 gap-x-3 gap-y-6 sm:gap-x-4">
          {products.map((product) => (
            <article key={product.name} className="min-w-0">
              <div className="group relative aspect-[0.78] overflow-hidden bg-[#e8e1d5]">
                <img
                  src={product.images[0]}
                  alt={product.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <button
                  type="button"
                  aria-label={`Add ${product.name} to your bag`}
                  className="absolute right-2 bottom-2 flex h-8 w-8 items-center justify-center bg-warm-ivory text-forest transition-colors hover:bg-forest hover:text-white"
                >
                  <Plus aria-hidden="true" size={15} strokeWidth={1.4} />
                </button>
              </div>
              <div className="mt-3 flex items-start justify-between gap-2">
                <h3 className="text-[11px] leading-snug text-charcoal sm:text-[12px] truncate">
                  {product.name}
                </h3>
                <p className="shrink-0 text-[11px] text-charcoal sm:text-[12px] font-bold">
                  ₹{product.price}
                </p>
              </div>
              <p className="mt-1 text-[10px] text-warm-gray truncate">
                {product.description}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-6 text-[10px] text-warm-gray">
          Quietly distinctive. Effortlessly wearable.
        </p>
      </section>
    </div>
  );
};

export default Home;
