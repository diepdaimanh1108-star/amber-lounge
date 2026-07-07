'use client';

import Link from 'next/link';
import { FiInstagram, FiMail } from 'react-icons/fi';
import { RiTiktokLine, RiPinterestLine } from 'react-icons/ri';

const Footer = () => {
  return (
    <footer className="border-t border-primary-gold/20 bg-primary-bg py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12">
          {/* Logo */}
          <Link href="/" className="font-serif text-2xl font-light tracking-wide mb-8 md:mb-0">
            Amber Lounge
          </Link>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-gold hover:text-primary-text transition-colors"
            >
              <FiInstagram size={20} />
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-gold hover:text-primary-text transition-colors"
            >
              <RiTiktokLine size={20} />
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-gold hover:text-primary-text transition-colors"
            >
              <RiPinterestLine size={20} />
            </a>
            <a
              href="mailto:hello@amberlounge.com"
              className="text-primary-gold hover:text-primary-text transition-colors"
            >
              <FiMail size={20} />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-gold/20 pt-8">
          <p className="text-center text-primary-gray text-sm font-light">
            © 2024 Amber Lounge. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
