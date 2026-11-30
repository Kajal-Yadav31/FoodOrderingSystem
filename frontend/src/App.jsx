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
import Cart from "./pages/Cart";
import PaymentsPage from "./pages/PaymentsPage";
import MyOrders from "./pages/MyOrders";
import OrderDetails from "./pages/OrderDetails";
import ProfilePage from "./pages/ProfilePage";
import ChangePassword from "./pages/ChangePassword";
import OrdersNotConfirmed from "./pages/OrdersNotConfirmed";
import FoodbeingPrepared from "./pages/FoodbeingPrepared";
import FoodPickup from "./pages/FoodPickup";
import FoodDelivered from "./pages/FoodDelivered";
import OrderCancelled from "./pages/OrderCancelled";
import AllOrders from "./pages/AllOrders";
import OrderConfirmed from "./pages/OrderConfirmed";
import OrderReport from "./pages/OrderReport";
import ViewFoodOrder from "./pages/ViewFoodOrder";
import SearchOrder from "./pages/SearchOrder";
import { Edit } from "lucide-react";
import EditCategory from "./pages/EditCategory";
import EditFood from "./pages/EditFood";
import ManageUsers from "./pages/ManageUsers";
import { CartProvoder } from "./context/CartContext";
import { WishlistProvoder } from "./context/WishlistContext";
import FoodList from "./pages/FoodList";
import Wishlist from "./pages/Wishlist";
import TrackOrder from "./pages/TrackOrder";
import ManageReviews from "./pages/ManageReviews";
import AuthProvider from "./utils/AuthProvider";
import AdminRoute from "./utils/AdminRoute";
import AIAssistant from "./AI-service/AIAssistant";
import AgentLog from "./AI-service/AgentLog";
import AgentLogDetail from "./AI-service/AgentLogDetail";

function App() {

  return (
    <AuthProvider>
      <WishlistProvoder>
        <CartProvoder>
          <BrowserRouter>
            <ToastContainer position="top-right" autoClose={2000} />
            <Routes>

              <Route path="/admin-login" element={<AdminLogin />} />

              <Route path="/admin-dashboard" element={<AdminRoute><AdminDashboard></AdminDashboard></AdminRoute>}></Route>

              <Route path="/manage-users" element={<ManageUsers></ManageUsers>}></Route>


              <Route path="/add-category" element={<AddCategory></AddCategory>}></Route>
              <Route path="/manage-category" element={<ManageCategory></ManageCategory>}></Route>
              <Route path="/edit-category/:id" element={<EditCategory></EditCategory>}></Route>


              <Route path="/add-food" element={<AddFood></AddFood>}></Route>
              <Route path="/manage-food" element={<ManageFood></ManageFood>}></Route>
              <Route path="/edit_food/:id" element={<EditFood></EditFood>}></Route>

              <Route path="/search" element={<SearchPage></SearchPage>}></Route>

              <Route path="/order-not-confirmed" element={<OrdersNotConfirmed></OrdersNotConfirmed>}></Route>
              <Route path="/order-confirmed" element={<OrderConfirmed></OrderConfirmed>}></Route>
              <Route path="/food-being-prepared" element={<FoodbeingPrepared></FoodbeingPrepared>}></Route>
              <Route path="/food-pickup" element={<FoodPickup></FoodPickup>}></Route>
              <Route path="/food-delivered" element={<FoodDelivered></FoodDelivered>}></Route>
              <Route path="/order-cancelled" element={<OrderCancelled></OrderCancelled>}></Route>
              <Route path="/all-orders" element={<AllOrders></AllOrders>}></Route>
              <Route path="/order-report" element={<OrderReport></OrderReport>}></Route>
              <Route path="/admin-view-order-detail/:orderNumber" element={<ViewFoodOrder></ViewFoodOrder>}></Route>
              <Route path="/search-order" element={<SearchOrder></SearchOrder>}></Route>
              <Route path="/manage-reviews" element={<ManageReviews></ManageReviews>}></Route>



              <Route path="/register" element={<Register></Register>}></Route>
              <Route path="/login" element={<Login></Login>}></Route>
              <Route path="/" element={<Home />} />
              <Route path="/food/:id" element={<FoodDetail></FoodDetail>}></Route>
              <Route path="/food-menu" element={<FoodList></FoodList>}></Route>
              <Route path="/cart" element={<Cart></Cart>}></Route>
              <Route path="/wishlist" element={<Wishlist></Wishlist>}></Route>

              <Route path="/track" element={<TrackOrder></TrackOrder>}></Route>
              <Route path="/track-order/:paramOrderNumber" element={<TrackOrder></TrackOrder>}></Route>

              <Route path="/payment" element={<PaymentsPage></PaymentsPage>}></Route>
              <Route path="/my-orders" element={<MyOrders></MyOrders>}></Route>
              <Route path="/order-details/:order_number" element={<OrderDetails></OrderDetails>}></Route>

              <Route path="/profile" element={<ProfilePage></ProfilePage>}></Route>
              <Route path="/changepassword" element={<ChangePassword></ChangePassword>}></Route>


              <Route path="/ai-assistant" element={<AIAssistant></AIAssistant>}></Route>

              <Route path="/admin/agent-logs" element={<AgentLog></AgentLog>}></Route>
              <Route path="/admin/agent-logs/:conversation_id" element={<AgentLogDetail></AgentLogDetail>}></Route>

            </Routes>
          </BrowserRouter>
        </CartProvoder>
      </WishlistProvoder>
    </AuthProvider>
  )
}

export default App
