import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';

const Layout = () => {
  return (
    <div id="main-body" className="w-[calc(100dvw-var(--safe-area-inset-left)-var(--safe-area-inset-right))] app-bg h-[calc(100dvh-var(--safe-area-inset-top)-var(--safe-area-inset-bottom))] overflow-x-hidden no-scrollbar flex flex-col">
      <Header />

      {/* Mobile Menu Placeholder - In a real app this would be an Offcanvas component */}
      <div className="offcanvas offcanvas-start text-bg-dark" tabIndex="-1" id="mobileMenu" aria-labelledby="mobileMenuLabel">
        <div className="offcanvas-body">
          {/* ... mobile menu content ... */}
        </div>
      </div>

      <div id="main-content-container" className="flex-1 overflow-y-auto scroll-smooth flex flex-col h-full min-h-0">
        <main className="flex items-start app-bg h-max justify-start w-full lg:px-12 xl:px-20 xlg:px-24 py-4">
          <Sidebar />
          <div className="flex-1 w-full h-max lg:w-[54%] px-4">
            <Outlet />
          </div>
          {/* Right sidebar / Betslip would go here */}
          <aside className="hidden lg:block w-[26%] sticky top-0">
            <div className="bg-bg_color_primary border border-border_color_primary rounded-lg p-4">
              <h6 className="text-text_color_primary1 font-bold mb-3">Bet Slip</h6>
              <div id="betslipPlaceholder" className="text-center py-10 opacity-50">
                <p>Your bet slip is empty</p>
              </div>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
};

export default Layout;
