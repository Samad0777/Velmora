import express from "express";
import { verifyAdmin } from "../middlewares/auth.middleware.js";
import multer from "multer";
import ProductController from "../controllers/Product.controller.js";
import ProductValidator from "../validators/product.validate.js";

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 }, // Limit file size to 5MB
})

const router = express.Router();

router.post(
    "/",
    verifyAdmin,
    upload.array("image", 5),
    ProductValidator.createProductValidator,
    ProductValidator.validateRequest,
    ProductController.createProduct,
); // Allow up to 5 images

router.get("/", ProductController.getAllProducts);

router.patch("/:id",
    verifyAdmin,
    upload.array("image", 5),
    ProductValidator.updateProductValidator,
    ProductValidator.validateRequest,
    ProductController.updateProduct
);

router.delete("/:id", verifyAdmin, ProductController.deleteProduct);



export default router;
