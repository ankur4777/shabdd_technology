import React, { useEffect, useState } from 'react';
import { Link, useLocation } from "react-router-dom";
import './NavCenter.css';
import { BiSolidDownArrow } from "react-icons/bi";


const services = [
  { label: 'WEB DEVELOPMENT', path: '/services/web-development' },
  { label: 'WEB APPLICATION', path: '/services/web-application' },
  { label: 'DIGITAL MARKETING', path: '/services/digital-marketing' },
  { label: 'SEO', path: '/services/seo' },
  { label: 'META ADS', path: '/services/meta-ads' },
  { label: 'GRAPHIC DESIGNING', path: '/services/graphic-designing' },
  { label: 'YOUTUBE ADS', path: '/services/youtube-ads' }
];

function NavCenter({ isOpen = false, onNavigate }) {
  const { pathname } = useLocation();

  const [serviceOpen, setServiceOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setServiceOpen(false);
      setProductOpen(false);
    }
  }, [isOpen]);

  useEffect(() => {
    setServiceOpen(false);
    setProductOpen(false);
  }, [pathname]);

  const handleNavigate = (event) => {
    setServiceOpen(false);
    setProductOpen(false);

    event?.currentTarget?.blur();
    document.activeElement?.blur();
    onNavigate?.();
  };

  const closeServicesOnDesktop = () => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      setServiceOpen(false);
    }
  };

  const openServicesOnDesktop = () => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      setProductOpen(false);
      setServiceOpen(true);
    }
  };

  const closeProductOnDesktop = () => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      setProductOpen(false);
    }
  };

  const openProductOnDesktop = () => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      setServiceOpen(false);
      setProductOpen(true);
    }
  };

  return (
    <div className={`nav-center ${isOpen ? 'nav-center-open' : ''}`}>
      <Link className="nav-link" to="/" onClick={handleNavigate}><b>HOME</b></Link>
      <Link className="nav-link" to="/about" onClick={handleNavigate}><b>ABOUT US</b></Link>

      <div
        className={`nav-dropdown ${serviceOpen ? 'nav-dropdown-open' : ''}`}
        onMouseEnter={openServicesOnDesktop}
        onMouseLeave={closeServicesOnDesktop}
      >
        <button
          className="nav-link nav-dropdown-button"
          type="button"
          aria-expanded={serviceOpen}
          onClick={() => {
            setProductOpen(false);
            setServiceOpen((open) => !open);
          }}
        >
          SERVICES 
          <BiSolidDownArrow className="nav-dropdown-icon" />
        </button>
        

        <div className="dropdown-menu">
          {services.map((service) => (
            <Link className="dropdown-link" to={service.path} key={service.path} onClick={handleNavigate}>
              {service.label}
            </Link>
          ))}
        </div>
      </div>

      <div
        className={`nav-dropdown product-dropdown ${productOpen ? 'nav-dropdown-open' : ''}`}
        onMouseEnter={openProductOnDesktop}
        onMouseLeave={closeProductOnDesktop}
      >
        <button
          className="nav-link nav-dropdown-button"
          type="button"
          aria-expanded={productOpen}
          onClick={() => {
            setServiceOpen(false);
            setProductOpen((open) => !open);
          }}
        >
          PRODUCT
          <BiSolidDownArrow className="nav-dropdown-icon" />
        </button>

        <div className="dropdown-menu product-dropdown-menu">
          <Link
            className="dropdown-link product-dropdown-link"
            to="/ai-chatbot"
            onClick={handleNavigate}
          >
            AI CHATBOT
          </Link>
          <Link
            className="dropdown-link product-dropdown-link"
            to="/lms"
            onClick={handleNavigate}
          >
            LMS
          </Link>
        </div>
      </div>

      <Link className="nav-link" to="/blog" onClick={handleNavigate}><b>BLOG</b></Link>
      <Link className="nav-link" to="/gallery" onClick={handleNavigate}><b>GALLERY</b></Link>
      <Link className="nav-link" to="/contact" onClick={handleNavigate}><b>CONTACT US</b></Link>
    </div>
  );
}

export default NavCenter;
