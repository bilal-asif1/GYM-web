import React from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router } from 'react-router-dom';
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WorkoutSessions from "./components/WorkoutSessions";
import Contact from "./components/contact";
import Gallery from "./components/Gallery";
import BMICalculator from "./components/BMICalculator"; // <-- spelling fix
import Footer from "./components/Footer";
import Pricising from "./components/Pricising"; // <-- if this file exists

const App = () => {
  return (
    <Router>
      <Navbar />
      <Hero />
      <WorkoutSessions />   {/* spelling fix */}
      <Gallery />
      <Pricising/>           {/* import must exist or remove */}
      <Contact />
      <BMICalculator />     {/* spelling fix */}
      <Footer />
      <ToastContainer theme="dark" position="top-center" />
    </Router>
  );
};

export default App;

