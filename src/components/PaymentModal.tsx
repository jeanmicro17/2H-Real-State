import React, { useState } from 'react';
import { CreditCard, ShieldCheck, Lock, X, Check, Loader2, Sparkles, Receipt, Download } from 'lucide-react';
import { Apartment } from '../types';
import { formatPrice, formatPriceShort } from '../utils';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  apartment: Apartment;
  bookingDetails: {
    checkIn: string;
    checkOut: string;
    guests: number;
    totalNights: number;
    subtotal: number;
    cleaningFee: number;
    serviceFee: number;
    totalPrice: number;
  };
  onPaymentSuccess: (bookingId: string) => void;
}

export default function PaymentModal({
  isOpen,
  onClose,
  apartment,
  bookingDetails,
  onPaymentSuccess
}: PaymentModalProps) {
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  if (!isOpen) return null;

  // Formatear número de tarjeta (4-4-4-4)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 16) val = val.substring(0, 16);
    let formatted = val.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formatted);
  };

  // Formatear fecha de vencimiento (MM/YY)
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 4) val = val.substring(0, 4);
    if (val.length >= 2) {
      val = val.substring(0, 2) + '/' + val.substring(2);
    }
    setCardExpiry(val);
  };

  // Formatear CVV (max 3 o 4)
  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 3) val = val.substring(0, 3);
    setCardCvv(val);
  };

  // Procesar pago simulado
  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (cardNumber.length < 19 || cardExpiry.length < 5 || cardCvv.length < 3) {
      alert('Por favor, complete todos los campos de tarjeta correctamente.');
      return;
    }

    setIsLoading(true);

    // Simular retraso de pasarela bancaria segura
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      const generatedRef = 'KALA-' + Math.floor(100000 + Math.random() * 900000);
      setBookingRef(generatedRef);
      onPaymentSuccess(generatedRef);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-white w-full max-w-4xl border border-[#E9E1D5] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 rounded-none">
        
        {/* Botón Cerrar (Deshabilitado durante procesamiento) */}
        {!isLoading && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-[#7A6E5F] hover:text-[#3A322B] z-10 transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* COLUMNA IZQUIERDA (40%): Detalles de la Reserva y Estética */}
        <div className="md:col-span-5 bg-[#FCFBF9] border-b md:border-b-0 md:border-r border-[#F0EAE1] p-6 lg:p-8 flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#9A8E7E] block mb-1">
                Pasarela de Pago de Lujo
              </span>
              <h3 className="font-sans font-semibold text-lg text-[#3A322B] tracking-tight">
                Confirmación de Estancia
              </h3>
            </div>

            {/* Ficha del apartamento */}
            <div className="space-y-3">
              <img
                src={apartment.mainImage}
                alt={apartment.name}
                referrerPolicy="no-referrer"
                className="w-full h-32 object-cover border border-[#F4EFEA]"
              />
              <div>
                <h4 className="font-sans font-medium text-xs text-[#3A322B]">{apartment.name}</h4>
                <p className="font-mono text-[9px] text-[#A38D75] mt-0.5">{apartment.zone}, Cartagena</p>
              </div>
            </div>

            {/* Detalles del ticket */}
            <div className="border-t border-[#F5EDE2] pt-4 space-y-2 font-mono text-[11px] text-[#5A5044]">
              <div className="flex justify-between">
                <span className="text-[#9A8E7E]">Entrada:</span>
                <span className="font-bold text-[#3A322B]">{bookingDetails.checkIn}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9A8E7E]">Salida:</span>
                <span className="font-bold text-[#3A322B]">{bookingDetails.checkOut}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9A8E7E]">Noches:</span>
                <span className="font-bold text-[#3A322B]">{bookingDetails.totalNights} noches</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9A8E7E]">Huéspedes:</span>
                <span className="font-bold text-[#3A322B]">{bookingDetails.guests} {bookingDetails.guests === 1 ? 'persona' : 'personas'}</span>
              </div>
            </div>

            {/* Desglose total */}
            <div className="border-t border-[#F5EDE2] pt-4">
              <div className="flex justify-between items-baseline">
                <span className="font-sans font-bold text-sm text-[#3A322B]">Total a Pagar:</span>
                <span className="font-sans font-bold text-xl text-[#A38D75]">{formatPrice(bookingDetails.totalPrice)}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-[#F5EDE2] flex items-center gap-2 text-[10px] text-[#9A8E7E] font-mono uppercase tracking-widest">
            <Lock className="w-3.5 h-3.5 text-[#A38D75]" />
            <span>Encriptación SSL 256-bit</span>
          </div>
        </div>

        {/* COLUMNA DERECHA (60%): Formulario o Éxito */}
        <div className="md:col-span-7 p-6 lg:p-8 flex flex-col justify-center bg-white relative">
          
          {!isSuccess ? (
            /* FORMULARIO DE PAGO */
            <div className="space-y-6">
              <div>
                <h4 className="font-sans font-medium text-sm text-[#3A322B] uppercase tracking-wider mb-1">
                  Detalles de Tarjeta
                </h4>
                <p className="font-mono text-[10px] text-[#9A8E7E] uppercase tracking-wider">
                  Aceptamos Visa, MasterCard y American Express
                </p>
              </div>

              {/* TARJETA VIRTUAL PREVIEW (NÓRDICA - MADERA EXQUISITA Y ORO) */}
              <div className="relative w-full h-44 bg-gradient-to-tr from-[#3A322B] via-[#4A4036] to-[#605244] border border-[#7D6B58]/30 p-6 flex flex-col justify-between shadow-lg overflow-hidden select-none">
                {/* Fibra de madera simulada */}
                <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none bg-[radial-gradient(#FFF_20%,transparent_80%)]" />
                <div className="absolute inset-0 opacity-15 pointer-events-none bg-repeat bg-[size:10px_10px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />

                <div className="flex justify-between items-start z-10">
                  <div className="flex flex-col">
                    <span className="font-sans font-semibold text-xs text-[#E6DEC2] tracking-widest leading-none">KALA LUXURY</span>
                    <span className="font-mono text-[7px] text-[#C0B4A0] tracking-widest uppercase mt-0.5">ESTANCIA GARANTIZADA</span>
                  </div>
                  <div className="w-8 h-6 bg-[#E6DEC2]/10 border border-[#E6DEC2]/30 rounded-none flex items-center justify-center">
                    <span className="text-[#E6DEC2] font-mono text-[8px] font-bold">VIP</span>
                  </div>
                </div>

                <div className="z-10 mt-2">
                  <span className="font-mono text-base md:text-lg text-[#E6DEC2] tracking-widest block h-7">
                    {cardNumber || '•••• •••• •••• ••••'}
                  </span>
                </div>

                <div className="flex justify-between items-end z-10">
                  <div className="flex flex-col">
                    <span className="font-mono text-[7px] uppercase tracking-widest text-[#C0B4A0]">Titular</span>
                    <span className="font-sans text-xs text-[#FCFAF7] tracking-wider truncate max-w-[180px] h-4">
                      {cardName.toUpperCase() || 'NOMBRE APELLIDO'}
                    </span>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span className="font-mono text-[7px] uppercase tracking-widest text-[#C0B4A0]">Expira</span>
                      <span className="font-mono text-xs text-[#FCFAF7] tracking-wider h-4">{cardExpiry || 'MM/YY'}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="font-mono text-[7px] uppercase tracking-widest text-[#C0B4A0]">CVV</span>
                      <span className="font-mono text-xs text-[#FCFAF7] tracking-wider h-4">{cardCvv || '•••'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* FORMULARIO */}
              <form onSubmit={handlePay} className="space-y-4">
                {/* Nombre */}
                <div className="flex flex-col gap-1">
                  <label className="font-mono text-[9px] uppercase tracking-widest text-[#9A8E7E]">
                    Nombre en la Tarjeta
                  </label>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    id="card-name"
                    placeholder="Ej. Elena Rostova"
                    className="w-full h-10 px-3 bg-white border border-[#E3D9CC] text-xs text-[#5A5044] focus:outline-none focus:border-[#A38D75] rounded-none uppercase"
                    disabled={isLoading}
                    required
                  />
                </div>

                {/* Número */}
                <div className="flex flex-col gap-1">
                  <label className="font-mono text-[9px] uppercase tracking-widest text-[#9A8E7E]">
                    Número de Tarjeta
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      id="card-number"
                      placeholder="0000 0000 0000 0000"
                      className="w-full h-10 pl-10 pr-3 bg-white border border-[#E3D9CC] text-xs font-mono text-[#5A5044] focus:outline-none focus:border-[#A38D75] rounded-none"
                      disabled={isLoading}
                      required
                    />
                    <CreditCard className="w-4 h-4 text-[#A38D75] absolute left-3 top-3" />
                  </div>
                </div>

                {/* Vencimiento y CVV */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="font-mono text-[9px] uppercase tracking-widest text-[#9A8E7E]">
                      Vencimiento
                    </label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={handleExpiryChange}
                      id="card-expiry"
                      placeholder="MM/YY"
                      className="w-full h-10 px-3 bg-white border border-[#E3D9CC] text-xs font-mono text-[#5A5044] focus:outline-none focus:border-[#A38D75] rounded-none"
                      disabled={isLoading}
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-mono text-[9px] uppercase tracking-widest text-[#9A8E7E]">
                      Código CVV
                    </label>
                    <input
                      type="password"
                      value={cardCvv}
                      onChange={handleCvvChange}
                      id="card-cvv"
                      placeholder="•••"
                      className="w-full h-10 px-3 bg-white border border-[#E3D9CC] text-xs font-mono text-[#5A5044] focus:outline-none focus:border-[#A38D75] rounded-none"
                      disabled={isLoading}
                      required
                    />
                  </div>
                </div>

                {/* Indicación de encriptación */}
                <div className="flex items-center gap-2 text-[10px] text-[#8D7F70] bg-[#FAF8F5] p-3 border border-[#F0EAE1]">
                  <ShieldCheck className="w-4 h-4 text-[#A38D75] shrink-0" />
                  <p className="leading-snug">
                    Su información financiera está totalmente blindada. La reserva bloqueará los días de inmediato.
                  </p>
                </div>

                {/* Botón pagar */}
                <button
                  type="submit"
                  disabled={isLoading}
                  id="btn-confirmar-pago-final"
                  className="w-full py-3 bg-[#A38D75] hover:bg-[#3A322B] text-[#FCFAF7] border border-[#A38D75] hover:border-[#3A322B] transition-colors duration-300 font-mono text-xs uppercase tracking-widest flex items-center justify-center gap-2 rounded-none cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Validando transacción...</span>
                    </>
                  ) : (
                    <>
                      <span>Autorizar Pago de ${bookingDetails.totalPrice} USD</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : (
            /* COMPROBANTE DE COMPRA EXITOSA */
            <div className="text-center py-6 space-y-6 flex flex-col items-center">
              <div className="w-16 h-16 bg-green-50 border border-green-200 text-green-600 rounded-full flex items-center justify-center animate-bounce">
                <Check className="w-8 h-8" />
              </div>
              
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#9A8E7E] block mb-1">
                  Transacción Aprobada
                </span>
                <h4 className="font-sans font-bold text-xl text-[#3A322B]">
                  ¡Reserva Confirmada Exitosamente!
                </h4>
                <p className="font-mono text-[10px] text-[#A38D75] uppercase tracking-wider mt-1">
                  Localizador: <span className="font-bold text-[#3A322B]">{bookingRef}</span>
                </p>
              </div>

              {/* Tarjeta de comprobante */}
              <div className="w-full bg-[#FCFBF9] border border-[#E9E1D5] p-6 text-left space-y-4 max-w-md relative">
                <div className="absolute top-0 inset-x-0 h-1 bg-[#A38D75]" />
                
                <h5 className="font-sans font-semibold text-xs text-[#3A322B] uppercase tracking-wider flex items-center gap-1.5">
                  <Receipt className="w-4 h-4 text-[#A38D75]" />
                  Recibo Oficial Nórdico - Cartagena
                </h5>

                <div className="space-y-2 text-[11px] font-mono text-[#5A5044]">
                  <div className="flex justify-between border-b border-[#F4EFEA] pb-1">
                    <span>Apartamento:</span>
                    <span className="font-bold text-[#3A322B] truncate max-w-[180px]">{apartment.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#F4EFEA] pb-1">
                    <span>Huésped:</span>
                    <span className="font-bold text-[#3A322B] uppercase">{cardName}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#F4EFEA] pb-1">
                    <span>Fechas:</span>
                    <span className="font-bold text-[#3A322B]">
                      {bookingDetails.checkIn} a {bookingDetails.checkOut}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-[#F4EFEA] pb-1">
                    <span>Monto Cobrado:</span>
                    <span className="font-bold text-green-600">{formatPrice(bookingDetails.totalPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Método de Pago:</span>
                    <span>Tarjeta terminado en •••• {cardNumber.substring(15)}</span>
                  </div>
                </div>

                <p className="text-[10px] text-[#9A8E7E] leading-relaxed text-center font-serif italic pt-2">
                  "Un refugio nórdico rodeado por la magia del Mar Caribe colombiano."
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
                <button
                  onClick={() => {
                    const printContent = `
                      RECIBO DE RESERVACIÓN H&2 REAL ESTATE
                      =========================================
                      Localizador: ${bookingRef}
                      Apartamento: ${apartment.name}
                      Huésped: ${cardName.toUpperCase()}
                      Periodo: ${bookingDetails.checkIn} al ${bookingDetails.checkOut}
                      Huéspedes: ${bookingDetails.guests}
                      Total Cobrado: ${formatPrice(bookingDetails.totalPrice)}
                      =========================================
                      Gracias por confiar en el lujo de H&2 Real Estate Cartagena.
                    `;
                    const blob = new Blob([printContent], { type: 'text/plain' });
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = `Recibo-${bookingRef}.txt`;
                    link.click();
                  }}
                  className="flex-1 py-2.5 bg-white hover:bg-[#F7F3EC] border border-[#E9E1D5] text-[#5A5044] font-mono text-[10px] uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Descargar Recibo
                </button>
                <button
                  onClick={onClose}
                  id="btn-cerrar-exito"
                  className="flex-1 py-2.5 bg-[#3A322B] hover:bg-[#A38D75] text-[#FCFAF7] border border-[#3A322B] hover:border-[#A38D75] font-mono text-[10px] uppercase tracking-wider transition-all"
                >
                  Regresar a la Galería
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
