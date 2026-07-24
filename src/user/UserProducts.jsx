import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaLeaf, FaSearch, FaTimes, FaArrowRight } from "react-icons/fa";
import "../css/UserProducts.css";

const CATEGORIES = [
    "All",
    "Kitchen",
    "Cleaning",
    "Personal Care",
    "Storage",
    "Garden",
];

export default function Products() {
    const [products, setProducts] = useState([]);
    const [keyword, setKeyword] = useState("");
    const [category, setCategory] = useState("All");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const fetchProducts = async () => {
        setLoading(true);

        try {
            const res = await axios.get("https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/products/all");
            setProducts(res.data);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    const searchProducts = async () => {
        if (keyword.trim() === "") {
            fetchProducts();
            return;
        }

        setLoading(true);

        try {
            const res = await axios.get(
                `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/products/search?keyword=${keyword}`
            );

            setProducts(res.data);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    const clearSearch = () => {
        setKeyword("");
        fetchProducts();
    };

    const filterCategory = async (cat) => {
        setCategory(cat);

        if (cat === "All") {
            fetchProducts();
            return;
        }

        setLoading(true);

        try {
            const res = await axios.get(
                `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/products/category/${cat}`
            );

            setProducts(res.data);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="user-products">
            <header className="products-header">
                <span className="eyebrow">
                    <FaLeaf aria-hidden="true" /> Marketplace
                </span>
                <h1>Eco Products</h1>
            </header>

            <div className="top-bar">
                <div className="search-box">
                    <FaSearch className="search-icon" aria-hidden="true" />

                    <input
                        type="text"
                        placeholder="Search Products..."
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && searchProducts()}
                    />

                    {keyword && (
                        <button
                            type="button"
                            className="clear-btn"
                            onClick={clearSearch}
                            aria-label="Clear search"
                        >
                            <FaTimes aria-hidden="true" />
                        </button>
                    )}
                </div>

                <button
                    type="button"
                    className="search-btn"
                    onClick={searchProducts}
                >
                    Search
                </button>
            </div>

            <div className="category-buttons">
                {CATEGORIES.map((cat) => (
                    <button
                        type="button"
                        key={cat}
                        className={category === cat ? "active" : ""}
                        onClick={() => filterCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="product-grid">
                {loading ? (
                    Array.from({ length: 8 }).map((_, i) => (
                        <div className="product-card skeleton" key={`skeleton-${i}`}>
                            <div className="skeleton-image" />
                            <div className="skeleton-line w-70" />
                            <div className="skeleton-line w-40" />
                            <div className="skeleton-line w-50" />
                        </div>
                    ))
                ) : (
                    products.map((product, i) => (
                        <div
                            className="product-card"
                            style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
                            key={product.productId}
                        >
                            <div className="image-wrap">
                                <img
                                    src={product.imageUrl}
                                    alt={product.productName}
                                    loading="lazy"
                                />
                            </div>

                            <div className="product-content">
                                <h3>{product.productName}</h3>
                                <p>{product.description}</p>
                                <h2>₹ {product.price}</h2>

                                <div className="eco-info">
                                    {product.biodegradable && (
                                        <span className="green">Biodegradable</span>
                                    )}

                                    {product.recyclable && (
                                        <span className="blue">Recyclable</span>
                                    )}
                                </div>

                                <Link
                                    to={`/user/product/${product.productId}`}
                                    className="details-bttn"
                                >
                                    View Details <FaArrowRight aria-hidden="true" />
                                </Link>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}