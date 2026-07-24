import React from 'react'
import UserNavbar from "../user/UserNavbar";
import { Outlet } from 'react-router-dom'
import Footer from "../guest/Footer";

export default function UserLayout() {
  return (
    <div>
      <UserNavbar />
       
      <Outlet />
      <Footer/>
    </div>
  )
}
