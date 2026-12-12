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
    const products = await ProductModel.find().populate("seller", "name email");
    return res
      .status(200)
      .json({ products, message: "Products retrieved successfully." });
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

    const updatedProduct = await ProductModel.findOneAndUpdate(
      { _id: id, seller: sellerId },
      { $set: updates },
      { new: true },
    );

    if (!updatedProduct) {
      return res.status(404).json({
        message:
          "Product not found or you do not have permission to update it.",
      });
    }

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
