import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import HomePage from './Components/HomePage';
import CategoryPage from './Components/CategoryPage';
import CouponDetails from './Components/CouponDetail';
import MyCoupon from "./Components/MyCoupon";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

function App() {
  return (
    
    <Router>
      
       <Navbar/>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/category/:category" element={<CategoryPage />} />
            <Route path="/coupon/:id" element={<CouponDetails />} />
            <Route path="/my-coupon" element={<MyCoupon />} />

        </Routes>
       
        <Footer/>

      </div>
    </Router>
  );
}

export default App;