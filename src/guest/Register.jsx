import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../css/Register.css";

export default function Register() {

    const [user, setUser] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const response = await axios.post(
                "https://earthbasket-eco-friendly-e-commerce-ikz3.onrender.com/api/user/register",
                user
            );

            alert("Registration Successful!");

            setUser({
                name: "",
                email: "",
                password: ""
            });

        } catch (error) {

            console.log(error);

            alert("Registration Failed!");

        }
    };

    return (

        <div className="register-container">

            <div className="register-card">

                <h1>Create Account</h1>

                <p>
                    Join EarthBasket and start shopping eco-friendly products.
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Full Name</label>

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter Full Name"
                        value={user.name}
                        onChange={handleChange}
                        required
                    />

                    <label>Email</label>

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={user.email}
                        onChange={handleChange}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={user.password}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        Register
                    </button>

                </form>

                <p className="login-text">

                    Already have an account?

                    <Link to="/login">
                        Login
                    </Link>

                </p>

            </div>

        </div>

    );

}