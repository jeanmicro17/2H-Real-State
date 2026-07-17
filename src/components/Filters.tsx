import React from 'react';
import { Search, MapPin, DollarSign, Calendar, Users, SlidersHorizontal, RefreshCw } from 'lucide-react';
import { SearchFilters } from '../types';
import { formatPrice, formatPriceShort } from '../utils';

interface FiltersProps {
  filters: SearchFilters;
  onFilterChange: (filters: SearchFilters) => void;
  onResetFilters: () => void;
  maxPrice: number;
}

export default function Filters({ filters, onFilterChange, onResetFilters, maxPrice }: FiltersProps) {
  const handleZoneChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ ...filters, zone: e.target.value });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    onFilterChange({ ...filters, priceRange: [50, value] });
  };

  const handleDateChange = (field: 'checkIn' | 'checkOut', value: string) => {
    onFilterChange({ ...filters, [field]: value });
  };

  const handleGuestsChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ ...filters, guests: parseInt(e.target.value, 10) });
  };

  // Zonas de Cartagena
  const zones = ['all', 'Centro Histórico', 'Bocagrande', 'Castillogrande', 'Getsemaní'];

  return (
    <div className="w-full bg-[#FCFBF9] border border-[#F0EAE1] p-6 lg:p-8 rounded-none shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 border-b border-[#F4EFEA] pb-4">
        <div>
          <h2 className="font-sans font-medium text-lg text-[#3A322B] tracking-tight flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#A38D75]" />
            Buscador y Filtros Avanzados
          </h2>
          <p className="font-mono text-[10px] text-[#9A8E7E] uppercase tracking-wider mt-0.5">
            Personaliza tu estancia de lujo en Cartagena
          </p>
        </div>
        <button
          onClick={onResetFilters}
          className="flex items-center gap-1.5 self-start lg:self-auto px-3 py-1.5 border border-[#E9E1D5] hover:bg-[#F7F3EC] text-xs font-mono text-[#7A6E5F] transition-all duration-200"
        >
          <RefreshCw className="w-3 h-3 text-[#A38D75]" />
          Restablecer Filtros
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {/* Ubicación / Zona */}
        <div className="flex flex-col gap-1.5">
          <label className="font-mono text-[10px] uppercase tracking-widest text-[#9A8E7E] flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#A38D75]" />
            Ubicación / Sector
          </label>
          <div className="relative">
            <select
              value={filters.zone}
              onChange={handleZoneChange}
              id="filter-zone"
              className="w-full h-11 px-3 bg-white border border-[#E3D9CC] text-sm text-[#5A5044] focus:outline-none focus:border-[#A38D75] rounded-none appearance-none cursor-pointer"
            >
              {zones.map((zone) => (
                <option key={zone} value={zone}>
                  {zone === 'all' ? 'Todos los sectores' : zone}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-[#9A8E7E]">
              ▼
            </div>
          </div>
        </div>

        {/* Fecha Entrada */}
        <div className="flex flex-col gap-1.5">
          <label className="font-mono text-[10px] uppercase tracking-widest text-[#9A8E7E] flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-[#A38D75]" />
            Fecha Entrada
          </label>
          <input
            type="date"
            value={filters.checkIn}
            onChange={(e) => handleDateChange('checkIn', e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            id="filter-checkin"
            className="w-full h-11 px-3 bg-white border border-[#E3D9CC] text-sm text-[#5A5044] focus:outline-none focus:border-[#A38D75] rounded-none"
          />
        </div>

        {/* Fecha Salida */}
        <div className="flex flex-col gap-1.5">
          <label className="font-mono text-[10px] uppercase tracking-widest text-[#9A8E7E] flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-[#A38D75]" />
            Fecha Salida
          </label>
          <input
            type="date"
            value={filters.checkOut}
            onChange={(e) => handleDateChange('checkOut', e.target.value)}
            min={filters.checkIn || new Date().toISOString().split('T')[0]}
            id="filter-checkout"
            className="w-full h-11 px-3 bg-white border border-[#E3D9CC] text-sm text-[#5A5044] focus:outline-none focus:border-[#A38D75] rounded-none"
          />
        </div>

        {/* Huéspedes */}
        <div className="flex flex-col gap-1.5">
          <label className="font-mono text-[10px] uppercase tracking-widest text-[#9A8E7E] flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-[#A38D75]" />
            Huéspedes
          </label>
          <div className="relative">
            <select
              value={filters.guests}
              onChange={handleGuestsChange}
              id="filter-guests"
              className="w-full h-11 px-3 bg-white border border-[#E3D9CC] text-sm text-[#5A5044] focus:outline-none focus:border-[#A38D75] rounded-none appearance-none cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? 'Huésped' : 'Huéspedes'}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-[#9A8E7E]">
              ▼
            </div>
          </div>
        </div>

        {/* Rango de Precios */}
        <div className="flex flex-col gap-1.5 justify-center">
          <div className="flex justify-between items-center mb-1">
            <label className="font-mono text-[10px] uppercase tracking-widest text-[#9A8E7E] flex items-center gap-1">
              <DollarSign className="w-3.5 h-3.5 text-[#A38D75]" />
              Precio Máximo
            </label>
            <span className="font-sans text-xs font-semibold text-[#5A5044] bg-[#EFE8E0] px-2 py-0.5 rounded-none border border-[#E5DBCE]">
              {formatPriceShort(filters.priceRange[1])}
            </span>
          </div>
          <div className="relative mt-2">
            <input
              type="range"
              min="300000"
              max={maxPrice}
              step="50000"
              value={filters.priceRange[1]}
              onChange={handlePriceChange}
              id="filter-price-slider"
              className="w-full h-1.5 bg-[#E6DEC2] rounded-none appearance-none cursor-pointer accent-[#A38D75]"
            />
            <div className="flex justify-between font-mono text-[8px] text-[#B0A494] mt-1">
              <span>{formatPriceShort(300000)}</span>
              <span>{formatPriceShort(maxPrice)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
