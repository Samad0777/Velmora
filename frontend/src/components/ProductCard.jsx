import { Plus } from "lucide-react";

const ProductCard = ({ product }) => {
  const image = product.images?.[0];

  return (
    <article className="min-w-0">
      <div className="group relative aspect-[0.78] overflow-hidden bg-[#e8e1d5]">
        {image ? (
          <img
            src={image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="h-full w-full" aria-hidden="true" />
        )}
        <button
          type="button"
          aria-label={`Add ${product.name} to your bag`}
          className="absolute right-2 bottom-2 flex h-8 w-8 items-center justify-center bg-warm-ivory text-forest transition-colors hover:bg-forest hover:text-white"
        >
          <Plus aria-hidden="true" size={15} strokeWidth={1.4} />
        </button>
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <h3 className="truncate text-[11px] leading-snug text-charcoal sm:text-[12px]">
          {product.name}
        </h3>
        <p className="shrink-0 text-[11px] font-bold text-charcoal sm:text-[12px]">
          ₹{product.price}
        </p>
      </div>
      <p className="mt-1 truncate text-[10px] text-warm-gray">
        {product.description}
      </p>
    </article>
  );
};

export default ProductCard;
