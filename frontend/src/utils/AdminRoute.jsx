import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "./AuthProvider";

const AdminRoute = ({ children }) => {

    const { isLoggedIn, isAdmin } = useContext(AuthContext);

    if (!isLoggedIn) {
        return <Navigate to="/admin-login" replace />;
    }
    if (!isAdmin) {
        return <Navigate to="/" replace />;
    }
    return children;
};

export default AdminRoute;