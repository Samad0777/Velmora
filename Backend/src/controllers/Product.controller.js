import ProductModel from "../models/Product.model.js";
import { uploadImage } from "../services/storage.service.js";
import mongoose from "mongoose";

const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock } = req.body ?? {};
    const sellerId = req.user?.id;
    if (
      typeof name !== "string" ||
      typeof description !== "string" ||
      typeof category !== "string" ||
      !name.trim() ||
      !description.trim() ||
      !category.trim()
    ) {
      return res.status(400).json({
        message: "Name, description, and category are required.",
      });
    }

    const parsedPrice = Number(price);
    const parsedStock = stock === undefined || stock === "" ? 0 : Number(stock);

    if (
      !Number.isFinite(parsedPrice) ||
      parsedPrice < 0 ||
      !Number.isInteger(parsedStock) ||
      parsedStock < 0
    ) {
      return res.status(400).json({
        message:
          "Price must be non-negative and stock must be a non-negative integer.",
      });
    }

    if (!sellerId) {
      return res.status(401).json({ message: "Authentication required." });
    }

    const files = Array.isArray(req.files) ? req.files : [];
    const uploadedImages = await Promise.all(
      files.map((file) =>
        uploadImage({
          buffer: file.buffer,
          filename: file.originalname,
          folder: "velmora/products",
        }),
      ),
    );

    const product = await ProductModel.create({
      name: name.trim(),
      description: description.trim(),
      price: parsedPrice,
      category: category.trim(),
      images: uploadedImages
        .map((image) => image?.url)
        .filter((url) => typeof url === "string" && url.length > 0),
      stock: parsedStock,
      seller: sellerId,
    });

    return res.status(201).json({
      message: "Product created successfully.",
      product,
    });
  } catch (error) {
    if (error?.name === "ValidationError") {
      return res.status(400).json({
        message: "Invalid product data.",
        errors: Object.values(error.errors).map((item) => item.message),
      });
    }

    console.error("Product creation failed:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const { search = "", category = "", page = "1", limit = "10" } = req.query;

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (
      !Number.isInteger(pageNumber) ||
      pageNumber < 1 ||
      !Number.isInteger(limitNumber) ||
      limitNumber < 1 ||
      limitNumber > 100
    ) {
      return res.status(400).json({
        message:
          "Page must be a positive number and limit must be between 1 and 100.",
      });
    }

    const filter = {};

    if (search.trim()) {
      filter.name = { $regex: search.trim(), $options: "i" };
    }

    if (category.trim()) {
      filter.category = { $regex: `^${category.trim()}$`, $options: "i" };
    }

    const skip = (pageNumber - 1) * limitNumber;
    const totalProducts = await ProductModel.countDocuments(filter);
    const products = await ProductModel.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNumber)
      .populate("seller", "name email");

    return res.status(200).json({
      message: "Products retrieved successfully.",
      products,
      pagination: {
        page: pageNumber,
        limit: limitNumber,
        totalProducts,
        totalPages: Math.ceil(totalProducts / limitNumber),
      },
    });
  } catch (error) {
    console.error("Failed to retrieve products:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const sellerId = req.user?.id;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid product ID." });
    }

    if (!sellerId) {
      return res.status(401).json({ message: "Authentication required." });
    }

    const deletedProduct = await ProductModel.findOneAndDelete({
      _id: id,
      seller: sellerId,
    });

    if (!deletedProduct) {
      return res.status(404).json({
        message:
          "Product not found or you do not have permission to delete it.",
      });
    }

    return res.status(200).json({
      message: "Product deleted successfully.",
      product: {
        id: deletedProduct._id,
        name: deletedProduct.name,
      },
    });
  } catch (error) {
    console.error("Failed to delete product:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const sellerId = req.user?.id;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid product ID." });
    }

    if (!sellerId) {
      return res.status(401).json({ message: "Authentication required." });
    }

    const product = await ProductModel.findOne({
      _id: id,
      seller: sellerId,
    });

    if (!product) {
      return res.status(404).json({
        message:
          "Product not found or you do not have permission to update it.",
      });
    }

    const updates = {};
    const allowedUpdates = [
      "name",
      "description",
      "price",
      "category",
      "stock",
    ];

    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    const files = Array.isArray(req.files) ? req.files : [];
    let retainedImages = files.length > 0 ? [] : product.images;

    if (req.body.existingImages !== undefined) {
      let requestedImages;
      try {
        requestedImages = JSON.parse(req.body.existingImages);
      } catch {
        return res.status(400).json({
          message: "Existing images must be a valid JSON array.",
        });
      }

      if (
        !Array.isArray(requestedImages) ||
        !requestedImages.every((url) => typeof url === "string")
      ) {
        return res.status(400).json({
          message: "Existing images must be a valid JSON array.",
        });
      }

      const currentImages = new Set(product.images);
      if (requestedImages.some((url) => !currentImages.has(url))) {
        return res.status(400).json({
          message: "Only current product images can be retained.",
        });
      }

      retainedImages = [...new Set(requestedImages)];
    }

    if (retainedImages.length + files.length > 5) {
      return res.status(400).json({
        message: "A product can have up to 5 images.",
      });
    }

    if (req.body.existingImages !== undefined || files.length > 0) {
      const uploadedImages = await Promise.all(
        files.map((file) =>
          uploadImage({
            buffer: file.buffer,
            filename: file.originalname,
            folder: "velmora/products",
          }),
        ),
      );
      updates.images = [
        ...retainedImages,
        ...uploadedImages
          .map((image) => image?.url)
          .filter((url) => typeof url === "string" && url.length > 0),
      ];
    }

    product.set(updates);
    const updatedProduct = await product.save();

    return res.status(200).json({
      message: "Product updated successfully.",
      product: updatedProduct,
    });
  } catch (error) {
    console.error("Failed to update product:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

export default { createProduct, getAllProducts, deleteProduct, updateProduct };
