import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import useAdminProducts from "../hooks/useAdminProducts";
import ProductCard from "../components/ProductCard.jsx";

const Women = () => {
  const products = useSelector((state) => state.adminProducts.products);
  const { getAllProducts } = useAdminProducts();
  useEffect(() => {
    getAllProducts({ page: 1, limit: 10, category: "women" });
  }, [getAllProducts]);

  return (
    <div className="bg-warm-ivory p-0 sm:px-[4vw] sm:py-8 lg:px-[5.3vw]">
      <p>Women's Page</p>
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

export default Women;
