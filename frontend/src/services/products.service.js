import axios from "axios";

export const getProducts = async (params) => {
  const response = await axios.get("/api/products", { params });
  return response.data;
};

export const createProduct = async (productData) => {
  const response = await axios.post("/api/products", productData);
  return response.data;
};

export const updateProduct = async (id, productData) => {
  const response = await axios.patch(`/api/products/${id}`, productData);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await axios.delete(`/api/products/${id}`);
  return response.data;
};
