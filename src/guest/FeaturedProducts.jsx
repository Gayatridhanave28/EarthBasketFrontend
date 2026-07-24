import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../css/FeaturedProducts.css";

function FeaturedProducts() {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            const response = await axios.get("http://localhost:9008/api/products/all");
            setProducts(response.data.slice(0, 8));
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <section className="featured">

            <h2>Featured Products</h2>

            <div className="featured-grid">

                {products.map((product) => (

                    <div className="product-card" key={product.productId}>

                        <img
                            src={product.imageUrl}
                            alt={product.productName}
                        />

                        <span className="eco-badge">
                            {product.ecoScore}
                        </span>

                        <h3>{product.productName}</h3>

                        <p>₹ {product.price}</p>

                        <Link
                            to={`/product/${product.productId}`}
                            className="details-btn"
                        >
                            View Details
                        </Link>

                    </div>

                ))}

            </div>

        </section>
    );
}

export default FeaturedProducts;