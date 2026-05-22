import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import AdminLogin from "./pages/AdminLogin"
import AdminDashboard from "./pages/AdminDashboard";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AddCategory from "./pages/AddCategory";
import ManageCategory from "./pages/ManageCategory";
import AddFood from "./pages/AddFood";
import ManageFood from "./pages/ManageFood";
import SearchPage from "./pages/SearchPage";
import Register from "./components/Register";
import Login from "./components/Login";
import FoodDetail from "./pages/FoodDetail";

function App() {

  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2000} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard></AdminDashboard>}></Route>
        <Route path="/add-category" element={<AddCategory></AddCategory>}></Route>
        <Route path="/manage-category" element={<ManageCategory></ManageCategory>}></Route>
        <Route path="/add-food" element={<AddFood></AddFood>}></Route>
        <Route path="/manage-food" element={<ManageFood></ManageFood>}></Route>
        <Route path="/search" element={<SearchPage></SearchPage>}></Route>
        <Route path="/register" element={<Register></Register>}></Route>
        <Route path="/login" element={<Login></Login>}></Route>
        <Route path="/food/:id" element={<FoodDetail></FoodDetail>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
