import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
    FaHeart,
    FaHeartBroken,
    FaTrash,
    FaArrowRight,
} from "react-icons/fa";
import "../css/Wishlist.css";

export default function Wishlist() {
    const [wishlist, setWishlist] = useState([]);
    const [removingId, setRemovingId] = useState(null);
    const [notice, setNotice] = useState("");

    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        loadWishlist();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const loadWishlist = async () => {
        try {
            const res = await axios.get(
                `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/wishlist/${user.userId}`
            );

            setWishlist(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const removeItem = (wishlistId) => {
        // play the remove animation first, then hit the API
        setRemovingId(wishlistId);

        setTimeout(async () => {
            try {
                await axios.delete(
                    `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/wishlist/remove/${wishlistId}`
                );

                setNotice("Removed from Wishlist");
                await loadWishlist();

                setTimeout(() => setNotice(""), 2200);
            } catch (error) {
                console.log(error);
            } finally {
                setRemovingId(null);
            }
        }, 260);
    };

    return (
        <div className="wishlist-page">
            <header className="wishlist-header">
                <span className="eyebrow">
                    <FaHeart aria-hidden="true" /> Saved for later
                </span>

                <h1>My Wishlist 🩷 </h1>

                {wishlist.length > 0 && (
                    <p className="result-count">
                        {wishlist.length}{" "}
                        {wishlist.length === 1 ? "item" : "items"} saved
                    </p>
                )}
            </header>

            {notice && (
                <p className="wishlist-notice" role="status">
                    {notice}
                </p>
            )}

            {wishlist.length === 0 ? (
                <div className="empty">
                    <FaHeartBroken aria-hidden="true" />
                    <h2>Your wishlist is empty.</h2>
                    <Link to="/user/products" className="shop-btn">
                        Browse Products <FaArrowRight aria-hidden="true" />
                    </Link>
                </div>
            ) : (
                <div className="wishlist-grid">
                    {wishlist.map((item, i) => (
                        <div
                            className={`wishlist-card ${
                                removingId === item.wishlistId ? "is-removing" : ""
                            }`}
                            style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
                            key={item.wishlistId}
                        >
                            <div className="image-wrap">
                                <img
                                    src={item.product.imageUrl}
                                    alt={item.product.productName}
                                    loading="lazy"
                                />
                            </div>

                            <div className="wishlist-content">
                                <span className="category-tag">
                                    {item.product.category}
                                </span>

                                <h3>{item.product.productName}</h3>

                                <h2 className="price">₹ {item.product.price}</h2>

                                <div className="buttons">
                                    <Link
                                        to={`/user/product/${item.product.productId}`}
                                        className="details-btn"
                                    >
                                        View <FaArrowRight aria-hidden="true" />
                                    </Link>

                                    <button
                                        type="button"
                                        className="remove-btn"
                                        onClick={() => removeItem(item.wishlistId)}
                                        aria-label={`Remove ${item.product.productName} from wishlist`}
                                    >
                                        <FaTrash aria-hidden="true" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}