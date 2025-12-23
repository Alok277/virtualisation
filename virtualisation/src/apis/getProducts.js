import api from "./axios";

const getProducts = async () => {
  try {
    const response = await api.get("/products");
    return response;
  } catch (error) {
    console.log("error in fetching products");
  }
};

export default getProducts;
