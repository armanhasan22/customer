import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faXTwitter, faLinkedin, faSquareFacebook } from '@fortawesome/free-brands-svg-icons';

const Footer = () => (
  <div className="bg-[#000000] text-white py-8 space-y-4">
    <div className="flex flex-wrap gap-6 bg-[#000000] text-white px-8 py-12">
      <div className="flex-1 min-w-[200px]">
        <h1 className="text-xl font-bold mb-2">CS — Ticket System</h1>
        <p className="text-sm text-gray-300">
          CS — Ticket System helps teams manage customer issues with clarity and speed. It streamlines support tasks, tracks progress, and improves resolution efficiency across departments.
        </p>
      </div>
      <div className="flex-1 min-w-[200px]">
        <h1 className="text-xl font-bold mb-2">Company</h1>
        <ul className="space-y-1 text-sm text-gray-300">
          <li>About Us</li>
          <li>Our Mission</li>
          <li>Contact Sales</li>
        </ul>
      </div>
      <div className="flex-1 min-w-[200px]">
        <h1 className="text-xl font-bold mb-2">Services</h1>
        <ul className="space-y-1 text-sm text-gray-300">
          <li>Products & Services</li>
          <li>Customer Stories</li>
          <li>Download Apps</li>
        </ul>
      </div>
      <div className="flex-1 min-w-[200px]">
        <h1 className="text-xl font-bold mb-2">Information</h1>
        <ul className="space-y-1 text-sm text-gray-300">
          <li>Privacy Policy</li>
          <li>Terms & Conditions</li>
          <li>Join Us</li>
        </ul>
      </div>
      <div className="flex-1 min-w-[200px]">
        <h1 className="text-xl font-bold mb-2">Social Links</h1>
        <ul className="space-y-1 text-sm text-gray-300">
          <li className="flex items-center gap-2">
            <FontAwesomeIcon icon={faXTwitter} /> @CS — Ticket System
          </li>
          <li className="flex items-center gap-2">
            <FontAwesomeIcon icon={faLinkedin} /> @CS — Ticket System
          </li>
          <li className="flex items-center gap-2">
            <FontAwesomeIcon icon={faSquareFacebook} /> @CS — Ticket System
          </li>
          <li className="flex items-center gap-2">
            <FontAwesomeIcon icon={faEnvelope} /> support@cst.com
          </li>
        </ul>
      </div>
    </div>
    <div className="flex justify-center items-center pt-10 border-t border-white py-4">
      <p className="text-xl font-bold text-white">© 2025 CS — Ticket System. All rights reserved.</p>
    </div>
  </div>
);

export default Footer;