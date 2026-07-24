import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
    FaLeaf,
    FaArrowRight,
    FaSort,
    FaBoxOpen,
    FaRecycle,
} from "react-icons/fa";
import "../css/Products.css";

const SORT_OPTIONS = [
    { value: "default", label: "Sort: Featured" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "eco-desc", label: "Eco Score: High to Low" },
];

export default function Products() {
    const { category } = useParams();
    const [searchParams] = useSearchParams();
    const keyword = searchParams.get("search");

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sortBy, setSortBy] = useState("default");
    const [filters, setFilters] = useState({
        biodegradable: false,
        recyclable: false,
    });

    useEffect(() => {
        setLoading(true);

        let request;

        // Search
        if (keyword && keyword.trim() !== "") {
            request = axios.get(
                `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/products/search?keyword=${keyword}`
            );
        }
        // Category
        else if (category) {
            request = axios.get(
                `https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/products/category/${category}`
            );
        }
        // All Products
        else {
            request = axios.get("https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/products/all");
        }

        request
            .then((response) => {
                setProducts(response.data);
            })
            .catch((error) => {
                console.log(error);
                setProducts([]);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [category, keyword]);

    const toggleFilter = (key) => {
        setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const visibleProducts = useMemo(() => {
        let list = [...products];

        if (filters.biodegradable) {
            list = list.filter((p) => p.biodegradable);
        }
        if (filters.recyclable) {
            list = list.filter((p) => p.recyclable);
        }

        if (sortBy === "price-asc") {
            list.sort((a, b) => a.price - b.price);
        } else if (sortBy === "price-desc") {
            list.sort((a, b) => b.price - a.price);
        } else if (sortBy === "eco-desc") {
            list.sort((a, b) => b.ecoScore - a.ecoScore);
        }

        return list;
    }, [products, filters, sortBy]);

    const heading = keyword
        ? `Search Results : ${keyword}`
        : category
        ? category.toUpperCase()
        : "All Eco Products";

    return (
        <section className="products-page">
            <header className="products-header">
                <span className="eyebrow">
                    <FaLeaf aria-hidden="true" /> Eco Marketplace
                </span>

                <h1 className="page-title">{heading}</h1>

                {!loading && (
                    <p className="result-count">
                        {visibleProducts.length}{" "}
                        {visibleProducts.length === 1 ? "product" : "products"} found
                    </p>
                )}
            </header>

            <div className="products-toolbar">
                <div className="filter-chips">
                    <button
                        type="button"
                        className={`chip ${filters.biodegradable ? "is-active" : ""}`}
                        onClick={() => toggleFilter("biodegradable")}
                    >
                        ♻️ Biodegradable
                    </button>

                    <button
                        type="button"
                        className={`chip ${filters.recyclable ? "is-active" : ""}`}
                        onClick={() => toggleFilter("recyclable")}
                    >
                        <FaRecycle aria-hidden="true" /> Recyclable
                    </button>
                </div>

                <label className="sort-select">
                    <FaSort aria-hidden="true" />
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                    >
                        {SORT_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            <div className="products-grid">
                {loading ? (
                    Array.from({ length: 8 }).map((_, i) => (
                        <div className="product-card skeleton" key={`skeleton-${i}`}>
                            <div className="skeleton-image" />
                            <div className="skeleton-line w-70" />
                            <div className="skeleton-line w-40" />
                            <div className="skeleton-line w-50" />
                        </div>
                    ))
                ) : visibleProducts.length > 0 ? (
                    visibleProducts.map((product, i) => (
                        <div
                            className="product-card"
                            style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
                            key={product.productId}
                        >
                            <div className="image-wrap">
                                <img
                                    src={product.imageUrl}
                                    alt={product.productName}
                                    className="product-image"
                                    loading="lazy"
                                />
                                <span className="eco-score">🌱 {product.ecoScore}</span>
                            </div>

                            <div className="product-content">
                                <h3>{product.productName}</h3>

                                <p className="description">{product.description}</p>

                                <div className="badges">
                                    {product.biodegradable && (
                                        <span className="badge">♻️ Biodegradable</span>
                                    )}

                                    {product.recyclable && (
                                        <span className="badge">🔄 Recyclable</span>
                                    )}
                                </div>

                                <div className="card-footer">
                                    <h2 className="price">₹ {product.price}</h2>

                                    <Link
                                        to={`/product/${product.productId}`}
                                        className="details-btn"
                                    >
                                        View Details <FaArrowRight aria-hidden="true" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="empty-state">
                        <FaBoxOpen aria-hidden="true" />
                        <h2>No Products Found</h2>
                    </div>
                )}
            </div>
        </section>
    );
}