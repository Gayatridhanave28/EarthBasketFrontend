import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaChevronDown, FaBoxOpen, FaCalendarAlt } from "react-icons/fa";
import "../css/Orders.css";

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [orderItems, setOrderItems] = useState({});
    const [expandedId, setExpandedId] = useState(null);

    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        loadOrders();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const loadOrders = async () => {
        try {
            const res = await axios.get(
                `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/orders/user/${user.userId}`
            );

            setOrders(res.data);

            if (res.data.length > 0) {
                setExpandedId(res.data[0].orderId);
            }

            res.data.forEach((order) => {
                loadOrderItems(order.orderId);
            });
        } catch (err) {
            console.log(err);
        }
    };

    const loadOrderItems = async (orderId) => {
        try {
            const res = await axios.get(
                `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/orderitems/order/${orderId}`
            );

            setOrderItems((prev) => ({
                ...prev,
                [orderId]: res.data,
            }));
        } catch (err) {
            console.log(err);
        }
    };

    const toggleOrder = (orderId) => {
        setExpandedId((prev) => (prev === orderId ? null : orderId));
    };

    return (
        <div className="orders-container">
            <header className="orders-header">
                <span className="eyebrow">Order History</span>
                <h1>My Orders 🛍️</h1>

                {orders.length > 0 && (
                    <p className="result-count">
                        {orders.length} {orders.length === 1 ? "order" : "orders"}
                    </p>
                )}
            </header>

            {orders.length === 0 ? (
                <div className="empty-orders">
                    <FaBoxOpen aria-hidden="true" />
                    <h2>No Orders Found</h2>
                </div>
            ) : (
                <div className="orders-list">
                    {orders.map((order, i) => {
                        const isOpen = expandedId === order.orderId;

                        return (
                            <div
                                className="order-card"
                                style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
                                key={order.orderId}
                            >
                                <button
                                    type="button"
                                    className="order-summary"
                                    onClick={() => toggleOrder(order.orderId)}
                                    aria-expanded={isOpen}
                                >
                                    <div className="order-id-block">
                                        <h2>Order #{order.orderId}</h2>
                                        <p className="order-date">
                                            <FaCalendarAlt aria-hidden="true" /> {order.orderDate}
                                        </p>
                                    </div>

                                    <span
                                        className={`status ${order.status.toLowerCase()}`}
                                    >
                                        {order.status}
                                    </span>

                                    <span className="order-total">
                                        ₹{order.totalAmount}
                                    </span>

                                    <FaChevronDown
                                        className={`chevron ${isOpen ? "is-open" : ""}`}
                                        aria-hidden="true"
                                    />
                                </button>

                                <div className={`order-body ${isOpen ? "is-open" : ""}`}>
                                    <div className="order-body-inner">
                                        <div className="products">
                                            {orderItems[order.orderId]?.map((item) => (
                                                <div
                                                    className="product-row"
                                                    key={item.orderItemId}
                                                >
                                                    <img
                                                        src={item.product.imageUrl}
                                                        alt={item.product.productName}
                                                    />

                                                    <div className="product-info">
                                                        <h3>{item.product.productName}</h3>
                                                        <p>Quantity : {item.quantity}</p>
                                                    </div>

                                                    <p className="product-price">
                                                        ₹{item.price}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="order-footer">
                                            <h3>Total : ₹{order.totalAmount}</h3>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}