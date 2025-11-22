import { Link, useLocation } from "react-router-dom";

import logo from "../../../assets/logo.png";
import { menuIcon, backIcon } from "../../../utils/svg";
import "./mobile.header.style.scss";

const MobileHeader = () => {
  const location = useLocation();

  const headerNav = [
    { id: 1, nav: "Home", link: "#hero-banner" },
    { id: 2, nav: "About Us", link: "#about-us" },
    { id: 3, nav: "Industrial Supplies", link: "/industrial supplies" },
    { id: 4, nav: "Construction Resources", link: "/construction resources" },
    { id: 5, nav: "Contact Us", link: "/contactUs" },
  ];

  function openNav() {
    document.getElementById("mySidenav").style.width = "75%";
  }

  function closeNav() {
    document.getElementById("mySidenav").style.width = "0";
  }

  const handleScroll = (id) => {
    if (location.pathname !== "/") {
      // Navigate to home first
      window.location.href = `/#${id}`;
    } else {
      // Already on home, just smooth scroll
      const target = document.querySelector(`#${id}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
    closeNav();
  };

  const handleSideNav = () => {
    return (
      <div className="SideNav_wrapper">
        <div id="mySidenav" className="sidenav">
          <div className="Close-icon" onClick={closeNav}>
            {backIcon()}
          </div>
          <div className="Logo-wrapper" onClick={closeNav}>
            <Link to={`/`} className="Left_wrapper">
              <img className="Image" src={logo} alt="logo.png" loading="lazy" />
            </Link>
          </div>
          <div className="Link-wrapper">
            {headerNav.map((res) => {
              // Handle anchor links (Home, About Us)
              if (res.link.startsWith("#")) {
                const sectionId = res.link.substring(1); // Remove the # symbol
                return (
                  <a
                    key={res.id}
                    href={res.link}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScroll(sectionId);
                    }}
                  >
                    {res.nav}
                  </a>
                );
              } else {
                // Handle regular route links
                return (
                  <Link 
                    key={res.id} 
                    to={res.link}
                    onClick={closeNav}
                  >
                    {res.nav}
                  </Link>
                );
              }
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <header className="Mobile-header-container">
      <div className="Header-Wrapper">
        <Link to={`/`} className="Left_wrapper">
          <img className="Image" src={logo} alt="logo.png" loading="lazy" />
        </Link>
        <div onClick={openNav}>{menuIcon()}</div>
      </div>
      {handleSideNav()}
    </header>
  );
};

export default MobileHeader;