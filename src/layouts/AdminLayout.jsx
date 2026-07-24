import React from "react";
import { Outlet } from "react-router-dom";
import AdminNavbar from "../admin/AdminNavbar";

export default function AdminLayout() {

  return (

    <div>

      <AdminNavbar />

      <Outlet />
    </div>

  );

}