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
      {/* Brand Logo - Minimalist Nordic Style */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-[#EFE8E0] border border-[#DDD5C7] rounded-none flex items-center justify-center">
          <span className="font-mono text-sm font-semibold text-[#5A5044]">K</span>
        </div>
        <div>
          <span className="font-sans font-semibold text-lg tracking-tight text-[#3A322B] block leading-none">
            KALA
          </span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-[#9A8E7E] block mt-1">
            Nordic Cartagena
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
