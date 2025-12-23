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
        // const response = await fetch("https://fakestoreapi.com/products");
        const response = await getProducts();

        console.log(response, "response>>");

        setProductList(response);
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
          cart.find((val) => val.id === product.id)?.quantity ?? 0;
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
