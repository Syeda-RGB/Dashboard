import React from "react";
import Navbar from "./components/Navbar";
import "./App.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import StatsCards from "./components/StatsCards";
import Applayout from "./components/Applayout";


const App = () => {
  return (
    <div className="app-container ">
      <Navbar />
      <Applayout/>
    </div>
  );
};

export default App;
