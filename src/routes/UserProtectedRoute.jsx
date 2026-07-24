import { Navigate } from "react-router-dom";

const UserProtectedRoute = ({ children }) => {

    console.log("UserProtectedRoute executed");

    const user = JSON.parse(localStorage.getItem("user"));
    console.log(user);

    if (!user) {
        console.log("Redirecting to login");
        return <Navigate to="/login" replace />;
    }

    if (user.role !== "ROLE_USER") {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default UserProtectedRoute;