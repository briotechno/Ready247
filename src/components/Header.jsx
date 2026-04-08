import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="topbar border-bottom border-dark-subtle" id="mainHeader" style={{ display: 'flex', flexDirection: 'column', zIndex: 10000 }}>
      <div id="header_body" className="w-full pl-2 bg-bg_headerBg h-[54px] lg:h-[72px] md:px-4 flex items-center justify-between gap-1 relative">
        <div className="flex items-center justify-center gap-x-2">
          {/* Hamburger Menu (Mobile Only) */}
          <button className="btn btn-dark btn-sm d-lg-none rounded-pill" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileMenu">
            <i className="bi bi-list"></i>
          </button>
          <Link className="h-full w-auto flex items-center justify-center xs:justify-start" aria-label="REDDY247 Logo" title="REDDY247" id="REDDY247-logo" to="/">
            <img src="/assets/images/logo.png" alt="REDDY247" className="hidden sm:block max-h-[50px] w-auto" title="REDDY247" loading="lazy" />
            <img src="/assets/images/logo.png" alt="REDDY247" className="sm:hidden max-w-[120px] max-h-[40px] hideOnSearch" title="REDDY247" loading="lazy" />
          </Link>
        </div>

        <div id="currentDateTime" className="hidden font-lato lg:block">
          <div className="d-none d-lg-flex align-items-center ms-2 top-meta">
            <div className="me-3 small text-muted">
              <div style={{ fontSize: '12px', fontWeight: 400 }} className="fw-semibold text-light">Jan 14, 2026, Asia/Karachi</div>
              <div className="text-secondary" id="clockText">14:38:13</div>
            </div>
          </div>
        </div>

        <div id="searchBox" className="text-text_color_primary2 relative hidden max-w-96 font-lato lg:block flex-grow">
          <div className="relative w-full max-w-[450px]">
            <label htmlFor="searchEventsDesktop" className="sr-only">Search Events(At least 3 letters)...</label>
            <input type="text" className="border-1 peer w-full appearance-none text-xs pl-9 py-2 border rounded-full md:text-[14px] bg-bg_color_primary text-text_color_primary1 border-border_color_primary" placeholder="Search Events(At least 3 letters)..." id="searchEventsDesktop" />
            <svg fill="var(--icon-color-primary)" className="absolute top-1/2 left-3 -translate-y-1/2" width="16" height="16" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M21.71,20.29,18,16.61A9,9,0,1,0,16.61,18l3.68,3.68a1,1,0,0,0,1.42,0A1,1,0,0,0,21.71,20.29ZM11,18a7,7,0,1,1,7-7A7,7,0,0,1,11,18Z"></path>
            </svg>
          </div>
        </div>

        <div className="flex items-center justify-center gap-x-1.5 pr-0.5" id="loginContainer">
          <Link title="Search - REDDY247" className="xs1:block" to="/?openSearch=true">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text_color_primary2 cursor-pointer hover:opacity-80 active:scale-150 transition-all duration-300 lg:hidden">
              <path d="m21 21-4.34-4.34"></path>
              <circle cx="11" cy="11" r="8"></circle>
            </svg>
          </Link>

          {/* Desktop Auth Buttons */}
          <div className="w-max hidden items-center justify-center gap-1 rounded-full lg:flex">
            <button className="relative overflow-hidden flex rounded-full gap-1 border border-quaternary hover:opacity-100 w-max font-extrabold items-center justify-center pr-4 pl-3 py-2 bg-bg_color_LoginBtnBgColor text-text_color_primary2 md:text-text_color_primary2" type="button" data-bs-toggle="modal" data-bs-target="#loginModal">
              <span className="hidden md:block">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" strokeWidth="1.5" stroke="var(--icon-color-secondary)" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                  <path d="M15 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2"></path>
                  <path d="M21 12h-13l3 -3"></path>
                  <path d="M11 15l-3 -3"></path>
                </svg>
              </span>
              <span className="text-xxs md:text-xs">Log In</span>
            </button>

            <button className="relative flex rounded-full border border-secondary gap-1 pr-4 pl-3 py-2" type="button" data-bs-toggle="modal" data-bs-target="#signupModal">
              <span className="hidden md:block" style={{ color: '#fff' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor">
                  <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                  <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"></path>
                  <path d="M16 19h6"></path>
                  <path d="M19 16v6"></path>
                  <path d="M6 21v-2a4 4 0 0 1 4 -4h4"></path>
                </svg>
              </span>
              <span className="text-xxs md:text-xs" style={{ color: '#fff' }}>Sign Up</span>
            </button>
            <div className="dropdown">
              <button className="btn btn-dark btn-sm rounded-pill" data-bs-toggle="modal" data-bs-target="#languageModal">EN</button>
            </div>
          </div>

          {/* Mobile Auth Buttons */}
          <div className="d-flex d-lg-none align-items-center gap-1 ms-auto">
            <button className="flex bg-bg_color_LoginBtnBgColor rounded-md px-2.5 py-1.5" type="button" data-bs-toggle="modal" data-bs-target="#loginModal">
              <span className="text-text_color_loginButtonTextColor xs:text-xs md:text-sm font-[800]">Log In</span>
            </button>
            <button className="flex bg-bg_color_SignUpBtnBgColor rounded-md px-2.5 py-1.5" type="button" data-bs-toggle="modal" data-bs-target="#signupModal">
              <span className="xs:text-xs md:text-sm font-[800]">Sign Up</span>
            </button>
          </div>
        </div>
      </div>
      
      <div className="flex w-full overflow-x-auto no-scrollbar bg-bg_headerDeskNavMenu py-[5px] px-3 gap-x-3 border-b-[0.5px] border-border_color_primary1 shadow-sm items-start xl:items-center xl:justify-center">
        <Link title="Home" className="cursor-pointer uppercase min-h-[28px] min-w-max text-nowrap font-semibold whitespace-nowrap flex items-center justify-center gap-x-1 text-text_brand_primary" to="/">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" fill="currentColor" height="16" width="16">
            <path d="M400 0L176 0c-26.5 0-48.1 21.8-47.1 48.2c.2 5.3 .4 10.6 .7 15.8L24 64C10.7 64 0 74.7 0 88c0 92.6 33.5 157 78.5 200.7c44.3 43.1 98.3 64.8 138.1 75.8c23.4 6.5 39.4 26 39.4 45.6c0 20.9-17 37.9-37.9 37.9L192 448c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-26.1 0C337 448 320 431 320 410.1c0-19.6 15.9-39.2 39.4-45.6c39.9-11 93.9-32.7 138.2-75.8C542.5 245 576 180.6 576 88c0-13.3-10.7-24-24-24L446.4 64c.3-5.2 .5-10.4 .7-15.8C448.1 21.8 426.5 0 400 0zM48.9 112l84.4 0c9.1 90.1 29.2 150.3 51.9 190.6c-24.9-11-50.8-26.5-73.2-48.3c-32-31.1-58-76-63-142.3zM464.1 254.3c-22.4 21.8-48.3 37.3-73.2 48.3c22.7-40.3 42.8-100.5 51.9-190.6l84.4 0c-5.1 66.3-31.1 111.2-63 142.3z"></path>
          </svg>
          <span className="font font-lato text-[12px]">Home</span>
        </Link>
        {/* Add other links here in a similar fashion */}
      </div>
    </header>
  );
};

export default Header;
