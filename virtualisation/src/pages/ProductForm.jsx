import { useState } from "react";
import "./ProductForm.css";
import api from "../apis/axios";
import { useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";

const ProductForm = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    actualPrice: "",
    offerPercentage: "",
    category: "hardware",
    images: "",
    stock: "",
  });
  const navigate = useNavigate();
  const toast = useToast();

  const calculateFinalPrice = () => {
    const actual = Number(formData.actualPrice);
    const offer = Number(formData.offerPercentage);

    if (!actual) return 0;

    return Math.round(actual - (actual * offer) / 100);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      price: calculateFinalPrice(),
    };
    console.log(payload, "payload");
    const addProducts = () => {
      try {
        const response = api.post("/products", payload);
        console.log(response, "response>>");
        toast.success("Product added successfully");
        navigate("/");
      } catch (error) {
        console.log(error);
        toast.error(error);
      }
    };

    addProducts();

    console.log("Product Payload:", payload);
  };

  return (
    <>
      <div className="product-form-container">
        <h2>Add Product</h2>

        <form className="product-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Product Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
          />

          <input
            type="number"
            name="actualPrice"
            placeholder="Actual Price"
            value={formData.actualPrice}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="offerPercentage"
            placeholder="Offer %"
            value={formData.offerPercentage}
            onChange={handleChange}
          />

          <div className="final-price">
            Final Price: ₹{calculateFinalPrice()}
          </div>

          <input
            type="text"
            name="images"
            placeholder="Image URL"
            value={formData.images}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="hardware">Hardware</option>
            <option value="software">Software</option>
            <option value="service">Service</option>
          </select>

          <input
            type="number"
            name="stock"
            placeholder="Stock Quantity"
            value={formData.stock}
            onChange={handleChange}
          />

          <button type="submit">Add Product</button>
        </form>
      </div>
    </>
  );
};

export default ProductForm;
