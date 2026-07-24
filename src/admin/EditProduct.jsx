import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "../css/EditProduct.css";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    productName: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    imageUrl: "",
    ecoScore: "",
    biodegradable: false,
    recyclable: false,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProduct();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchProduct = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/products/${id}`
      );

      setProduct(response.data);
    } catch (error) {
      console.log(error);
      alert("Unable to fetch product.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setProduct({
      ...product,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      await axios.put(
        `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/products/update/${id}`,
        product
      );

      alert("Product Updated Successfully");

      navigate("/admin/products");
    } catch (error) {
      console.log(error);
      alert("Failed to Update Product");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="edit-product-main">
      <div className="edit-product-header">
        <h1>Edit Product</h1>
        <p>Update product details</p>
      </div>

      <div className="edit-product-card">
        {product.imageUrl && !loading && (
          <img
            src={product.imageUrl}
            alt={product.productName || "Product"}
            className="product-preview"
          />
        )}

        {loading ? (
          <div className="form-skeleton">
            <div className="skeleton-line"></div>
            <div className="skeleton-line"></div>
            <div className="skeleton-line"></div>
            <div className="skeleton-line"></div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="edit-product-form">
            <div className="form-group">
              <label>Product Name</label>
              <input
                type="text"
                name="productName"
                value={product.productName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                rows="4"
                name="description"
                value={product.description}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Price</label>
                <input
                  type="number"
                  name="price"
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
                  value={product.stock}
                  onChange={handleChange}
                  required
                />
              </div>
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
              <label>Image URL</label>
              <input
                type="text"
                name="imageUrl"
                value={product.imageUrl}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Eco Score</label>
              <input
                type="text"
                name="ecoScore"
                value={product.ecoScore}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkbox-section">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="biodegradable"
                  checked={product.biodegradable}
                  onChange={handleChange}
                />
                Biodegradable
              </label>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="recyclable"
                  checked={product.recyclable}
                  onChange={handleChange}
                />
                Recyclable
              </label>
            </div>

            <div className="button-group">
              <button type="submit" className="update-btn" disabled={saving}>
                {saving ? "Updating..." : "Update Product"}
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={() => navigate("/admin/products")}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}