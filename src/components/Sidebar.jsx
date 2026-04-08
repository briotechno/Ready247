import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  const menuItems = [
    { title: 'Cricket', icon: 'bi-dribbble', path: '/cricket' },
    { title: 'Football', icon: 'bi-balloon-football', path: '/football' },
    { title: 'Tennis', icon: 'bi-circle', path: '/tennis' },
    { title: 'Horse Racing', icon: 'bi-flag', path: '/horse-racing' },
    { title: 'Greyhound Racing', icon: 'bi-speedometer2', path: '/greyhound-racing' },
    { title: 'Live Casino', icon: 'bi-dice-5', path: '/live-casino' },
    { title: 'Slots', icon: 'bi-lightning-charge', path: '/slots' },
    { title: 'Aviator', icon: 'bi-airplane', path: '/aviator' },
  ];

  return (
    <aside title="Menu" id="leftDeskSideBar" className="hidden lg:flex overflow-y-auto z-10 w-[20%] sticky top-0 h-[calc(100vh-110px)]">
      <ul className="flex border rounded-lg border-border_color_primary bg-bg_color_primary overflow-x-hidden flex-col w-full">
        <li className="text-xs cursor-pointer py-2 text-nowrap whitespace-nowrap autoAnimate font-semibold w-full border-b border-border_color_primary hover:bg-bg_MenuHoverColor hover:scale-[102%]">
          <Link title="Promos & Bonus" className="flex w-full items-center h-full px-6 justify-start gap-3 text-text_color_primary1 cursor-pointer opacity-70 hover:opacity-100" to="/">
            <div className="flex items-center justify-center">
              <i className="bi bi-gift" style={{ fontSize: '20px' }}></i>
            </div>
            <div className="flex-1 w-full font-medium text-start">Promos & Bonus</div>
          </Link>
        </li>
        {menuItems.map((item, index) => (
          <li key={index} className="text-xs cursor-pointer py-2 text-nowrap whitespace-nowrap autoAnimate font-semibold w-full border-b border-border_color_primary hover:bg-bg_MenuHoverColor hover:scale-[102%]">
            <Link title={item.title} className="flex w-full items-center h-full px-6 justify-start gap-3 text-text_color_primary1 cursor-pointer opacity-70 hover:opacity-100" to={item.path}>
              <div className="flex items-center justify-center">
                <i className={`bi ${item.icon}`} style={{ fontSize: '20px' }}></i>
              </div>
              <div className="flex-1 w-full font-medium text-start">{item.title}</div>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
