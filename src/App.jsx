import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Leadership from "./pages/Leadership";
import Inspiration from "./pages/Inspiration";

function App() {
  return (
    <div className="min-h-screen bg-space-black text-white">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/inspiration" element={<Inspiration />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
