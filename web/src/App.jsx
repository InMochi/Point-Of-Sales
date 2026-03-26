import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashbord";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Employee from "./pages/Employee";
import Product from "./pages/Product";
import Customer from "./pages/Customer"
import ProductLine from "./pages/ProductLine";
import Order from "./pages/Order";
import OrderDetail from "./pages/OrderDetail";
import Payment from "./pages/Payment";
import LandingPage from "./pages/LandingPage";

export default function App() {
  return(
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />}/>
        <Route path="/dashboard" element={<Dashboard />}/>
        <Route path="/dashboard" element={<Dashboard />}/>
        <Route path="/login" element={<Login />}/>
        <Route path="/register" element={<Register />}/>
        <Route path="/employee" element={<Employee />}/>
        <Route path="/product" element={<Product />}/>
        <Route path="/customer" element={<Customer />}/>
        <Route path="/productl" element={<ProductLine />}/>
        <Route path="/order" element={<Order />}/>
        <Route path="/detail" element={<OrderDetail />}/>
        <Route path="/payment" element={<Payment />}/>
      </Routes>
    </Router>
  );
}