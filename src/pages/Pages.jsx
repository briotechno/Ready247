import React from 'react';

const PagePlaceholder = ({ title }) => (
  <div className="p-8 text-center bg-bg_color_primary border border-border_color_primary rounded-lg shadow-sm">
    <h2 className="text-text_color_primary1 font-bold text-2xl mb-4">{title}</h2>
    <p className="text-text_color_primary1 opacity-70">This page is under construction. Parity with legacy UI will be maintained.</p>
    <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {[1,2,3,4,5,6,7,8].map(i => (
        <div key={i} className="aspect-video bg-gray-800 rounded-md animate-pulse"></div>
      ))}
    </div>
  </div>
);

export const Cricket = () => <PagePlaceholder title="Cricket Markets" />;
export const Football = () => <PagePlaceholder title="Football Markets" />;
export const Tennis = () => <PagePlaceholder title="Tennis Markets" />;
export const HorseRacing = () => <PagePlaceholder title="Horse Racing" />;
export const GreyhoundRacing = () => <PagePlaceholder title="Greyhound Racing" />;
export const LiveCasino = () => <PagePlaceholder title="Live Casino" />;
export const Slots = () => <PagePlaceholder title="Slot Games" />;
export const Aviator = () => <PagePlaceholder title="Aviator" />;
