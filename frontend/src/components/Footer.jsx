import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, Star } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-slate border-t border-yellow-500/10 text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Logo & About */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <span className="w-9 h-9 rounded-full bg-yellow-400 flex items-center justify-center font-bold text-black text-lg">
                🥚
              </span>
              <span className="font-extrabold text-xl tracking-wider text-white font-display">
                CHEF <span className="text-yellow-400">EGG</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Indulge in Bilimora’s finest premium egg restaurant. Experience traditional culinary methods fused with modern luxury presentation.
            </p>
            <div className="flex items-center space-x-2 pt-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400" />
                ))}
              </div>
              <span className="text-xs font-bold text-white">4.9 (236+ Reviews)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold font-display text-sm tracking-widest uppercase mb-5">
              Explore
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-yellow-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-yellow-400 transition-colors">Our Menu</Link>
              </li>
              <li>
                <Link to="/book-table" className="hover:text-yellow-400 transition-colors">Book a Table</Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-yellow-400 transition-colors">Customer Portal</Link>
              </li>
            </ul>
          </div>

          {/* Operating Hours */}
          <div>
            <h3 className="text-white font-semibold font-display text-sm tracking-widest uppercase mb-5">
              Opening Hours
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-yellow-400 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Daily Operations</p>
                  <p className="text-xs text-gray-500">11:00 AM – 11:30 PM</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-yellow-400 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Late Night Kitchen</p>
                  <p className="text-xs text-gray-500">Friday & Saturday till 12:30 AM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white font-semibold font-display text-sm tracking-widest uppercase mb-5">
              Get in Touch
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                <a
                  href="https://www.google.com/maps/place/CHEF+EGG/@20.767328,72.9689815,17z/data=!4m6!3m5!1s0x3be0ef0026b4764f:0x562256b92cfbe64!8m2!3d20.767328!4d72.9689815!16s%2Fg%2F11ybdyw40s"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed hover:text-yellow-400 transition-colors"
                >
                  Sv Patel Marg, Shanti Nagar Township, Bilimora, Gujarat - 396321
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-yellow-400 shrink-0" />
                <span>+91 99988 77766</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-yellow-400 shrink-0" />
                <span>orders@chefegg.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 mt-12 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} CHEF EGG. All rights reserved. Made in Bilimora, Gujarat.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="hover:text-yellow-400 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-yellow-400 cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-yellow-400 cursor-pointer transition-colors">Sitemap</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
