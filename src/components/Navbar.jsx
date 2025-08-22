

import React, { useState } from "react";
import {
  FaHome, FaCogs, FaChartPie, FaWpforms,
  FaTable, FaLayerGroup, FaEnvelope, FaThLarge,
  FaMapMarkerAlt, FaFolder, FaBars, FaTimes,
  FaComments, FaTasks, FaBell, FaUser, FaUserCircle, FaSignOutAlt
} from "react-icons/fa";


const Navbar = () => {
  // State for sidebar visibility
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // State for active menu item
  const [activeItem, setActiveItem] = useState("Dashboard");
  
  // State for settings dropdown
  const [settings, setSettings] = useState({
    emailNotifications: true,
    projectUpdates: false
  });

  // Menu data - organized clearly
  const menuSections = [
    {
      title: "MENU",
      items: [
        { label: "Dashboard", icon: <FaHome /> },
        { label: "UI Elements", icon: <FaCogs /> },
        { label: "Charts", icon: <FaChartPie /> },
        { label: "Forms", icon: <FaWpforms /> },
        { label: "Tables", icon: <FaTable /> },
        { label: "Pages", icon: <FaLayerGroup /> },
      ]
    },
    {
      title: "FEATURES",
      items: [
        { label: "Email", icon: <FaEnvelope /> },
        { label: "Layouts", icon: <FaThLarge /> },
        { label: "Maps", icon: <FaMapMarkerAlt /> },
        { label: "Menu Levels", icon: <FaFolder /> },
      ]
    }
  ];

  // Toggle settings
  const toggleSetting = (setting) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  // Render menu sections
  const renderMenuSections = () => (
    menuSections.map((section, index) => (
      <div key={index}>
        <div className="menu-section">{section.title}</div>
        {section.items.map((item, idx) => (
          <div
            key={idx}
            className={`menu-item ${activeItem === item.label ? "active" : ""}`}
            onClick={() => setActiveItem(item.label)}
          >
            <span className="icon">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
        {index < menuSections.length - 1 && <hr className="my-2" />}
      </div>
    ))
  );

  return (
    <>
      {/* Top Navigation Bar */}
      <div className="navbar-wrapper">
        <div className="top-navbar">
          <div className="d-flex align-items-center">
            <button
              className="btn d-lg-none me-2"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              {isSidebarOpen ? <FaTimes /> : <FaBars />}
            </button>
            <h4 className="mb-0">Dashboard</h4>
          </div>
          
          <div className="nav-icons">
            {/* Settings Dropdown */}
            <div className="dropdown">
              <a href="#" data-bs-toggle="dropdown">
                <FaCogs />
              </a>
              <ul className="dropdown-menu dropdown-menu-end p-3">
                <li>
                  <button className="dropdown-item">
                    <FaComments className="me-2" /> Chat with Members
                  </button>
                </li>
                <li>
                  <button className="dropdown-item">
                    <FaTasks className="me-2" /> To-Do List
                  </button>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li className="d-flex justify-content-between align-items-center">
                  <span>Email Notifications</span>
                  <div className="form-check form-switch m-0">
                    <input 
                      type="checkbox" 
                      checked={settings.emailNotifications}
                      onChange={() => toggleSetting("emailNotifications")}
                    />
                  </div>
                </li>
                <li className="d-flex justify-content-between align-items-center mt-2">
                  <span>Project Updates</span>
                  <div className="form-check form-switch m-0">
                    <input 
                      type="checkbox" 
                      checked={settings.projectUpdates}
                      onChange={() => toggleSetting("projectUpdates")}
                    />
                  </div>
                </li>
              </ul>
            </div>

            {/* Notification */}
            <div className="dropdown">
              <a href="#" data-bs-toggle="dropdown">
                <FaBell />
              </a>
              <ul className="dropdown-menu dropdown-menu-end">
                <li><span className="dropdown-item">No new notifications</span></li>
              </ul>
            </div>

            {/* Profile */}
            <div className="dropdown">
              <a href="#" data-bs-toggle="dropdown">
                <FaUser />
              </a>
              <ul className="dropdown-menu dropdown-menu-end">
                <li><a className="dropdown-item" href="#"><FaUserCircle className="me-2" />Account</a></li>
                <li><a className="dropdown-item" href="#"><FaSignOutAlt className="me-2" />Logout</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar Menu */}
      <div className={`sidebar-menu ${isSidebarOpen ? "" : "collapsed"}`}>
        {renderMenuSections()}
      </div>

      {/* Main content area */}
      <div className="main-content">
        {/* Page content will go here */}
      </div>
    </>
  );
};

export default Navbar;