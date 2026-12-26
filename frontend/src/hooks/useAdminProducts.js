import { useCallback } from "react";
import { useDispatch } from "react-redux";
import {
  setProducts,
  setPagination,
  setStatus,
  setAdminError,
  clearAdminError,
} from "../features/admin/adminProducts.slice.js";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "../services/products.service.js";

export const useAdminProducts = () => {
  const dispatch = useDispatch();
  
  const createProductHandler = async (productData) => {
    dispatch(clearAdminError());
    dispatch(setStatus("loading"));
    try {
      const response = await createProduct(productData);
      dispatch(setStatus("succeeded"));
      return response;
    } catch (error) {
      dispatch(setAdminError(error.response?.data?.message || error.message));
      throw error;
    }
  };

  const updateProductHandler = async (id, productData) => {
    dispatch(clearAdminError());
    dispatch(setStatus("loading"));
    try {
      const response = await updateProduct(id, productData);
      dispatch(setStatus("succeeded"));
      return response;
    } catch (error) {
      dispatch(setAdminError(error.response?.data?.message || error.message));
      throw error;
    }
  };

  const getAllProducts = useCallback(
    async (params) => {
      dispatch(setAdminError(null));
      dispatch(setStatus("loading"));
      try {
        const response = await getProducts(params);
        dispatch(setStatus("succeeded"));
        dispatch(setProducts(response.products));
        dispatch(setPagination(response.pagination));
      } catch (error) {
        dispatch(setAdminError(error.message));
      }
    },
    [dispatch],
  );
  const deleteProductHandler = async (id) => {
    dispatch(setAdminError(null));
    dispatch(setStatus("loading"));
    try {
      const response = await deleteProduct(id);
      dispatch(setStatus("succeeded"));
      return response;
    } catch (error) {
      dispatch(setAdminError(error.message));
    }
  };
  return {
    createProductHandler,
    updateProductHandler,
    getAllProducts,
    deleteProductHandler,
  };
};

export default useAdminProducts;
