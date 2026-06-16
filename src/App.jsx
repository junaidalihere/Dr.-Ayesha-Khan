import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./pages/Hero";
import Services from "./pages//Services";
import About from "./pages//About";
import Appointment from "./pages//Appointment";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Appointment />
      </main>
      <Footer />
    </div>
  );
}

export default App;
