import React, { useState } from "react";
import axios from "axios";
import { FaLeaf, FaRecycle, FaImage } from "react-icons/fa";
import "../css/AddProduct.css";

export default function AddProduct() {
  const [product, setProduct] = useState({
    productName: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    imageUrl: "",
    ecoScore: "",
    biodegradable: false,
    recyclable: false
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setProduct({
      ...product,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      await axios.post("https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/products/add", product);

      alert("Product Added Successfully");

      setProduct({
        productName: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        imageUrl: "",
        ecoScore: "",
        biodegradable: false,
        recyclable: false
      });
    } catch (error) {
      console.log(error);

      alert("Failed to Add Product");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="add-product">
      <div className="form-container">
        <div className="form-header">
          <h1>Add New Product</h1>
          <p>Fill in the details below to list a new product</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group full-width">
              <label>Product Name</label>
              <input
                type="text"
                name="productName"
                placeholder="e.g. Bamboo Toothbrush Set"
                value={product.productName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Description</label>
              <textarea
                rows="4"
                name="description"
                placeholder="Describe the product..."
                value={product.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Price (₹)</label>
              <input
                type="number"
                name="price"
                placeholder="0.00"
                value={product.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Stock</label>
              <input
                type="number"
                name="stock"
                placeholder="0"
                value={product.stock}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                value={product.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Kitchen">Kitchen</option>
                <option value="Cleaning">Cleaning</option>
                <option value="Personal Care">Personal Care</option>
                <option value="Storage">Storage</option>
                <option value="Garden">Garden</option>
              </select>
            </div>

            <div className="form-group">
              <label>Eco Score</label>
              <input
                type="text"
                name="ecoScore"
                placeholder="e.g. 95%"
                value={product.ecoScore}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Image URL</label>
              <input
                type="text"
                name="imageUrl"
                placeholder="https://example.com/image.jpg"
                value={product.imageUrl}
                onChange={handleChange}
                required
              />
            </div>

            {product.imageUrl && (
              <div className="image-preview full-width">
                <FaImage className="preview-icon" />
                <img
                  src={product.imageUrl}
                  alt="Preview"
                  onError={(e) => (e.target.style.display = "none")}
                  onLoad={(e) => (e.target.style.display = "block")}
                />
              </div>
            )}

            <div className="checkbox-group full-width">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="biodegradable"
                  checked={product.biodegradable}
                  onChange={handleChange}
                />
                <FaLeaf className="checkbox-icon" />
                Biodegradable
              </label>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="recyclable"
                  checked={product.recyclable}
                  onChange={handleChange}
                />
                <FaRecycle className="checkbox-icon" />
                Recyclable
              </label>
            </div>
          </div>

          <button type="submit" disabled={submitting}>
            {submitting ? "Adding..." : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
}