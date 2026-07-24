import { useState } from 'react'

import "./css/variables.css";

import './App.css'
import Home from './guest/Home'
import Login from './guest/Login'
import Register from './guest/Register'
import Contact from './guest/Contact'
import ProductDetails from './guest/ProductDetails'
import Products from './guest/Products'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import GuestLayout from './layouts/GuestLayout'
import About from './guest/About'


import UserLayout from "./layouts/UserLayout";
import UserHome from "./user/UserHome";
import UserProducts from "./user/UserProducts";
import UserProductDetails from "./user/UserProductDetails";
import Cart from "./user/Cart";
import Wishlist from "./user/Wishlist";
import Orders from "./user/Orders";
import Profile from "./user/Profile";
import EditProfile from "./user/EditProfile";

// ======================
// Admin Module Imports
// ======================

import AdminLayout from "./layouts/AdminLayout";

import AdminHome from "./admin/AdminHome";

import AddProduct from "./admin/AddProduct";

import ManageProducts from "./admin/ManageProducts";

import EditProduct from "./admin/EditProduct";

import ManageOrders from "./admin/ManageOrders";

import ContactMessages from "./admin/ContactMessages";

import AdminProfile from "./admin/AdminProfile";

import UserProtectedRoute from './routes/UserProtectedRoute';

import AdminProtectedRoute from './routes/AdminProtectedRoute';

function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Guest Routes */}
          <Route path="/" element={<GuestLayout />}>

            <Route index element={<Home />} />

            <Route path="products" element={<Products />} />

            <Route path="products/:category" element={<Products />} />

            <Route path="product/:id" element={<ProductDetails />} />

            <Route path="about" element={<About />} />

            <Route path="contact" element={<Contact />} />

            <Route path="login" element={<Login />} />

            <Route path="register" element={<Register />} />

          </Route>

          {/* ==========================
            User Module
        ========================== */}



          <Route
            path="/user"
            element={
              <UserProtectedRoute>
                <UserLayout />
              </UserProtectedRoute>
            } >
            <Route path="home" element={<UserHome />} />
            <Route path="products" element={<UserProducts />} />
            <Route path="product/:id" element={<UserProductDetails />} />
            <Route path="cart" element={<Cart />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="orders" element={<Orders />} />
            <Route path="profile" element={<Profile />} />
            <Route path="edit-profile" element={<EditProfile />} />
          </Route>


          <Route
            path="/admin"
            element={
              <AdminProtectedRoute>
                <AdminLayout />
              </AdminProtectedRoute>
            }
          >
            <Route path="dashboard" element={<AdminHome />} />
            <Route path="messages" element={<ContactMessages />} />
            <Route path="products" element={<ManageProducts />} />
            <Route path="orders" element={<ManageOrders />} />
            <Route path="profile" element={<AdminProfile />} />
            <Route path="add-product" element={<AddProduct />} />
            <Route path="edit-product/:id" element={<EditProduct />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
