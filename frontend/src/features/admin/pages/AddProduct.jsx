import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { useAdminProducts } from "../../../hooks/useAdminProducts.js";

const fieldClassName =
  "mt-2 h-10 w-full border border-[#dedbd4] bg-white px-3 text-[12px] text-charcoal outline-none focus:border-forest";

const AddProduct = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const product = state?.product;
  const isEditing = Boolean(product?._id);
  const { createProductHandler, updateProductHandler } = useAdminProducts();
  const [existingImagePreviews, setExistingImagePreviews] = useState(() =>
    (product?.images ?? []).map((url, index) => ({
      id: `existing-${index}`,
      name: `Current image ${index + 1}`,
      url,
    })),
  );
  const [previewImages, setPreviewImages] = useState([]);
  const previewUrls = useRef([]);
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: product?.name ?? "",
      description: product?.description ?? "",
      price: product?.price ?? "",
      category: product?.category ?? "",
      stock: product?.stock ?? "1",
    },
  });

  useEffect(() => {
    return () => previewUrls.current.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const onSubmit = async (data) => {
    clearErrors("root.serverError");
    const formData = new FormData();
    formData.append("name", data.name.trim());
    formData.append("description", data.description.trim());
    formData.append("price", data.price);
    formData.append("category", data.category);
    formData.append("stock", data.stock);

    previewImages.forEach(({ file }) => {
      formData.append("image", file);
    });
    if (isEditing) {
      formData.append(
        "existingImages",
        JSON.stringify(existingImagePreviews.map(({ url }) => url)),
      );
    }

    try {
      if (isEditing) {
        await updateProductHandler(product._id, formData);
      } else {
        await createProductHandler(formData);
      }
      navigate("/admin/products");
    } catch (requestError) {
      setError("root.serverError", {
        type: "server",
        message:
          requestError.response?.data?.message ||
          "Unable to save this product. Please try again.",
      });
    }
  };

  const handleImageChange = (event) => {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";

    if (files.length === 0) {
      return;
    }

    if (existingImagePreviews.length + previewImages.length + files.length > 5) {
      setError("images", {
        type: "validate",
        message: "You can keep up to 5 images per product.",
      });
      return;
    }

    if (
      !files.every((file) =>
        ["image/jpeg", "image/png", "image/webp"].includes(file.type),
      )
    ) {
      setError("images", {
        type: "validate",
        message: "Choose JPG, PNG, or WebP images.",
      });
      return;
    }

    if (files.some((file) => file.size > 5 * 1024 * 1024)) {
      setError("images", {
        type: "validate",
        message: "Each image must be 5 MB or smaller.",
      });
      return;
    }

    clearErrors("images");
    const addedPreviews = files.map((file) => {
      const url = URL.createObjectURL(file);
      previewUrls.current.push(url);
      return { id: url, file, name: file.name, url };
    });
    setPreviewImages((currentImages) => [...currentImages, ...addedPreviews]);
  };

  const handleRemoveImage = (image) => {
    if (image.type === "existing") {
      setExistingImagePreviews((currentImages) =>
        currentImages.filter(({ id }) => id !== image.id),
      );
    } else {
      URL.revokeObjectURL(image.url);
      previewUrls.current = previewUrls.current.filter(
        (url) => url !== image.url,
      );
      setPreviewImages((currentImages) =>
        currentImages.filter(({ id }) => id !== image.id),
      );
    }

    clearErrors("images");
  };

  const displayedImages = [
    ...existingImagePreviews.map((image) => ({ ...image, type: "existing" })),
    ...previewImages.map((image) => ({ ...image, type: "new" })),
  ];

  return (
    <div className="mx-auto w-full max-w-[1120px]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-[30px] leading-tight text-forest sm:text-[34px]">
            {isEditing ? "Update product" : "Add product"}
          </h1>
          <p className="mt-1.5 text-[12px] text-warm-gray truncate">
            {isEditing
              ? `Editing ${product.name}`
              : "Add a new piece to your collection."}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => navigate("/admin/products")}
            className="min-h-9 cursor-pointer border border-[#dedbd4] bg-white px-5 text-[11px] font-medium text-charcoal hover:bg-[#f9f8f5]"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="add-product-form"
            disabled={isSubmitting}
            className="min-h-9 min-w-[120px] cursor-pointer border border-forest bg-forest px-5 text-[11px] font-medium text-white hover:bg-forest-hover disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting
              ? isEditing
                ? "Updating..."
                : "Saving..."
              : isEditing
                ? "Update product"
                : "Save product"}
          </button>
        </div>
      </div>

      <form
        id="add-product-form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(250px,1fr)]"
      >
        <section
          className="bg-white px-5 py-5 sm:px-6"
          aria-labelledby="product-info-title"
        >
          <h2
            id="product-info-title"
            className="font-serif text-[18px] text-forest"
          >
            Product information
          </h2>

          {errors.root?.serverError && (
            <p
              className="mt-4 border border-red-300 bg-red-50 px-3 py-2 text-[12px] text-red-700"
              role="alert"
            >
              {errors.root.serverError.message}
            </p>
          )}

          <div className="mt-4">
            <label htmlFor="product-name" className="text-[11px] font-medium">
              Product name
            </label>
            <input
              id="product-name"
              className={fieldClassName}
              placeholder="e.g. Linen everyday shirt"
              aria-invalid={Boolean(errors.name)}
              {...register("name", { required: "Product name is required." })}
            />
            {errors.name && (
              <p className="mt-1.5 text-[11px] text-red-600" role="alert">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="mt-4">
            <label
              htmlFor="product-description"
              className="text-[11px] font-medium"
            >
              Description
            </label>
            <textarea
              id="product-description"
              rows={4}
              placeholder="Describe the fabric, fit, and details..."
              className="mt-2 w-full resize-y border border-[#dedbd4] bg-white px-3 py-2.5 text-[12px] leading-relaxed text-charcoal outline-none focus:border-forest"
              aria-invalid={Boolean(errors.description)}
              {...register("description", {
                required: "Product description is required.",
              })}
            />
            {errors.description && (
              <p className="mt-1.5 text-[11px] text-red-600" role="alert">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="product-price"
                className="text-[11px] font-medium"
              >
                Price (INR)
              </label>
              <div className="relative mt-2">
                <span className="absolute inset-y-0 left-3 flex items-center text-[12px] text-warm-gray">
                  ₹
                </span>
                <input
                  id="product-price"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  className={`${fieldClassName} mt-0 pl-7`}
                  aria-invalid={Boolean(errors.price)}
                  {...register("price", {
                    required: "Price is required.",
                    min: { value: 0, message: "Price cannot be negative." },
                  })}
                />
              </div>
              {errors.price && (
                <p className="mt-1.5 text-[11px] text-red-600" role="alert">
                  {errors.price.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="product-category"
                className="text-[11px] font-medium"
              >
                Category
              </label>
              <select
                id="product-category"
                className={fieldClassName}
                aria-invalid={Boolean(errors.category)}
                {...register("category", {
                  required: "Choose a category.",
                })}
              >
                <option value="">Select category</option>
                <option value="Accessories">Accessories</option>
                <option value="Women">Women</option>
                <option value="Men">Men</option>
              </select>
              {errors.category && (
                <p className="mt-1.5 text-[11px] text-red-600" role="alert">
                  {errors.category.message}
                </p>
              )}
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="product-images" className="text-[11px] font-medium">
              Product images
            </label>
            <label
              htmlFor="product-images"
              className="mt-2 flex min-h-[92px] cursor-pointer flex-col items-center justify-center border border-dashed border-[#c9c5bc] bg-[#faf9f6] px-4 py-4 text-center transition-colors hover:border-forest"
            >
              <span className="text-[12px] font-medium text-forest">
                Choose product images
              </span>
              <span className="mt-1 text-[10px] text-warm-gray">
                {isEditing && existingImagePreviews.length > 0
                  ? "Remove images individually or add more · Up to 5 total, 5 MB each"
                  : "JPG, PNG, or WebP · Up to 5 images, 5 MB each"}
              </span>
            </label>
            <input
              id="product-images"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              className="sr-only"
              aria-invalid={Boolean(errors.images)}
              onChange={handleImageChange}
            />
            {errors.images && (
              <p className="mt-1.5 text-[11px] text-red-600" role="alert">
                {errors.images.message}
              </p>
            )}
            {displayedImages.length > 0 && (
              <ul
                className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3"
                aria-label="Product image previews"
              >
                {displayedImages.map((image, index) => (
                  <li
                    key={image.id || `${image.name}-${index}`}
                    className="relative overflow-hidden border border-[#e8e5de] bg-white"
                  >
                    <img
                      src={image.url}
                      alt={`Preview of ${image.name}`}
                      className="h-28 w-full object-cover"
                    />
                    <button
                      type="button"
                      aria-label={`Remove ${image.name}`}
                      onClick={() => handleRemoveImage(image)}
                      className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center bg-white/95 text-charcoal shadow-sm transition-colors hover:bg-red-600 hover:text-white"
                    >
                      <X aria-hidden="true" size={15} />
                    </button>
                    <p className="truncate px-2 py-1.5 text-[10px] text-warm-gray">
                      {image.name}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <div className="space-y-4">
          <section
            className="bg-white px-5 py-5 sm:px-6"
            aria-labelledby="stock-title"
          >
            <h2 id="stock-title" className="font-serif text-[18px] text-forest">
              Availability
            </h2>
            <div className="mt-4">
              <label
                htmlFor="product-stock"
                className="text-[11px] font-medium"
              >
                Stock quantity
              </label>
              <input
                id="product-stock"
                type="number"
                min="0"
                step="1"
                className={fieldClassName}
                aria-invalid={Boolean(errors.stock)}
                {...register("stock", {
                  required: "Stock quantity is required.",
                  min: { value: 0, message: "Stock cannot be negative." },
                  validate: (value) =>
                    Number.isInteger(Number(value)) ||
                    "Enter a whole number for stock.",
                })}
              />
              {errors.stock && (
                <p className="mt-1.5 text-[11px] text-red-600" role="alert">
                  {errors.stock.message}
                </p>
              )}
            </div>
            <p className="mt-4 text-[11px] leading-relaxed text-warm-gray">
              Add the number of pieces currently available.
            </p>
          </section>

          <aside className="bg-[#e9ebe4] px-5 py-4">
            <h2 className="font-serif text-[15px] text-forest">
              Made for a considered collection.
            </h2>
            <p className="mt-1.5 text-[11px] leading-relaxed text-warm-gray">
              Clear product details help your customers find their next
              favourite piece.
            </p>
          </aside>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
