import { useState } from "react";
import "./App.css";
import { FaBars, FaChevronRight, FaSearch, FaTimes } from "react-icons/fa";

export default function Header() {
  const [menu, setMenu] = useState(false);
  const [activeItem, setActiveItem] = useState(null);
  
  const navItems = [
    "Legal",
    "Tax & Accounting",
    "Trade & Supply",
    "Risk & Fraud",
    "News & Media",
    "Books",
    "Developers",
  ];

  const handleClick = (item) => {
    setActiveItem(item);
  };

  return (
    <>
      <header className="header">
        <div className="header-left">
          <div className="header-logo">
            <img
              src="https://www.thomsonreuters.com/etc.clientlibs/uefalcon/clientlibs/clientlib-bayberry/resources/images/tr-rebranded-logo.svg"
              alt="Thomson Reuters"
              className="logo-image"
            />
          </div>
          <nav className="desktop-nav">
            {navItems.map((item, index) => (
              <a
                href="#"
                key={index}
                className={activeItem === item ? "active" : ""}
                onClick={() => handleClick(item)}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        <div className="header-right">
          <FaSearch className="seach-icon" />
          <div className="mobile-icon" onClick={() => setMenu(true)}>
            <FaBars />
          </div>
        </div>
      </header>

      {/* Mobile Side Menu */}
      <div className={`mobile-menu ${menu ? "open" : ""} `}>
        <div className="mobile-header">
          <div className="header-logo">
            <img
              src="https://www.thomsonreuters.com/etc.clientlibs/uefalcon/clientlibs/clientlib-bayberry/resources/images/tr-rebranded-logo.svg"
              alt="Thomson Reutors Logo"
              className="logo-image"
            />
          </div>
          <FaTimes className="close-icon" onClick={() => setMenu(false)} />
        </div>
        <ul className="mobile-nav">
          {navItems.map((item, index) => (
            <li key={index}>
              {item}
              <FaChevronRight />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

