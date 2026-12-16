import { useEffect, useState } from "react";
import { useAdminProducts } from "../../../hooks/useAdminProducts.js";
import { useSelector } from "react-redux";

const Products = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const { getAllProducts } = useAdminProducts();
  const FetchProducts = async (searchParam, categoryParam, statusParam) => {
    await getAllProducts({
      search: searchParam,
      category: categoryParam,
      status: statusParam,
    });
  };
  const products = useSelector((state) => state.adminProducts.products);
  const pagination = useSelector((state) => state.adminProducts.pagination);
  console.log(products);
  console.log(pagination);
  useEffect(() => {
    FetchProducts(search, category, status);
  }, [search, category, status]);

  return (
    <div className="mx-auto w-full max-w-360">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-[30px] leading-tight text-forest sm:text-[34px]">
            Products
          </h1>
          <p className="mt-1.5 text-[12px] text-warm-gray">
            The pieces that make your collection. Keep them looking their best.
          </p>
        </div>
        <button
          type="button"
          className="mt-1 min-h-9 min-w-[108px] cursor-pointer active:scale-95 border border-[#202b24] bg-[#273d31] px-4 text-[11px] font-medium text-white"
        >
          <span className="mr-1 text-[12px]">+</span> Add product
        </button>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by product name or SKU"
          className="h-[35px] w-full max-w-[340px] border border-[#dedbd4] bg-white px-3 text-[11px] text-charcoal outline-none placeholder:text-warm-gray focus:border-forest"
        />

        <div className="flex gap-3">
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter by category"
            className="h-[35px] w-[120px] border border-[#dedbd4] bg-white px-3 text-[11px] text-charcoal outline-none"
          >
            <option value={""}>All categories</option>
            <option value="Women">Women</option>
            <option value="Men">Men</option>
          </select>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            aria-label="Filter by status"
            className="h-[35px] w-[110px] border border-[#dedbd4] bg-white px-3 text-[11px] text-charcoal outline-none"
          >
            <option value={""}>All status</option>
            <option value="Active">Active</option>
            <option value="Low stock">Low stock</option>
            <option value="Draft">Draft</option>
          </select>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto border border-[#dedbd4] bg-white">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead className="bg-[#efeee8] text-[8.5px] font-medium uppercase tracking-[0.02em] text-charcoal">
            <tr>
              <th scope="col" className="w-[38%] px-4 py-3 font-medium">
                Product / SKU
              </th>
              <th scope="col" className="w-[19%] px-3 py-3 font-medium">
                Category
              </th>
              <th scope="col" className="w-[8%] px-3 py-3 font-medium">
                Price
              </th>
              <th scope="col" className="w-[7%] px-3 py-3 font-medium">
                Stock
              </th>
              <th scope="col" className="w-[12%] px-3 py-3 font-medium">
                Status
              </th>
              <th scope="col" className="w-[16%] px-3 py-3 font-medium">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e8e5de] text-[10.5px]">
            {products.map((product) => (
              <tr key={product.name} className="h-[49px]">
                <td className="px-4 py-3 font-medium text-charcoal">
                  {product.name}
                </td>
                <td className="px-3 py-3 text-charcoal">{product.category}</td>
                <td className="px-3 py-3 text-charcoal">{product.price}</td>
                <td className="px-3 py-3 text-charcoal">{product.stock}</td>
                <td className="px-3 py-3">
                  <span
                    className={`inline-flex min-w-[68px] justify-center px-2 py-1 text-[9px] ${
                      product.status === "Active"
                        ? "bg-[#edf2ed] text-forest"
                        : product.status === "Low stock"
                          ? "bg-[#f7e7df] text-[#9a5d48]"
                          : "bg-[#efeee8] text-charcoal"
                    }`}
                  >
                    {product.status}
                  </span>
                </td>
                <td className="px-3 py-3">
                  <button
                    type="button"
                    className="mr-3 text-[10.5px] font-medium text-forest cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="text-[10.5px] text-[#b66d55] cursor-pointer"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <p className="text-[10.5px] text-warm-gray">
          {`Showing ${pagination.page * pagination.limit - pagination.limit + 1}-${Math.min(pagination.page * pagination.limit, pagination.totalProducts)} of ${pagination.totalProducts} products`}
        </p>
        {pagination.totalPages > 1 && (
          <div className="flex gap-2">
            <button
              type="button"
              className="h-[35px] cursor-pointer active:scale-95 border border-[#dedbd4] bg-white px-4 text-[10.5px] text-charcoal"
            >
              Previous
            </button>
            <button
              type="button"
              className="h-[35px] cursor-pointer active:scale-95 border border-[#dedbd4] bg-white px-4 text-[10.5px] text-charcoal"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
