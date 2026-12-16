import axios from "axios";

export const getProducts = async (params) => {
  const response = await axios.get("/api/products", { params });
  return response.data;
};
