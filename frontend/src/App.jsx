import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import AuthProvider from "./context/AuthProvider";
import ProtectedRoute from "./routes/ProtectedRoute";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FutsalDetail from "./pages/FutsalDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyBookings from "./pages/MyBookings";
import MyPayments from "./pages/MyPayments";
import BookingDetail from "./pages/BookingDetail";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentFailure from "./pages/PaymentFailure";
import VendorDashboard from "./pages/VendorDashboard";
import VendorFutsal from "./pages/VendorFutsal";
import VendorBookings from "./pages/VendorBookings";

function App() {
  return (
    <BrowserRouter>
    <AuthProvider>
    <div className="min-h-screen bg-gray-50 text-gray-900">
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/futsals" element={<Navigate to="/" replace />} />
      <Route path="/futsals/:id" element={<FutsalDetail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/bookings" element={<ProtectedRoute role="user"><MyBookings /></ProtectedRoute>} />
      <Route path="/payments" element={<ProtectedRoute role="user"><MyPayments /></ProtectedRoute>} />
      <Route path="/bookings/:id" element={<ProtectedRoute><BookingDetail /></ProtectedRoute>} />
      <Route path="/payment/success" element={<ProtectedRoute role="user"><PaymentSuccess /></ProtectedRoute>} />
      <Route path="/payment/failure" element={<PaymentFailure />} />
      <Route path="/vendor" element={<ProtectedRoute role="vendor"><VendorDashboard /></ProtectedRoute>} />
      <Route path="/vendor/futsals/:id" element={<ProtectedRoute role="vendor"><VendorFutsal /></ProtectedRoute>} />
      <Route path="/vendor/bookings" element={<ProtectedRoute role="vendor"><VendorBookings /></ProtectedRoute>} />
    </Routes>
    </div>
    </AuthProvider>
    </BrowserRouter>

  )
}

export default App;

