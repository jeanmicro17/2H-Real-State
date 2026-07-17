import React from 'react';
import { Star, Users, BedDouble, Bath, ArrowRight, Eye } from 'lucide-react';
import { Apartment } from '../types';
import { formatPrice } from '../utils';

interface ApartmentCardProps {
  apartment: Apartment;
  onSelect: () => void;
  isSelected: boolean;
}

export default function ApartmentCard({ apartment, onSelect, isSelected }: ApartmentCardProps) {
  return (
    <div
      onClick={onSelect}
      className={`group cursor-pointer bg-white overflow-hidden border transition-all duration-500 flex flex-col h-full ${
        isSelected
          ? 'border-[#3A322B] shadow-md ring-1 ring-[#3A322B]/20'
          : 'border-[#F0EAE1] hover:border-[#A38D75] hover:shadow-sm'
      }`}
    >
      {/* Contenedor de Imagen de Alta Jerarquía */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF7F2]">
        <img
          src={apartment.mainImage}
          alt={apartment.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Gradiente sutil inferior */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60 pointer-events-none" />

        {/* Distintivo de Zona */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 text-[9px] font-mono uppercase tracking-widest text-[#3A322B] border border-[#EBE3D7]">
          {apartment.zone}
        </div>

        {/* Calificación en Estrella */}
        <div className="absolute top-4 right-4 bg-[#3A322B]/90 backdrop-blur-md px-2.5 py-1 text-[10px] font-mono text-[#E6DEC2] flex items-center gap-1">
          <Star className="w-3 h-3 fill-current text-[#E6DEC2]" />
          <span>{apartment.rating.toFixed(2)}</span>
        </div>

        {/* Precio flotante elegante */}
        <div className="absolute bottom-4 left-4 text-white">
          <span className="font-mono text-xs opacity-90 uppercase tracking-wider block leading-none">Desde</span>
          <span className="font-sans font-bold text-base tracking-tight">
            {formatPrice(apartment.pricePerNight)}
            <span className="font-mono text-[9px] font-normal opacity-85"> / noche</span>
          </span>
        </div>

        {/* Overlay hover para incentivar clic */}
        <div className="absolute inset-0 bg-[#3A322B]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="bg-white/95 text-[#3A322B] px-4 py-2 text-xs font-mono uppercase tracking-wider border border-[#E9E1D5] flex items-center gap-1.5 shadow-md">
            <Eye className="w-3.5 h-3.5" />
            Ver Detalles
          </div>
        </div>
      </div>

      {/* Contenido de Detalles */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-sans font-medium text-base text-[#3A322B] tracking-tight group-hover:text-[#A38D75] transition-colors leading-snug">
            {apartment.name}
          </h3>
          <p className="font-sans text-xs text-[#7A6E5F] line-clamp-2 mt-2 leading-relaxed">
            {apartment.description}
          </p>
        </div>

        {/* Ficha técnica y botón */}
        <div className="mt-4 pt-4 border-t border-[#F5EDE2] flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs font-mono text-[#9A8E7E]">
            <span className="flex items-center gap-1" title={`${apartment.bedrooms} Dormitorios`}>
              <BedDouble className="w-3.5 h-3.5 text-[#A38D75]" />
              <span>{apartment.bedrooms}D</span>
            </span>
            <span className="flex items-center gap-1" title={`${apartment.bathrooms} Baños`}>
              <Bath className="w-3.5 h-3.5 text-[#A38D75]" />
              <span>{apartment.bathrooms}B</span>
            </span>
            <span className="flex items-center gap-1" title={`${apartment.maxGuests} Huéspedes máx.`}>
              <Users className="w-3.5 h-3.5 text-[#A38D75]" />
              <span>{apartment.maxGuests}H</span>
            </span>
          </div>

          <div className="flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-[#A38D75] group-hover:text-[#3A322B] transition-colors font-bold">
            <span>Reservar</span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
}
