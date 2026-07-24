import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
    FaLeaf,
    FaArrowLeft,
    FaRegCopy,
    FaCheck,
    FaTags,
    FaBoxOpen,
    FaCheckCircle,
    FaTimesCircle,
    FaShoppingBag,
} from "react-icons/fa";
import "../css/ProductDetails.css";

export default function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [copied, setCopied] = useState(false);
    const [notice, setNotice] = useState("");

    useEffect(() => {
        axios
            .get(`https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/products/${id}`)
            .then((response) => {
                setProduct(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, [id]);

    const handleLogin = () => {
        setNotice("Please Register to continue shopping.");

        setTimeout(() => {
            navigate("/register");
        }, 900);
    };

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            // Clipboard not available - fail silently
        }
    };

    if (!product) {
        return (
            <section className="product-details is-loading">
                <div className="pd-media">
                    <div className="skel skel-image" />
                </div>

                <div className="pd-info">
                    <div className="skel skel-line w-30" />
                    <div className="skel skel-line w-80 h-lg" />
                    <div className="skel skel-line w-20 h-lg" />
                    <div className="skel skel-line w-100" />
                    <div className="skel skel-line w-90" />
                    <div className="skel skel-line w-60" />
                </div>
            </section>
        );
    }

    const inStock = Number(product.stock) > 0;

    return (
        <section className="product-details">
            <Link to="/products" className="back-link">
                <FaArrowLeft aria-hidden="true" /> Back to Products
            </Link>

            <div className="pd-grid">
                <div className="pd-media">
                    <div className="image-frame">
                        <img src={product.imageUrl} alt={product.productName} />
                        <span className="eco-badge">🌱 {product.ecoScore}</span>
                    </div>
                </div>

                <div className="pd-info">
                    <span className="eyebrow">
                        <FaLeaf aria-hidden="true" /> {product.category}
                    </span>

                    <div className="title-row">
                        <h1>{product.productName}</h1>

                        <button
                            type="button"
                            className="share-btn"
                            onClick={handleCopyLink}
                            aria-label="Copy product link"
                        >
                            {copied ? (
                                <FaCheck aria-hidden="true" />
                            ) : (
                                <FaRegCopy aria-hidden="true" />
                            )}
                        </button>
                    </div>

                    <p className="price">₹ {product.price}</p>

                    <p className="description">{product.description}</p>

                    <div className="spec-grid">
                        <div className="spec-item">
                            <span className="spec-icon">
                                <FaTags aria-hidden="true" />
                            </span>
                            <div>
                                <h4>Category</h4>
                                <p>{product.category}</p>
                            </div>
                        </div>

                        <div className="spec-item">
                            <span className="spec-icon">
                                <FaBoxOpen aria-hidden="true" />
                            </span>
                            <div>
                                <h4>Stock</h4>
                                <p className={inStock ? "in-stock" : "out-stock"}>
                                    {product.stock} · {inStock ? "In Stock" : "Out of Stock"}
                                </p>
                            </div>
                        </div>

                        <div className={`spec-item ${product.biodegradable ? "is-yes" : "is-no"}`}>
                            <span className="spec-icon">
                                {product.biodegradable ? (
                                    <FaCheckCircle aria-hidden="true" />
                                ) : (
                                    <FaTimesCircle aria-hidden="true" />
                                )}
                            </span>
                            <div>
                                <h4>Biodegradable</h4>
                                <p>{product.biodegradable ? "Yes" : "No"}</p>
                            </div>
                        </div>

                        <div className={`spec-item ${product.recyclable ? "is-yes" : "is-no"}`}>
                            <span className="spec-icon">
                                {product.recyclable ? (
                                    <FaCheckCircle aria-hidden="true" />
                                ) : (
                                    <FaTimesCircle aria-hidden="true" />
                                )}
                            </span>
                            <div>
                                <h4>Recyclable</h4>
                                <p>{product.recyclable ? "Yes" : "No"}</p>
                            </div>
                        </div>
                    </div>

                    <button type="button" className="cart-btn" onClick={handleLogin}>
                        <FaShoppingBag aria-hidden="true" /> Register to Continue Shopping
                    </button>

                    {notice && (
                        <p className="notice" role="status">
                            {notice}
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
}