import React from 'react'
import { Outlet } from 'react-router-dom'
import GuestNavbar from "../guest/GuestNavbar";
import Footer from "../guest/Footer";

export default function GuestLayout() {
    return (
        <>
            <GuestNavbar />
            <Outlet />
            <Footer />
        </>
    )
}
