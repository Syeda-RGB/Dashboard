import React, { useState } from "react";
import {
  FaHome, FaCogs, FaChartPie, FaWpforms,
  FaTable, FaLayerGroup, FaEnvelope, FaThLarge,
  FaMapMarkerAlt, FaFolder
} from "react-icons/fa";


const menuItems = [
  { label: "Dashboard", icon: <FaHome />, section: "MENU" },
  { label: "UI Elements", icon: <FaCogs /> },
  { label: "Charts", icon: <FaChartPie /> },
  { label: "Forms", icon: <FaWpforms /> },
  { label: "Tables", icon: <FaTable /> },
  { label: "Pages", icon: <FaLayerGroup /> },
];

const featureItems = [
  { label: "Email", icon: <FaEnvelope />, section: "FEATURES" },
  { label: "Layouts", icon: <FaThLarge /> },
  { label: "Maps", icon: <FaMapMarkerAlt /> },
  { label: "Menu Levels", icon: <FaFolder /> },
];

const SidebarMenu = () => {
  const [activeItem, setActiveItem] = useState("Dashboard");

  const renderSection = (items) =>
    items.map((item, index) => (
      <div key={index}>
        {item.section && (
          <div className="section-title">
            {item.section}
          </div>
        )}
        <div
          className={`menu-item ${activeItem === item.label ? "active" : ""}`}
          onClick={() => setActiveItem(item.label)}
        >
          <span>
            {item.icon}
            {item.label}
          </span>
          <span className="arrow">▸</span>
        </div>
      </div>
    ));

  return (
    <div className="sidebar">
      {renderSection(menuItems)}
      {renderSection(featureItems)}
    </div>
  );
};

export default SidebarMenu;
