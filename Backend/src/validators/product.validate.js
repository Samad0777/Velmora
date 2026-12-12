import { body, validationResult } from "express-validator";

export const createProductValidator = [
  body("name")
    .isString()
    .withMessage("Name must be a string.")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Name is required."),
  body("description")
    .isString()
    .withMessage("Description must be a string.")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Description is required."),
  body("price")
    .isFloat({ min: 0 })
    .withMessage("Price must be a non-negative number."),
  body("category")
    .isString()
    .withMessage("Category must be a string.")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Category is required."),
  body("stock")
    .optional({ values: "falsy" })
    .isInt({ min: 0 })
    .withMessage("Stock must be a non-negative integer."),
];

export const updateProductValidator = [
  body().custom((_, { req }) => {
    const allowedUpdates = ["name", "description", "price", "category", "stock"];
    const hasUpdate = allowedUpdates.some(
      (field) => req.body?.[field] !== undefined,
    );

    if (!hasUpdate) {
      throw new Error("At least one product field is required.");
    }

    return true;
  }),
  body("name")
    .optional()
    .isString()
    .withMessage("Name must be a string.")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Name is required."),
  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string.")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Description is required."),
  body("price")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Price must be a non-negative number."),
  body("category")
    .optional()
    .isString()
    .withMessage("Category must be a string.")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Category is required."),
  body("stock")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Stock must be a non-negative integer."),
];

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: "Request validation failed.",
      errors: errors
        .array()
        .map(({ path, msg }) => ({ field: path, message: msg })),
    });
  }

  return next();
};

export default { createProductValidator, updateProductValidator, validateRequest };