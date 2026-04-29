import { fetchProductsAPI } from "../api/products";

export const getProducts = async () => {
  try {
    const data = await fetchProductsAPI();
    return data;
  } catch (error) {
    throw new Error(`${error}: Unable to load products. Please try again `);
  }
};
