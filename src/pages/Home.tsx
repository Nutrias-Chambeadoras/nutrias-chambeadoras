import { useCallback, useState } from 'react';
import { BotonAvisos } from '../components/BotonAvisos';
import { BotonInstalar } from '../components/BotonInstalar';
import { Contador } from '../components/Contador';
import { ModalGif } from '../components/ModalGif';
import { NutriaTriste } from '../components/NutriaTriste';
import { rutaImagen } from '../lib/config';
import { mananaALas20 } from '../lib/fechas';
import { useAhora, useSiteConfig } from '../lib/useSiteConfig';

const fechaLarga = new Intl.DateTimeFormat('es-PY', {
  timeZone: 'America/Asuncion',
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

export function Home() {
  const { config } = useSiteConfig();
  const ahora = useAhora();
  const [gifAbierto, setGifAbierto] = useState(false);
  const cerrarGif = useCallback(() => setGifAbierto(false), []);

  const objetivo = mananaALas20(ahora);

  return (
    <>
      <div className="aurora" />

      {config.urgente.visible && (
        <div className="urgente">
          <i aria-hidden="true" /> {config.urgente.texto}
        </div>
      )}
      {config.ticker.visible && (
        <div className="ticker" aria-label="Avisos">
          <div>
            {config.ticker.texto} · {config.ticker.texto}
          </div>
        </div>
      )}

      <header className="nav">
        <div className="brand">
          <img src="/img/nutria-chambeadora.jpg" alt="" className="brand-img" />
          <span>Nutrias Chambeadoras</span>
        </div>
        <div className="nav-acciones">
          <BotonInstalar />
          <BotonAvisos />
        </div>
      </header>

      <main>
        {config.bcp.visible && (
          <aside className="bcp-banner" aria-label="Aviso">
            {config.bcp.logo && <img src={rutaImagen(config.bcp.logo)} alt="" className="bcp-banner-logo" />}
            <div className="bcp-banner-text">
              <strong>{config.bcp.titulo}</strong>
              <span>{config.bcp.texto}</span>
            </div>
            {config.bcp.link && (
              <a className="bcp-banner-btn" href={config.bcp.link} target="_blank" rel="noopener noreferrer">
                {config.bcp.boton}
              </a>
            )}
          </aside>
        )}

        <section className="hero">
          <NutriaTriste />
          <p className="eyebrow">
            <span className="live" /> Esperando noticias
          </p>
          <h1 className="hero-titulo">Cuando informa BNF</h1>
          <Contador ms={objetivo.getTime() - ahora} etiqueta="Cuenta regresiva: cuando informa BNF" />
          <p className="hero-fecha">
            Mañana, {fechaLarga.format(objetivo)} · 20:00 (hora de Paraguay)
          </p>
          <button type="button" className="hero-boton" onClick={() => setGifAbierto(true)}>
            Adelantar cobro
          </button>
        </section>
      </main>

      <footer className="foot">
        <img src="/img/nutria-chambeadora.jpg" alt="" className="foot-img" />
        <p>Nutrias Chambeadoras</p>
        <span className="foot-mini">
          {config.footer.texto} · {new Date(ahora).getFullYear()}
        </span>
        {config.bcp.visible && config.bcp.link && (
          <a className="foot-link" href={config.bcp.link} target="_blank" rel="noopener noreferrer">
            Comunicado oficial del BCP
          </a>
        )}
      </footer>

      {gifAbierto && <ModalGif onCerrar={cerrarGif} />}
    </>
  );
}
