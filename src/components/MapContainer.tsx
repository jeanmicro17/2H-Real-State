import React, { useState, useEffect } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin, useMap } from '@vis.gl/react-google-maps';
import { Apartment } from '../types';
import { MapPin, Globe, Compass, Sliders, Info, ShieldAlert, Key } from 'lucide-react';
import { formatPriceShort } from '../utils';

interface MapContainerProps {
  apartments: Apartment[];
  selectedApartment: Apartment | null;
  onSelectApartment: (apartment: Apartment) => void;
}

// Obtener clave del entorno expuesta por el define de Vite
const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';

const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY' && API_KEY.length > 10;

// Helper para recentrar el mapa real cuando cambia la selección
function MapRecenter({ center }: { center: { lat: number; lng: number } | null }) {
  const map = useMap();
  useEffect(() => {
    if (map && center) {
      map.panTo(center);
      map.setZoom(14);
    }
  }, [map, center]);
  return null;
}

export default function MapContainer({ apartments, selectedApartment, onSelectApartment }: MapContainerProps) {
  const [showKeyInstructions, setShowKeyInstructions] = useState(false);

  // Coordenadas centrales de Cartagena
  const defaultCenter = { lat: 10.4150, lng: -75.5500 };
  const activeCenter = selectedApartment ? selectedApartment.coordinates : defaultCenter;

  return (
    <div className="w-full bg-white border border-[#F0EAE1] overflow-hidden" id="mapa">
      {/* Encabezado del Mapa */}
      <div className="px-6 py-4 bg-[#FCFBF9] border-b border-[#F4EFEA] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-sans font-medium text-sm text-[#3A322B] tracking-tight flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#A38D75] animate-spin-slow" />
            Mapa Interactivo de Cartagena
          </h3>
          <p className="font-mono text-[9px] text-[#9A8E7E] uppercase tracking-widest mt-0.5">
            Explora la ubicación de tu próximo refugio de lujo por sector
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] text-[#8D7F70] flex items-center gap-1">
            <span className={`w-1.5 h-1.5 rounded-full ${hasValidKey ? 'bg-green-500' : 'bg-[#D08C60]'}`} />
            {hasValidKey ? 'Google Maps Activo' : 'Modo Simulación Nórdica'}
          </span>
          {!hasValidKey && (
            <button
              onClick={() => setShowKeyInstructions(!showKeyInstructions)}
              className="px-2 py-1 bg-[#EFE8E0] hover:bg-[#E5DBCE] text-[#5A5044] font-mono text-[9px] uppercase tracking-wider transition-colors"
            >
              Conectar API Key
            </button>
          )}
        </div>
      </div>

      {/* Instrucciones de API Key desplegables si se solicita */}
      {showKeyInstructions && (
        <div className="bg-[#FAF8F5] border-b border-[#EADFCF] p-6 text-sm text-[#5A5044]">
          <div className="flex gap-3 max-w-2xl">
            <Key className="w-6 h-6 text-[#A38D75] shrink-0" />
            <div>
              <h4 className="font-sans font-semibold text-sm text-[#3A322B] mb-2">
                ¿Cómo activar la vista satelital y mapas de Google oficiales?
              </h4>
              <p className="text-xs text-[#7A6E5F] leading-relaxed mb-4">
                Por defecto, la app incluye un mapa simulado de alta fidelidad que funciona de inmediato. 
                Para conectar Google Maps oficial con su llave del API, siga estos simples pasos:
              </p>
              <ol className="list-decimal list-inside text-xs text-[#7A6E5F] space-y-2 mb-4 bg-white p-4 border border-[#F0EAE1]">
                <li>
                  Obtenga su llave de API gratuita:{' '}
                  <a
                    href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais"
                    target="_blank"
                    rel="noopener"
                    className="text-[#A38D75] underline font-semibold"
                  >
                    Google Cloud Console
                  </a>
                </li>
                <li>Haga clic en el icono de <strong>Ajustes (⚙️ en la esquina superior derecha)</strong> de la plataforma.</li>
                <li>Seleccione la pestaña de <strong>Secrets</strong>.</li>
                <li>Escriba <code>GOOGLE_MAPS_PLATFORM_KEY</code> como el nombre de la variable.</li>
                <li>Pegue su API Key de Google Maps y presione <strong>Enter</strong> para guardar.</li>
              </ol>
              <p className="text-[11px] text-[#A38D75] font-mono">
                * La plataforma reconstruirá la aplicación automáticamente inyectando su credencial secreta en el servidor seguro.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Área del Mapa */}
      <div className="relative h-[480px] w-full bg-[#FAF7F2]">
        {hasValidKey ? (
          /* GOOGLE MAP REAL */
          <APIProvider apiKey={API_KEY} version="weekly">
            <Map
              defaultCenter={defaultCenter}
              defaultZoom={13}
              mapId="CARTAGENA_NORDIC_MAP"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
              fullscreenControl={false}
              streetViewControl={false}
              mapTypeControl={false}
            >
              {apartments.map((apt) => {
                const isSelected = selectedApartment?.id === apt.id;
                return (
                  <AdvancedMarker
                    key={apt.id}
                    position={apt.coordinates}
                    onClick={() => onSelectApartment(apt)}
                    title={apt.name}
                  >
                    <div
                      className={`relative flex items-center justify-center transition-all duration-300 ${
                        isSelected ? 'scale-125 z-10' : 'hover:scale-110'
                      }`}
                    >
                      <div className="px-2 py-1 bg-[#3A322B] text-white text-[10px] font-mono font-bold border border-white shadow-md flex items-center gap-1 rounded-none">
                        <span className="text-[#E6DEC2]">${apt.pricePerNight}</span>
                        <span className="text-[8px] opacity-75">/N</span>
                      </div>
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#3A322B] rotate-45 border-r border-b border-white" />
                    </div>
                  </AdvancedMarker>
                );
              })}
              <MapRecenter center={activeCenter} />
            </Map>
          </APIProvider>
        ) : (
          /* MOCK INTERACTIVE MAP - NORDIC & CARTAGENA CHIC ARTWORK */
          <div className="absolute inset-0 flex flex-col md:flex-row items-stretch select-none overflow-hidden h-full">
            {/* Lienzo del mapa */}
            <div className="flex-1 relative bg-[#FAF7F2] overflow-hidden border-r border-[#F0EAE1]">
              {/* Olas del Caribe y líneas del compás */}
              <div className="absolute inset-0 opacity-15 pointer-events-none">
                <svg width="100%" height="100%" className="text-[#A38D75]">
                  <pattern id="waves" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 0 20 Q 10 15, 20 20 T 40 20" fill="none" stroke="currentColor" strokeWidth="1" />
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#waves)" />
                  {/* Rosa de los vientos de fondo */}
                  <circle cx="50%" cy="50%" r="120" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3,3" />
                  <circle cx="50%" cy="50%" r="60" fill="none" stroke="currentColor" strokeWidth="0.5" />
                  <line x1="50%" y1="0" x2="50%" y2="100%" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5,5" />
                  <line x1="0" y1="50%" x2="100%" y2="50%" stroke="currentColor" strokeWidth="0.5" strokeDasharray="5,5" />
                </svg>
              </div>

              {/* Título de la carta náutica */}
              <div className="absolute bottom-6 left-6 z-10 bg-white/90 backdrop-blur-sm p-4 border border-[#E9E1D5] max-w-xs shadow-sm">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#9A8E7E] block mb-1">
                  Carta de Ubicación
                </span>
                <span className="font-sans font-medium text-xs text-[#3A322B] uppercase tracking-wider block">
                  Bahía de Cartagena de Indias
                </span>
                <span className="font-serif text-[10px] italic text-[#A38D75] block mt-1">
                  Escala Nórdica de Lujo • 10.41° N, 75.55° O
                </span>
              </div>

              {/* Dibujo Vectorial Simplificado de Cartagena (Bahía, Península Bocagrande, Centro Histórico) */}
              <svg viewBox="0 0 600 400" className="absolute inset-0 w-full h-full opacity-60">
                {/* Océano Caribe */}
                <rect x="0" y="0" width="600" height="400" fill="#FCFBF8" />
                {/* Tierra Firme / Costa de Cartagena (Penínsulas Bocagrande y Castillogrande a la izquierda, Centro arriba, Getsemaní a la derecha) */}
                <path
                  d="M -50 450 
                     L 50 450 
                     Q 120 380, 100 280 
                     Q 80 180, 160 160 
                     Q 240 140, 260 80 
                     Q 280 20, 360 10 
                     Q 420 5, 480 30 
                     Q 520 50, 500 120 
                     Q 480 160, 420 180 
                     Q 380 200, 380 250 
                     Q 380 310, 480 340 
                     Q 580 370, 650 350 
                     L 650 450 Z"
                  fill="#F5EDE2"
                  stroke="#E8DC CD"
                  strokeWidth="1.5"
                />
                
                {/* Islas o Muralla representativa */}
                <path
                  d="M 120 70 Q 150 50, 180 80 T 210 90 T 250 80"
                  fill="none"
                  stroke="#DDD2C2"
                  strokeWidth="2"
                  strokeDasharray="4,4"
                />

                {/* Etiquetas de las Zonas */}
                <text x="180" y="55" fill="#8D7F70" fontSize="9" fontFamily="monospace" letterSpacing="2" fontWeight="bold">
                  CENTRO HISTÓRICO
                </text>
                <text x="110" y="240" fill="#8D7F70" fontSize="9" fontFamily="monospace" letterSpacing="2" fontWeight="bold" transform="rotate(-75 110 240)">
                  BOCAGRANDE
                </text>
                <text x="60" y="360" fill="#8D7F70" fontSize="9" fontFamily="monospace" letterSpacing="2" fontWeight="bold">
                  CASTILLOGRANDE
                </text>
                <text x="350" y="150" fill="#8D7F70" fontSize="9" fontFamily="monospace" letterSpacing="2" fontWeight="bold">
                  GETSEMANÍ
                </text>
              </svg>

              {/* Pines Interactivos sobre el Mapa Vectorial */}
              {apartments.map((apt) => {
                const isSelected = selectedApartment?.id === apt.id;
                
                // Mapear coordenadas ficticias pero proporcionadas estéticamente para Cartagena
                // Centro Histórico: lat: 10.4229, lng: -75.5480 -> arriba-centro
                // Bocagrande: lat: 10.4022, lng: -75.5560 -> medio-izquierda
                // Castillogrande: lat: 10.3950, lng: -75.5580 -> abajo-izquierda
                // Getsemaní: lat: 10.4190, lng: -75.5440 -> centro-derecha
                let x = 300;
                let y = 200;
                if (apt.zone === 'Centro Histórico') {
                  x = 230 + (apt.coordinates.lng + 75.548) * 10000;
                  y = 60 - (apt.coordinates.lat - 10.422) * 8000;
                } else if (apt.zone === 'Bocagrande') {
                  x = 100 + (apt.coordinates.lng + 75.556) * 10000;
                  y = 210 - (apt.coordinates.lat - 10.402) * 8000;
                } else if (apt.zone === 'Castillogrande') {
                  x = 75 + (apt.coordinates.lng + 75.558) * 10000;
                  y = 310 - (apt.coordinates.lat - 10.395) * 8000;
                } else if (apt.zone === 'Getsemaní') {
                  x = 330 + (apt.coordinates.lng + 75.544) * 10000;
                  y = 120 - (apt.coordinates.lat - 10.419) * 8000;
                }

                return (
                  <button
                    key={apt.id}
                    onClick={() => onSelectApartment(apt)}
                    style={{ left: `${x}px`, top: `${y}px` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 group transition-all duration-300 z-20 ${
                      isSelected ? 'scale-110' : 'hover:scale-105'
                    }`}
                  >
                    <div className="flex flex-col items-center">
                      <div
                        className={`px-2.5 py-1.5 flex items-center gap-1 text-[11px] font-mono font-bold transition-all border shadow-md rounded-none ${
                          isSelected
                            ? 'bg-[#3A322B] text-[#FCFAF7] border-[#3A322B] scale-110'
                            : 'bg-white text-[#5A5044] border-[#E9E1D5] hover:bg-[#FDFBF7] hover:border-[#A38D75]'
                        }`}
                      >
                        <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-[#E6DEC2]' : 'text-[#A38D75]'}`} />
                        <span>{formatPriceShort(apt.pricePerNight)}</span>
                      </div>
                      <div
                        className={`w-2 h-2 rotate-45 -mt-1 border-r border-b ${
                          isSelected ? 'bg-[#3A322B] border-[#3A322B]' : 'bg-white border-[#E9E1D5]'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Sidebar rápido del mapa */}
            <div className="w-full md:w-64 bg-white p-6 flex flex-col justify-between border-t md:border-t-0 border-[#F0EAE1]">
              <div className="space-y-4">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#9A8E7E] block border-b border-[#F4EFEA] pb-2">
                  Seleccionado
                </span>
                {selectedApartment ? (
                  <div className="space-y-3">
                    <img
                      src={selectedApartment.mainImage}
                      alt={selectedApartment.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-28 object-cover border border-[#F4EFEA]"
                    />
                    <div>
                      <h4 className="font-sans font-semibold text-xs text-[#3A322B] leading-snug">
                        {selectedApartment.name}
                      </h4>
                      <p className="font-mono text-[9px] text-[#A38D75] mt-1">
                        {selectedApartment.zone}
                      </p>
                    </div>
                    <div className="flex items-center justify-between font-mono text-[11px] border-t border-[#F4EFEA] pt-2">
                      <span className="text-[#9A8E7E]">Precio:</span>
                      <span className="font-bold text-[#3A322B]">{formatPriceShort(selectedApartment.pricePerNight)} / noche</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-[#9A8E7E] font-mono text-xs">
                    Haz clic en un marcador para explorar el apartamento
                  </div>
                )}
              </div>

              <div className="bg-[#FCFBF9] border border-[#F4EFEA] p-3 text-[10px] text-[#7A6E5F] font-mono mt-4">
                <div className="flex gap-1.5 items-start">
                  <Info className="w-3.5 h-3.5 text-[#A38D75] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    Sectores cubiertos: Centro Histórico, Getsemaní, Bocagrande, Castillogrande.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
