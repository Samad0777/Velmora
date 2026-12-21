import { useDispatch } from "react-redux";
import {
  setProducts,
  setPagination,
  setStatus,
  setAdminError,
} from "../features/admin/adminProducts.slice.js";
import { getProducts,deleteProduct } from "../services/products.service.js";

export const useAdminProducts = () => {
  const dispatch = useDispatch();
  const getAllProducts = async (params) => {
    try {
      setAdminError(null);
      dispatch(setStatus("loading"));
      const response = await getProducts(params);
      dispatch(setProducts(response.products));
      dispatch(setPagination(response.pagination));
      //   console.log(response)
    } catch (error) {
      dispatch(setAdminError(error.message));
    }
  };
  const deleteProductHandler = async (id) => {
    try {
      setAdminError(null);
      dispatch(setStatus("loading"));
      const response = await deleteProduct(id);
      console.log(response);
      return response;
    } catch (error) {
      dispatch(setAdminError(error.message));
    }
  };
  return { getAllProducts, deleteProductHandler };
};

export default useAdminProducts;
