import React, { useEffect } from "react";
import { useAdminProducts } from "../hooks/useAdminProducts";
import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";

const Men = () => {
  const { getAllProducts } = useAdminProducts();
  const products = useSelector((state) => state.adminProducts.products);
  useEffect(() => {
    getAllProducts({ page: 1, limit: 10, category: "men" });
  }, [getAllProducts]);

  return (
    <div className="bg-warm-ivory p-0 sm:px-[4vw] sm:py-8 lg:px-[5.3vw]">
      <p>Men's Page</p>
      <div className="home-arrivals-header mt-10 flex items-center justify-between">
        <h2 className="text-[13px] tracking-[0.14em] text-forest sm:text-[14px]">
          NEW ARRIVALS
        </h2>
      </div>
      <div className="home-arrivals-grid mt-5 gap-x-3 gap-y-6 sm:gap-x-4">
        {products.map((product) => (
          <ProductCard key={product._id ?? product.name} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Men;
