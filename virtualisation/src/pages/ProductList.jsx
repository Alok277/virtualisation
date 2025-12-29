import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import "./ProductList.css";
import { useCart } from "../context/CartContext";
import getProducts from "../apis/getProducts";

const ProductList = () => {
  const [productList, setProductList] = useState([]);

  const { cart, addToCart, removeFromCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await getProducts();

        setProductList(response?.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchProducts();
  }, []);

  console.log(productList, "productList");

  return (
    <div className="card-container">
      {productList?.map((product) => {
        const productCount =
          cart.find((val) => val._id === product._id)?.quantity ?? 0;
        return (
          <ProductCard
            product={product}
            count={productCount}
            onAdd={() => addToCart(product)}
            onRemove={() => removeFromCart(product)}
          />
        );
      })}
    </div>
  );
};
export default ProductList;
