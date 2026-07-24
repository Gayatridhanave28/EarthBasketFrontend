import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash, FaBoxOpen } from "react-icons/fa";
import "../css/ManageProducts.css";

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/products/all"
      );

      setProducts(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/products/delete/${id}`
      );

      alert("Product Deleted Successfully");

      getProducts();
    } catch (error) {
      console.log(error);

      alert("Unable to delete product.");
    }
  };

  return (
    <div className="manage-products">
      <div className="heading">
        <h1>Manage Products</h1>

        <Link to="/admin/add-product" className="add-btn">
          + Add Product
        </Link>
      </div>

      {loading ? (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Eco Score</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {[...Array(4)].map((_, i) => (
                <tr key={i} className="skeleton-row">
                  <td colSpan="8">
                    <div className="skeleton-bar"></div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <FaBoxOpen />
          <p>No products found.</p>
          <Link to="/admin/add-product" className="add-btn">
            + Add your first product
          </Link>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Eco Score</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product, index) => (
                <tr
                  key={product.productId}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <td data-label="ID">{product.productId}</td>

                  <td data-label="Image">
                    <img
                      src={product.imageUrl}
                      alt={product.productName}
                      className="product-image"
                    />
                  </td>

                  <td data-label="Name">{product.productName}</td>

                  <td data-label="Category">{product.category}</td>

                  <td data-label="Price">₹ {product.price}</td>

                  <td data-label="Stock">{product.stock}</td>

                  <td data-label="Eco Score">{product.ecoScore}</td>

                  <td data-label="Actions">
                    <div className="action-buttons">
                      <Link
                        to={`/admin/edit-product/${product.productId}`}
                        className="edit-btn"
                      >
                        <FaEdit />
                        Edit
                      </Link>

                      <button
                        className="delete-btn"
                        onClick={() => deleteProduct(product.productId)}
                      >
                        <FaTrash />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}