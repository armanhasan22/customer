import React from 'react';

const Nav = () => {
  return (
    <div className="pt-5 space-y-3 navbar bg-base-100 shadow-sm max-w-[1600px] mx-auto flex flex-col lg:flex-row">
      <div className="flex-1">
        <a className="font-bold btn btn-ghost text-xl text-[#130B2D]">CS — Ticket System</a>
      </div>
      <div className="flex gap-4 flex-col md:flex-row list-none items-center">
        <ul className="flex flex-wrap gap-4 justify-center text-[#313131]">
          <li>Home</li>
          <li>FAQ</li>
          <li>Changelog</li>
          <li>Blog</li>
          <li>Download</li>
          <li>Contact</li>
        </ul>
        <button className="btn btn-primary bg-gradient-to-r from-[#632EE3] to-[#9F62F2] w-[145px] font-semibold text-[1rem] border-none">
          + New Ticket
        </button>
      </div>
    </div>
  );
};

export default Nav;