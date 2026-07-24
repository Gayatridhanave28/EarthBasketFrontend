import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaClipboardList } from "react-icons/fa";
import "../css/ManageOrders.css";

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    setLoading(true);

    axios
      .get("https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/orders/all")
      .then((response) => {
        setOrders(response.data);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const updateStatus = (id, status) => {
    axios
      .put(`https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/orders/status/${id}?status=${status}`)
      .then(() => {
        loadOrders();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const deleteOrder = (id) => {
    console.log("Deleting Order:", id);

    if (window.confirm("Delete this order?")) {
      axios
        .delete(`https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/orders/${id}`)
        .then(() => {
          alert("Order Deleted Successfully");
          loadOrders();
        })
        .catch((error) => {
          console.log(error);
          console.log(error.response);
        });
    }
  };

  const statusClass = (status) => {
    switch (status) {
      case "Pending":
        return "status-pending";
      case "Shipped":
        return "status-shipped";
      case "Delivered":
        return "status-delivered";
      case "Cancelled":
        return "status-cancelled";
      default:
        return "";
    }
  };

  return (
    <div className="manage-orders">
      <div className="heading">
        <h1>Manage Orders</h1>
      </div>

      {loading ? (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>User ID</th>
                <th>Order Date</th>
                <th>Total Amount</th>
                <th>Status</th>
                <th>Update</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {[...Array(4)].map((_, i) => (
                <tr key={i} className="skeleton-row">
                  <td colSpan="7">
                    <div className="skeleton-bar"></div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : orders.length === 0 ? (
        <div className="empty-state">
          <FaClipboardList />
          <p>No orders found.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>User ID</th>
                <th>Order Date</th>
                <th>Total Amount</th>
                <th>Status</th>
                <th>Update</th>
                <th>Delete</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order, index) => (
                <tr
                  key={order.orderId}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <td data-label="Order ID">{order.orderId}</td>

                  <td data-label="User ID">{order.user?.userId}</td>

                  <td data-label="Order Date">{order.orderDate}</td>

                  <td data-label="Total Amount">₹ {order.totalAmount}</td>

                  <td data-label="Status">
                    <span className={`status-badge ${statusClass(order.status)}`}>
                      {order.status}
                    </span>
                  </td>

                  <td data-label="Update">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(order.orderId, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>

                  <td data-label="Delete">
                    <button
                      className="delete-btn"
                      onClick={() => deleteOrder(order.orderId)}
                    >
                      Delete
                    </button>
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