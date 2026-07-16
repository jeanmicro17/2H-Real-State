import React, { useState } from 'react';
import { Star, MessageSquare, Plus, PenTool, CheckCircle } from 'lucide-react';
import { Review } from '../types';

interface ReviewsSectionProps {
  reviews: Review[];
  onAddReview: (newReview: { userName: string; rating: number; comment: string }) => void;
}

export default function ReviewsSection({ reviews, onAddReview }: ReviewsSectionProps) {
  const [userName, setUserName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !comment.trim()) {
      alert('Por favor complete su nombre y su reseña.');
      return;
    }

    onAddReview({
      userName: userName.trim(),
      rating,
      comment: comment.trim()
    });

    setUserName('');
    setRating(5);
    setComment('');
    setIsSubmitted(true);

    setTimeout(() => {
      setIsSubmitted(false);
    }, 4000);
  };

  return (
    <div className="space-y-8" id="reseñas">
      {/* Título de reseñas */}
      <div className="border-b border-[#F5EDE2] pb-4">
        <h4 className="font-sans font-medium text-sm text-[#3A322B] uppercase tracking-wider flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-[#A38D75]" />
          Reseñas y Experiencias de Huéspedes ({reviews.length})
        </h4>
        <p className="font-mono text-[9px] text-[#9A8E7E] uppercase tracking-widest mt-1">
          Opiniones reales de estancias de lujo en Cartagena
        </p>
      </div>

      {/* Listado de Reseñas */}
      <div className="space-y-6">
        {reviews.length === 0 ? (
          <p className="text-xs font-mono text-[#9A8E7E] italic py-4">
            No hay reseñas para este apartamento aún. ¡Sé el primero en compartir tu experiencia!
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-[#FCFBF9] border border-[#F0EAE1] p-5 flex flex-col justify-between space-y-3"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h5 className="font-sans font-semibold text-xs text-[#3A322B]">{rev.userName}</h5>
                    <span className="font-mono text-[8px] text-[#9A8E7E] uppercase tracking-widest block mt-0.5">
                      {rev.date}
                    </span>
                  </div>
                  
                  {/* Estrellas */}
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.round(rev.rating)
                            ? 'fill-[#A38D75] text-[#A38D75]'
                            : 'text-[#E3D9CC]'
                        }`}
                      />
                    ))}
                    <span className="font-mono text-[10px] text-[#5A5044] ml-1 font-semibold">
                      {rev.rating.toFixed(1)}
                    </span>
                  </div>
                </div>

                <p className="font-sans text-xs text-[#5A5044] leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Formulario de Nueva Reseña */}
      <div className="bg-[#FCFBF9] border border-[#E9E1D5] p-6 mt-10">
        <h5 className="font-sans font-semibold text-xs text-[#3A322B] uppercase tracking-wider flex items-center gap-2 mb-4 border-b border-[#F5EDE2] pb-3">
          <PenTool className="w-3.5 h-3.5 text-[#A38D75]" />
          Dejar una Reseña sobre tu Estancia
        </h5>

        {isSubmitted ? (
          <div className="p-4 bg-green-50 border border-green-100 text-green-700 text-xs flex items-center gap-2 rounded-none">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span>¡Gracias por su comentario! Su reseña ha sido publicada inmediatamente y recalculó el promedio del apartamento.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmitReview} className="space-y-4">
            {/* Nombre y Estrellas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="font-mono text-[9px] uppercase tracking-widest text-[#9A8E7E]">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Ej. Sofia Larsson"
                  id="review-username"
                  className="w-full h-10 px-3 bg-white border border-[#E3D9CC] text-xs text-[#5A5044] focus:outline-none focus:border-[#A38D75] rounded-none"
                  required
                />
              </div>

              {/* Selector de Estrellas */}
              <div className="flex flex-col gap-1 justify-center">
                <label className="font-mono text-[9px] uppercase tracking-widest text-[#9A8E7E] mb-1">
                  Tu Calificación
                </label>
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: 5 }).map((_, i) => {
                    const starVal = i + 1;
                    const isActive = hoverRating !== null ? starVal <= hoverRating : starVal <= rating;
                    return (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setRating(starVal)}
                        onMouseEnter={() => setHoverRating(starVal)}
                        onMouseLeave={() => setHoverRating(null)}
                        className="p-0.5 focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-6 h-6 transition-all cursor-pointer ${
                            isActive ? 'fill-[#A38D75] text-[#A38D75]' : 'text-[#E3D9CC]'
                          }`}
                        />
                      </button>
                    );
                  })}
                  <span className="font-mono text-xs text-[#5A5044] ml-2 font-bold uppercase tracking-wider">
                    {rating} de 5 Estrellas
                  </span>
                </div>
              </div>
            </div>

            {/* Comentario */}
            <div className="flex flex-col gap-1">
              <label className="font-mono text-[9px] uppercase tracking-widest text-[#9A8E7E]">
                Tu Comentario / Reseña
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Escribe detalles sobre la comodidad de las camas, los acabados en madera, la luz natural o tu paseo por la amurallada..."
                rows={4}
                id="review-comment"
                className="w-full p-3 bg-white border border-[#E3D9CC] text-xs text-[#5A5044] focus:outline-none focus:border-[#A38D75] rounded-none resize-none leading-relaxed"
                required
              />
            </div>

            <button
              type="submit"
              id="btn-publicar-reseña"
              className="px-5 py-2.5 bg-[#3A322B] hover:bg-[#A38D75] text-[#FCFAF7] border border-[#3A322B] hover:border-[#A38D75] transition-colors duration-300 font-mono text-[10px] uppercase tracking-widest rounded-none cursor-pointer"
            >
              Publicar Comentario Seguro
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
