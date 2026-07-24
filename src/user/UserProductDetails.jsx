import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import {
    FaLeaf,
    FaShoppingCart,
    FaHeart,
    FaCheck,
    FaStar,
} from "react-icons/fa";
import "../css/UserProductDetails.css";

export default function UserProductDetails() {
    const { id } = useParams();
    const user = JSON.parse(localStorage.getItem("user"));

    const [product, setProduct] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [averageRating, setAverageRating] = useState(0);

    const [review, setReview] = useState({
        rating: 5,
        comment: "",
    });

    const [cartLoading, setCartLoading] = useState(false);
    const [cartAdded, setCartAdded] = useState(false);
    const [wishLoading, setWishLoading] = useState(false);
    const [wishAdded, setWishAdded] = useState(false);
    const [actionNotice, setActionNotice] = useState(null);

    const [submitting, setSubmitting] = useState(false);
    const [reviewNotice, setReviewNotice] = useState(null);

    useEffect(() => {
        loadProduct();
        loadReviews();
        loadAverageRating();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const loadProduct = async () => {
        try {
            const res = await axios.get(
                `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/products/${id}`
            );
            setProduct(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const loadReviews = async () => {
        try {
            const res = await axios.get(
                `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/reviews/product/${id}`
            );
            setReviews(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const loadAverageRating = async () => {
        try {
            const res = await axios.get(
                `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/reviews/average/${id}`
            );
            setAverageRating(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleReviewChange = (e) => {
        setReview({ ...review, [e.target.name]: e.target.value });
    };

    const setRating = (value) => {
        setReview((prev) => ({ ...prev, rating: value }));
    };

    const submitReview = async () => {
        setSubmitting(true);

        try {
            await axios.post("https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/reviews/add", {
                user: { userId: user.userId },
                product: { productId: product.productId },
                rating: review.rating,
                comment: review.comment,
            });

            setReviewNotice({
                type: "success",
                message: "Review Submitted Successfully",
            });

            setReview({ rating: 5, comment: "" });
            loadReviews();
            loadAverageRating();
        } catch (error) {
            console.log(error);
            setReviewNotice({
                type: "error",
                message: "Unable to submit review",
            });
        } finally {
            setSubmitting(false);
            setTimeout(() => setReviewNotice(null), 2500);
        }
    };

    const addToCart = async () => {
        setCartLoading(true);

        try {
            await axios.post("https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/cart/add", {
                user: { userId: user.userId },
                product: { productId: product.productId },
                quantity: 1,
            });

            setCartAdded(true);
            setActionNotice({ type: "success", message: "Product added to Cart" });
            setTimeout(() => setCartAdded(false), 1800);
        } catch (error) {
            console.log(error);
            setActionNotice({ type: "error", message: "Unable to add product" });
        } finally {
            setCartLoading(false);
            setTimeout(() => setActionNotice(null), 2500);
        }
    };

    const addToWishlist = async () => {
        setWishLoading(true);

        try {
            await axios.post("https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/wishlist/add", {
                user: { userId: user.userId },
                product: { productId: product.productId },
            });

            setWishAdded(true);
            setActionNotice({ type: "success", message: "Added to Wishlist" });
            setTimeout(() => setWishAdded(false), 1800);
        } catch (error) {
            console.log(error);
            setActionNotice({
                type: "error",
                message: "Unable to add to Wishlist",
            });
        } finally {
            setWishLoading(false);
            setTimeout(() => setActionNotice(null), 2500);
        }
    };

    if (!product) {
        return (
            <div className="upd-page is-loading">
                <div className="details-card">
                    <div className="skel skel-image" />
                    <div className="info-section">
                        <div className="skel skel-line w-30" />
                        <div className="skel skel-line w-70 h-lg" />
                        <div className="skel skel-line w-20 h-lg" />
                        <div className="skel skel-line w-100" />
                        <div className="skel skel-line w-90" />
                    </div>
                </div>
            </div>
        );
    }

    const roundedAvg = Math.round(Number(averageRating));

    return (
        <div className="upd-page">
            <div className="details-card">
                <div className="image-section">
                    <img src={product.imageUrl} alt={product.productName} />
                </div>

                <div className="info-section">
                    <span className="category-tag">{product.category}</span>

                    <h1>{product.productName}</h1>

                    <p className="price">₹{product.price}</p>

                    <p className="description">{product.description}</p>

                    <div className="badges">
                        {product.biodegradable && (
                            <span className="badge green">Biodegradable</span>
                        )}

                        {product.recyclable && (
                            <span className="badge blue">Recyclable</span>
                        )}

                        <span className="badge eco">
                            <FaLeaf aria-hidden="true" /> Eco Score : {product.ecoScore}
                        </span>
                    </div>

                    <p className="stock">
                        Stock : <strong>{product.stock}</strong>
                    </p>

                    <div className="buttons">
                        <button
                            type="button"
                            className="cart-bttn"
                            onClick={addToCart}
                            disabled={cartLoading}
                        >
                            {cartLoading ? (
                                <span className="spinner" />
                            ) : cartAdded ? (
                                <FaCheck aria-hidden="true" />
                            ) : (
                                <FaShoppingCart aria-hidden="true" />
                            )}
                            {cartAdded ? "Added" : "Add to Cart"}
                        </button>

                        <button
                            type="button"
                            className="wish-bttn"
                            onClick={addToWishlist}
                            disabled={wishLoading}
                        >
                            {wishLoading ? (
                                <span className="spinner dark" />
                            ) : wishAdded ? (
                                <FaCheck aria-hidden="true" />
                            ) : (
                                <FaHeart aria-hidden="true" />
                            )}
                            {wishAdded ? "Added" : "Wishlist"}
                        </button>
                    </div>

                    {actionNotice && (
                        <p className={`action-notice ${actionNotice.type}`} role="status">
                            {actionNotice.message}
                        </p>
                    )}
                </div>
            </div>

            {/* Review Container Starts Here */}
            <div className="review-container">
                <div className="review-section">
                    <div className="rating-summary">
                        <h2>Average Rating</h2>

                        <div className="rating-value">
                            {Number(averageRating).toFixed(1)} <span>/ 5</span>
                        </div>

                        <div className="stars-display" aria-hidden="true">
                            {[1, 2, 3, 4, 5].map((n) => (
                                <FaStar
                                    key={n}
                                    className={n <= roundedAvg ? "filled" : ""}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="write-review">
                        <h3>Write a Review</h3>

                        <div className="star-input" role="radiogroup" aria-label="Rating">
                            {[1, 2, 3, 4, 5].map((n) => (
                                <button
                                    type="button"
                                    key={n}
                                    className={`star-btn ${n <= review.rating ? "filled" : ""}`}
                                    onClick={() => setRating(n)}
                                    aria-label={`${n} star${n > 1 ? "s" : ""}`}
                                    aria-pressed={n <= review.rating}
                                >
                                    <FaStar aria-hidden="true" />
                                </button>
                            ))}
                        </div>

                        <textarea
                            rows="5"
                            name="comment"
                            placeholder="Write your review..."
                            value={review.comment}
                            onChange={handleReviewChange}
                        ></textarea>

                        <button
                            type="button"
                            className="review-bttn"
                            onClick={submitReview}
                            disabled={submitting}
                        >
                            {submitting && <span className="spinner" />}
                            {submitting ? "Submitting..." : "Submit Review"}
                        </button>

                        {reviewNotice && (
                            <p
                                className={`action-notice ${reviewNotice.type}`}
                                role="status"
                            >
                                {reviewNotice.message}
                            </p>
                        )}
                    </div>
                </div>

                <hr />

                <div className="reviews-list">
                    <h2>Customer Reviews</h2>

                    <div className="review-grid">
                        {reviews.length === 0 ? (
                            <p className="no-review">No Reviews Yet.</p>
                        ) : (
                            reviews.map((r, i) => (
                                <div
                                    className="review-card"
                                    style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
                                    key={r.reviewId}
                                >
                                    <div className="review-header">
                                        <span className="review-stars">
                                            {"⭐".repeat(r.rating)}
                                        </span>
                                        <span className="review-user">{r.user.name}</span>
                                    </div>

                                    <p className="review-comment">{r.comment}</p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}