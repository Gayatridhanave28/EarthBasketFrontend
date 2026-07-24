import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash, FaCheck, FaTimes, FaShoppingBag } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../css/Cart.css";

export default function Cart() {
    const [cartItems, setCartItems] = useState([]);
    const [confirmId, setConfirmId] = useState(null);
    const [removingId, setRemovingId] = useState(null);
    const [errorMsg, setErrorMsg] = useState("");
    const [checkingOut, setCheckingOut] = useState(false);
    const [orderNotice, setOrderNotice] = useState("");

    const user = JSON.parse(localStorage.getItem("user"));
    const navigate = useNavigate();

    useEffect(() => {
        fetchCart();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const fetchCart = async () => {
        try {
            const res = await axios.get(
                `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/cart/${user.userId}`
            );

            setCartItems(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const requestRemove = (cartId) => {
        setConfirmId(cartId);
    };

    const cancelRemove = () => {
        setConfirmId(null);
    };

    const confirmRemove = (cartId) => {
        setConfirmId(null);
        setRemovingId(cartId);

        setTimeout(async () => {
            try {
                await axios.delete(
                    `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/cart/remove/${cartId}`
                );

                await fetchCart();
            } catch (error) {
                console.log(error);
                setErrorMsg("Unable to remove item");
                setTimeout(() => setErrorMsg(""), 2500);
            } finally {
                setRemovingId(null);
            }
        }, 260);
    };

    const handleCheckout = async () => {
        setCheckingOut(true);

        try {
            await axios.post("https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/orders/place", {
                user: {
                    userId: user.userId,
                },
            });

            setOrderNotice("Order placed successfully");

            setTimeout(() => {
                navigate("/user/orders");
            }, 900);
        } catch (err) {
            console.log(err);
            setCheckingOut(false);
        }
    };

    const total = cartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );

    return (
        <div className="cart-container">
            <header className="cart-header">
                <span className="eyebrow">Shopping Cart</span>
                <h1>My Cart</h1>

                {cartItems.length > 0 && (
                    <p className="result-count">
                        {cartItems.length}{" "}
                        {cartItems.length === 1 ? "item" : "items"}
                    </p>
                )}
            </header>

            {errorMsg && (
                <p className="cart-notice error" role="status">
                    {errorMsg}
                </p>
            )}

            {cartItems.length === 0 ? (
                <div className="empty-cart">
                    <FaShoppingBag aria-hidden="true" />
                    <h2>Your cart is empty</h2>
                </div>
            ) : (
                <>
                    <div className="cart-list">
                        {cartItems.map((item, i) => (
                            <div
                                className={`cart-card ${
                                    removingId === item.cartId ? "is-removing" : ""
                                }`}
                                style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
                                key={item.cartId}
                            >
                                <img
                                    src={item.product.imageUrl}
                                    alt={item.product.productName}
                                />

                                <div className="cart-details">
                                    <h3>{item.product.productName}</h3>
                                    <p className="description">
                                        {item.product.description}
                                    </p>
                                    <h4>₹{item.product.price}</h4>
                                    <p className="quantity">
                                        Quantity : <strong>{item.quantity}</strong>
                                    </p>
                                </div>

                                {confirmId === item.cartId ? (
                                    <div className="confirm-row">
                                        <span>Remove this item?</span>
                                        <button
                                            type="button"
                                            className="confirm-yes"
                                            onClick={() => confirmRemove(item.cartId)}
                                            aria-label="Confirm remove"
                                        >
                                            <FaCheck aria-hidden="true" />
                                        </button>
                                        <button
                                            type="button"
                                            className="confirm-no"
                                            onClick={cancelRemove}
                                            aria-label="Cancel remove"
                                        >
                                            <FaTimes aria-hidden="true" />
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        type="button"
                                        className="remove-btn"
                                        onClick={() => requestRemove(item.cartId)}
                                        aria-label={`Remove ${item.product.productName} from cart`}
                                    >
                                        <FaTrash aria-hidden="true" />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h2>Total : ₹{total}</h2>

                        {orderNotice ? (
                            <p className="cart-notice success" role="status">
                                {orderNotice}
                            </p>
                        ) : (
                            <button
                                type="button"
                                className="checkout-btn"
                                onClick={handleCheckout}
                                disabled={checkingOut}
                            >
                                {checkingOut && <span className="spinner" />}
                                {checkingOut ? "Placing Order..." : "Place Order"}
                            </button>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}