import { useEffect, useRef } from 'react';
import { NutriaTriste } from './NutriaTriste';

interface Props {
  onCerrar: () => void;
}

/** Modal con el GIF de la nutria bailando (archivo local). */
export function ModalGif({ onCerrar }: Props) {
  const botonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const anterior = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    botonRef.current?.focus();
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCerrar();
    };
    document.addEventListener('keydown', alTeclear);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', alTeclear);
      anterior?.focus?.();
    };
  }, [onCerrar]);

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gifTitulo"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCerrar();
      }}
    >
      <div className="modal-card modal-gif">
        <button type="button" className="modal-close" aria-label="Cerrar" onClick={onCerrar}>
          &times;
        </button>
        <h2 id="gifTitulo" className="modal-title">
          Cobro adelantado
        </h2>
        <div className="gif-marco">
          <img src="/img/nutria-baila.gif" alt="Nutria bailando" />
        </div>
        <p className="gif-creiste">¿Te la creíste? Nutria triste 😢</p>
        <NutriaTriste />
        <p className="gif-mtess">Esperá la confirmación oficial del MTESS</p>
        <button ref={botonRef} type="button" className="modal-btn" onClick={onCerrar}>
          Cerrar
        </button>
      </div>
    </div>
  );
}
