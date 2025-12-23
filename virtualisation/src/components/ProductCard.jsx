import { useState } from "react";
import "./ProductCard.css";

const ProductCard = ({ product, count = 0, onAdd, onRemove }) => {
  const images = Array.isArray(product?.images)
    ? product?.images.length > 0
      ? product?.images
      : product?.image
    : product?.image;
  console.log(images, "images");
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNextImage = () => {
    setCurrentIndex((prev) => prev + 1);
  };
  const handlePrevImage = () => {
    setCurrentIndex((prev) => prev - 1);
  };
  return (
    <div className="product-card">
      <img
        src={images || images[currentIndex]}
        alt="image"
        className="image-card"
      />
      {/* {images?.length > 1 && (
        <div className="image-btn">
          <button onClick={handlePrevImage}>Prev</button>
          <button onClick={handleNextImage}>Next</button>
        </div>
      )} */}
      <h5 className="title">{product?.title}</h5>
      <h4 className="price">Price:{product?.price}</h4>
      <div className="button-container">
        <button className="btn" onClick={onRemove} disabled={count === 0}>
          -
        </button>
        {count === 0 ? "Add" : count}
        <button className="btn" onClick={onAdd}>
          +
        </button>
      </div>
    </div>
  );
};
export default ProductCard;
