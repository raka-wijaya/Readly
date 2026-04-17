import Background from "./pages/background";
import Navbar from "./pages/navbar";
import NewNavbar from "./pages/newNavbar";
import BestSellingNavbar from "./pages/bestSellingNavbar";
import DiscountsNavbar from "./pages/discountsNavbar";
import ContactUs from "./pages/contact";
import CekOut from "./pages/cekOut"
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {

  return (
    <BrowserRouter basename="/Readly">
      <div className="relative min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<Background />} />
          <Route path="/category/:categoryName" element={<Background />} />
          <Route path="/new-arrivals" element={<NewNavbar />} />
          <Route path="/best-selling" element={<BestSellingNavbar />} />
          <Route path="/deal-of-the-day" element={<DiscountsNavbar />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/checkout" element={<CekOut />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App
