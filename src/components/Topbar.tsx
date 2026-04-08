import React from 'react';

export function Topbar() {
  return (
    <div className="bg-red-700 text-white text-xs sm:text-sm py-2 px-4 text-center font-medium tracking-wide">
      <span className="hidden sm:inline">🚗 Free delivery on orders over GH₵ 500 &nbsp;&middot;&nbsp; Same-day dispatch &nbsp;&middot;&nbsp; </span>
      <span>Call/WhatsApp: +233 00 000 0000</span>
    </div>
  );
}
