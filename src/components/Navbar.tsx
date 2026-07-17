import React from 'react';
import { Home, Calendar, Star, HelpCircle, MapPin, Compass } from 'lucide-react';
import { Booking } from '../types';

interface NavbarProps {
  onShowBookings: () => void;
  bookingsCount: number;
}

export default function Navbar({ onShowBookings, bookingsCount }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#F4EFEA] px-6 lg:px-12 py-4 flex items-center justify-between">
      {/* Brand Logo - H&2 Real Estate SAS */}
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 flex items-center justify-center">
          <svg className="w-full h-full shrink-0" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0077E6" />
                <stop offset="50%" stopColor="#004BA0" />
                <stop offset="100%" stopColor="#001F4D" />
              </linearGradient>
            </defs>

            {/* Left vertical building (dark navy blue) */}
            <path d="M40 30H64V125H40V30Z" fill="#002D62" />
            
            {/* Windows for left building (2x5 grid) */}
            <rect x="44" y="36" width="6" height="10" fill="white" />
            <rect x="54" y="36" width="6" height="10" fill="white" />
            <rect x="44" y="52" width="6" height="10" fill="white" />
            <rect x="54" y="52" width="6" height="10" fill="white" />
            <rect x="44" y="68" width="6" height="10" fill="white" />
            <rect x="54" y="68" width="6" height="10" fill="white" />
            <rect x="44" y="84" width="6" height="10" fill="white" />
            <rect x="54" y="84" width="6" height="10" fill="white" />
            <rect x="44" y="100" width="6" height="10" fill="white" />
            <rect x="54" y="100" width="6" height="10" fill="white" />

            {/* Big "2" path on the right */}
            <path d="M68 50 C 68 20, 135 15, 135 55 C 135 85, 95 105, 76 122 L 135 122 V 134 H 66 V 122 C 66 122, 88 100, 102 85 C 116 70, 121 58, 120 48 C 119 36, 104 32, 92 40 L 90 42" fill="url(#blueGrad)" />

            {/* Silver/grey building nested inside the 2 */}
            <path d="M84 30H108V65H84V30Z" fill="#A9A9A9" />
            {/* Windows of silver building */}
            <rect x="88" y="36" width="6" height="9" fill="white" />
            <rect x="98" y="36" width="6" height="9" fill="white" />
            <rect x="88" y="50" width="6" height="9" fill="white" />
            <rect x="98" y="50" width="6" height="9" fill="white" />

            {/* Ampersand in the middle */}
            <text x="74" y="88" fontFamily="'Playfair Display', 'Georgia', serif" fontSize="18" fontWeight="bold" fill="#002D62" textAnchor="middle">&</text>

            {/* Curved arch line at the bottom */}
            <path d="M15,142 C 60,128, 140,128, 185,142 C 150,135, 50,135, 15,142 Z" fill="#002D62" />
          </svg>
        </div>
        <div>
          <span className="font-serif font-bold text-lg tracking-tight text-[#002D62] block leading-none">
            H&2
          </span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-[#9A8E7E] block mt-1">
            Real Estate SAS
          </span>
        </div>
      </div>

      {/* Navigation Links - Elegant Minimalist Menu */}
      <nav className="hidden md:flex items-center space-x-8 text-sm">
        <a href="#galeria" className="font-sans text-[#7A6E5F] hover:text-[#3A322B] transition-colors duration-200">
          Galería
        </a>
        <a href="#apartamentos" className="font-sans text-[#7A6E5F] hover:text-[#3A322B] transition-colors duration-200">
          Apartamentos
        </a>
        <a href="#mapa" className="font-sans text-[#7A6E5F] hover:text-[#3A322B] transition-colors duration-200">
          Ubicación
        </a>
      </nav>

      {/* Actions */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onShowBookings}
          id="btn-ver-reservas"
          className="relative flex items-center space-x-2 px-4 py-2 border border-[#E9E1D5] bg-[#FDFBF7] hover:bg-[#F7F3EC] text-xs font-mono uppercase tracking-wider text-[#5A5044] transition-all duration-300 group rounded-none"
        >
          <Calendar className="w-3.5 h-3.5 text-[#8D7F70] group-hover:scale-110 transition-transform" />
          <span>Mis Reservas</span>
          {bookingsCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#A38D75] text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-pulse">
              {bookingsCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
