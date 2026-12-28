import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LandingPage from "./pages/LandingPage";
import CreateQRPage from "./pages/CreateQRPage";
import ScanQRPage from "./pages/ScanQRPage";
import PrivacyPolicy from './pages/PrivacyPolicy';
import NotFound from './pages/NotFound';
import RatingPage from "./pages/RatingPage";
import { Analytics } from '@vercel/analytics/react';


function App() {
  return (
    <Router>
       <Analytics />
      <div className="app d-flex flex-column min-vh-100">
        <Navbar />

        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/create" element={<CreateQRPage />} />
            <Route path="/scan" element={<ScanQRPage />} />
            <Route path="/rate" element={<RatingPage/>} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;