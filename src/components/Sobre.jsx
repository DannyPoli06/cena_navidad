import { leerRespuestaGuardada } from './Formulario';

/* Adornos navideños vectoriales ligeros inspirados en tarjetas clásicas
   (ramitas de pino, hojas de acebo, bayas rojas, lazo carmesí y estrellas doradas) */

function EstrellaLacre({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 3.5L18.1 12.1L26.5 9.5L19.9 15.6L28.5 16L19.9 17.9L24.5 25.2L17.4 19.8L16 28.5L14.6 19.8L7.5 25.2L12.1 17.9L3.5 16L12.1 15.6L5.5 9.5L13.9 12.1L16 3.5Z"
        fill="rgba(244, 212, 160, 0.85)"
      />
      <circle cx="16" cy="16" r="2.2" fill="#8f141e" />
    </svg>
  );
}

function GuirnaldaSuperior() {
  return (
    <svg
      viewBox="0 0 320 76"
      className="mx-auto -mt-1 w-full max-w-[280px] select-none"
      fill="none"
      aria-hidden="true"
    >
      {/* Ramas de pino izquierda y derecha */}
      <g stroke="#1D4432" strokeLinecap="round">
        {/* Rama izquierda */}
        <path d="M158 34 C122 28, 86 24, 34 36" strokeWidth="2.2" />
        <path d="M136 31 L122 18 M126 30 L110 41 M112 29 L96 16 M100 29 L85 41 M84 29 L69 18 M72 30 L57 42 M56 32 L44 22" strokeWidth="1.7" />
        {/* Rama derecha */}
        <path d="M162 34 C198 28, 234 24, 286 36" strokeWidth="2.2" />
        <path d="M184 31 L198 18 M194 30 L210 41 M208 29 L224 16 M220 29 L235 41 M236 29 L251 18 M248 30 L263 42 M264 32 L276 22" strokeWidth="1.7" />
      </g>

      {/* Hojas de acebo verde pino */}
      <g fill="#265941" stroke="#183A2A" strokeWidth="0.7">
        <path d="M138 33 C124 23, 114 25, 108 33 C117 38, 127 39, 138 33 Z" />
        <path d="M182 33 C196 23, 206 25, 212 33 C203 38, 193 39, 182 33 Z" />
        <path d="M144 37 C134 45, 126 51, 118 48 C122 40, 130 35, 144 37 Z" />
        <path d="M176 37 C186 45, 194 51, 202 48 C198 40, 190 35, 176 37 Z" />
      </g>

      {/* Pequeñas hojas doradas sutiles */}
      <g fill="#C8A253" opacity="0.85">
        <ellipse cx="90" cy="24" rx="4.5" ry="2" transform="rotate(-24 90 24)" />
        <ellipse cx="230" cy="24" rx="4.5" ry="2" transform="rotate(24 230 24)" />
        <circle cx="62" cy="28" r="2.2" />
        <circle cx="258" cy="28" r="2.2" />
      </g>

      {/* Bayas rojas navideñas */}
      <g fill="#9E1F28">
        <circle cx="115" cy="28" r="3.4" />
        <circle cx="109" cy="34" r="2.8" />
        <circle cx="205" cy="28" r="3.4" />
        <circle cx="211" cy="34" r="2.8" />
        <circle cx="77" cy="35" r="2.7" />
        <circle cx="243" cy="35" r="2.7" />
        <circle cx="48" cy="35" r="2.3" />
        <circle cx="272" cy="35" r="2.3" />
      </g>
      {/* Brillos en las bayas */}
      <g fill="#F8D7DA" opacity="0.7">
        <circle cx="114" cy="27" r="1" />
        <circle cx="204" cy="27" r="1" />
        <circle cx="76" cy="34" r="0.8" />
        <circle cx="242" cy="34" r="0.8" />
      </g>

      {/* Lazo rojo terciopelo en el centro */}
      <g>
        {/* Cintas colgantes */}
        <path d="M156 38 L142 64 L151 60 L158 43 Z" fill="#8B1A24" />
        <path d="M164 38 L178 64 L169 60 L162 43 Z" fill="#77131C" />
        {/* Lazos laterales */}
        <path
          d="M157 34 C143 18, 126 22, 130 34 C133 43, 147 41, 157 36 Z"
          fill="#9E1F28"
          stroke="#6F1018"
          strokeWidth="0.9"
        />
        <path
          d="M163 34 C177 18, 194 22, 190 34 C187 43, 173 41, 163 36 Z"
          fill="#8E1822"
          stroke="#6F1018"
          strokeWidth="0.9"
        />
        {/* Nudo central */}
        <rect x="155" y="29" width="10" height="10" rx="3.5" fill="#B52631" stroke="#6F1018" strokeWidth="0.9" />
      </g>
    </svg>
  );
}

function DivisorBotanico() {
  return (
    <div className="my-5 flex items-center justify-center gap-3" aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C8A253]/65 to-[#C8A253]/80" />
      <svg viewBox="0 0 92 22" className="h-5 w-24 shrink-0" fill="none">
        <path d="M8 11 C24 11, 32 11, 41 11" stroke="#1D4432" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M84 11 C68 11, 60 11, 51 11" stroke="#1D4432" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M26 11 L19 5 M28 11 L21 17 M35 11 L29 6 M35 11 L30 16" stroke="#265941" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M66 11 L73 5 M64 11 L71 17 M57 11 L63 6 M57 11 L62 16" stroke="#265941" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="17" cy="11" r="2.2" fill="#9E1F28" />
        <circle cx="75" cy="11" r="2.2" fill="#9E1F28" />
        <path
          d="M46 3 L47.6 8.5 L53 11 L47.6 13.5 L46 19 L44.4 13.5 L39 11 L44.4 8.5 Z"
          fill="#C8A253"
        />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C8A253]/65 to-[#C8A253]/80" />
    </div>
  );
}

function PinoMinimalista() {
  return (
    <svg viewBox="0 0 64 70" className="mx-auto h-14 w-14 opacity-90" fill="none" aria-hidden="true">
      {/* Estrella superior */}
      <path
        d="M32 4 L33.7 9.1 L39 9.5 L34.8 12.6 L36.2 17.6 L32 14.7 L27.8 17.6 L29.2 12.6 L25 9.5 L30.3 9.1 Z"
        fill="#C8A253"
      />
      {/* Copa del pino */}
      <path d="M32 17 L21 31 H27 L17 44 H24 L13 57 H51 L40 44 H47 L37 31 H43 L32 17 Z" fill="#1D4432" opacity="0.92" />
      {/* Esferas doradas y rojas */}
      <circle cx="29" cy="29" r="2" fill="#E5C06E" />
      <circle cx="36" cy="36" r="2.1" fill="#A6212C" />
      <circle cx="25" cy="41" r="2" fill="#A6212C" />
      <circle cx="33" cy="47" r="2.2" fill="#E5C06E" />
      <circle cx="41" cy="52" r="2" fill="#A6212C" />
      <circle cx="22" cy="52" r="2" fill="#E5C06E" />
      {/* Tronco */}
      <rect x="29.5" y="57" width="5" height="8" rx="1" fill="#6E4B3A" />
    </svg>
  );
}

export default function Sobre({
  estado, // 'cerrado' | 'abriendo' | 'abierto'
  onAbrir,
  evento,
  musicaActiva,
  onToggleMusica,
  children,
}) {
  // Vista 1: Sobre cerrado o en plena animación de apertura 3D
  if (estado !== 'abierto') {
    const abriendo = estado === 'abriendo';
    const yaRespondio = Boolean(leerRespuestaGuardada());

    return (
      <div className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-center px-5 py-10">
        {/* Encabezado sutil arriba del sobre */}
        <p
          className={`mb-7 text-center font-serif text-sm tracking-[0.32em] uppercase text-[#EAD8B6]/85 transition-opacity duration-500 ${
            abriendo ? 'opacity-0' : 'opacity-100'
          }`}
        >
          Invitación Especial
        </p>

        {/* Sobre interactivo 3D */}
        <button
          type="button"
          onClick={onAbrir}
          disabled={abriendo}
          aria-label="Abrir invitación de Cena Navideña Familiar"
          className="envelope-scene group cursor-pointer border-0 bg-transparent p-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C06E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#4d0912]"
        >
          <div className={`envelope-shell ${abriendo ? 'is-opening' : ''}`}>
            {/* Fondo interior del sobre */}
            <div className="envelope-back" />

            {/* Tarjeta interior que se asoma al abrirse la solapa */}
            <div className="envelope-letter-preview" aria-hidden="true">
              <div className="h-1 w-12 rounded-full bg-[#C8A253]/55" />
              <p className="mt-2 font-script text-2xl text-[#8B1A24] leading-none">
                {evento.titulo}
              </p>
              <p className="mt-1 font-serif text-[11px] uppercase tracking-[0.22em] text-[#1D4432]">
                {evento.mes} {evento.dia} • {evento.hora}
              </p>
              <div className="mt-2.5 flex w-4/5 flex-col gap-1.5 opacity-45">
                <span className="h-1 w-full rounded bg-[#C8B89E]" />
                <span className="mx-auto h-1 w-3/4 rounded bg-[#C8B89E]" />
              </div>
            </div>

            {/* Bolsillo delantero con pliegues */}
            <div className="envelope-pocket">
              <div className="envelope-fold-left" />
              <div className="envelope-fold-right" />
              <div className="envelope-fold-bottom" />
            </div>

            {/* Solapa superior animada con rotateX */}
            <div className="envelope-flap-wrap">
              <div className="envelope-flap-front">
                <span className="font-serif text-[10px] uppercase tracking-[0.28em] text-[#1D4432]/85">
                  Te invitamos
                </span>
                <h1 className="mt-1 text-center font-serif text-[21px] font-semibold tracking-[0.14em] uppercase text-[#5A3E36] sm:text-[23px]">
                  {evento.titulo}
                </h1>
                <span className="font-serif text-xs italic tracking-[0.18em] text-[#8B1A24]">
                  {evento.subtitulo}
                </span>
              </div>
              <div className="envelope-flap-back" />
            </div>

            {/* Líneas finas de doblez del papel */}
            <svg
              className="envelope-seam-lines"
              viewBox="0 0 360 246"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line x1="0" y1="0" x2="180" y2="145" stroke="#CEBFA6" strokeWidth="1" />
              <line x1="360" y1="0" x2="180" y2="145" stroke="#CEBFA6" strokeWidth="1" />
              <line x1="0" y1="246" x2="180" y2="116" stroke="#D5C7B0" strokeWidth="0.9" />
              <line x1="360" y1="246" x2="180" y2="116" stroke="#D5C7B0" strokeWidth="0.9" />
            </svg>

            {/* Sello de lacre rojo en el centro */}
            <div className="wax-seal group-hover:scale-105">
              <EstrellaLacre className="h-6 w-6" />
            </div>

            {/* Mensaje sutil "Toca para abrir" */}
            <div
              className={`pointer-events-none absolute right-0 bottom-3.5 left-0 z-10 text-center transition-opacity duration-300 ${
                abriendo ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <span className="animate-soft-pulse font-serif text-xs italic tracking-[0.16em] text-[#6E5B52]">
                Toca para abrir
              </span>
            </div>
          </div>
        </button>

        {/* Detalle discreto inferior */}
        <p
          className={`mt-7 text-center text-[11px] tracking-[0.2em] uppercase text-[#EAD8B6]/70 transition-opacity duration-500 ${
            abriendo ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {evento.mes} {evento.dia} • {evento.hora}
        </p>

        {/* Aviso elegante antes de abrir el sobre (Opción A) */}
        <aside
          role="note"
          aria-label="Aviso importante sobre la confirmación"
          className={`mt-6 w-full max-w-[356px] rounded-xl border border-[#E5C06E]/35 bg-[#2A050A]/65 px-4 py-3 text-center shadow-lg backdrop-blur-sm transition-opacity duration-500 ${
            abriendo ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {yaRespondio ? (
            <p className="text-[12px] leading-relaxed text-[#F3E6CE]/92">
              <span className="font-semibold text-[#E5C06E]">✓ Tu confirmación ya fue registrada.</span>{' '}
              Toca el sobre cuando quieras para volver a ver la hora y la ubicación.
            </p>
          ) : (
            <>
              <p className="flex items-center justify-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#E5C06E]">
                <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path strokeLinecap="round" d="M12 16v-4M12 8h.01" />
                </svg>
                <span>Importante</span>
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-[#F5EAD6]/90">
                La confirmación se llena{' '}
                <strong className="font-semibold text-[#FFF7E8]">una sola vez por familia</strong>{' '}
                indicando el total de asistentes. Luego podrás abrir este enlace cuando quieras para ver la hora y ubicación.
              </p>
            </>
          )}
        </aside>
      </div>
    );
  }

  // Vista 2: Carta desplegada tipo pergamino vertical con scroll suave
  return (
    <main className="relative z-10 mx-auto flex min-h-dvh w-full max-w-md flex-col px-3.5 py-6 sm:px-4 sm:py-10">
      {/* Barra superior discreta para música navideña */}
      <div className="mb-3 flex justify-end">
        <button
          type="button"
          onClick={onToggleMusica}
          aria-pressed={musicaActiva}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E5C06E]/35 bg-[#2D050B]/70 px-3.5 py-1.5 text-xs font-medium text-[#F5ECD9] backdrop-blur-sm transition hover:border-[#E5C06E]/65 hover:bg-[#3F0810]/85"
        >
          {musicaActiva ? (
            <>
              <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                <span className="audio-bar h-3 w-[2px] rounded-full bg-[#E5C06E]" style={{ animationDelay: '0ms' }} />
                <span className="audio-bar h-3 w-[2px] rounded-full bg-[#E5C06E]" style={{ animationDelay: '220ms' }} />
                <span className="audio-bar h-3 w-[2px] rounded-full bg-[#E5C06E]" style={{ animationDelay: '440ms' }} />
              </span>
              <span>Pausar música</span>
            </>
          ) : (
            <>
              <svg className="h-3.5 w-3.5 text-[#E5C06E]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z" />
              </svg>
              <span>Música navideña</span>
            </>
          )}
        </button>
      </div>

      {/* Carta tipo pergamino */}
      <article className="parchment-card animate-card-unfold relative overflow-hidden rounded-2xl p-3 sm:p-4">
        {/* Marco interior fino estilo invitación clásica */}
        <div className="relative rounded-xl border border-[#C8A253]/65 px-5 pt-4 pb-8 sm:px-7">
          {/* Segundo borde sutil */}
          <div
            className="pointer-events-none absolute inset-1.5 rounded-lg border border-[#D9C7A7]/70"
            aria-hidden="true"
          />

          <div className="relative z-10">
            {/* Guirnalda superior de pino, acebo y lazo rojo */}
            <GuirnaldaSuperior />

            {/* Cita bíblica superior */}
            {evento.versiculo && (
              <blockquote className="mx-auto mt-2 max-w-[30ch] rounded-xl border border-[#C8A253]/35 bg-[#F5ECE0]/85 px-4 py-2.5 text-center">
                <p className="font-serif text-[20px] italic leading-snug text-[#4E3934]">
                  “{evento.versiculo}”
                </p>
                {evento.cita && (
                  <footer className="mt-1 flex items-center justify-center gap-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#8B1A24]">
                    <span>{evento.cita}</span>
                    <span aria-hidden="true" className="text-[10px]">♥</span>
                  </footer>
                )}
              </blockquote>
            )}

            {/* Encabezado de la invitación */}
            <header className="mt-4 text-center">
              <h1 className="font-script text-[50px] leading-[1.06] text-[#8B1A24] sm:text-[56px]">
                {evento.tituloCarta || evento.titulo}
              </h1>

              <p className="mx-auto mt-3.5 max-w-[31ch] text-[14px] leading-relaxed text-[#43332F]">
                {evento.introAntes}{' '}
                <span className="inline-block rounded-md bg-[#8B1A24]/10 px-2 py-0.5 font-serif text-[19px] font-semibold italic text-[#8B1A24]">
                  {evento.introDestacado}
                </span>{' '}
                {evento.introDespues}
              </p>
            </header>

            <DivisorBotanico />

            {/* Bloque clásico de Fecha y Hora */}
            <section aria-label="Fecha y hora del evento" className="text-center">
              <p className="font-serif text-lg italic text-[#5C4D48]">
                {evento.diaSemana}
              </p>

              <div className="mt-2 grid grid-cols-[1fr_auto_1fr] items-center border-y border-[#C8A253]/55 py-3">
                <div className="pr-2 text-center">
                  <span className="block font-serif text-sm font-semibold uppercase tracking-[0.08em] text-[#1D4432] sm:text-base">
                    {evento.mes}
                  </span>
                </div>

                <div className="border-x border-[#C8A253]/55 px-4 text-center sm:px-6">
                  <span className="block font-serif text-4xl font-bold leading-none text-[#8B1A24] [font-variant-numeric:lining-nums]">
                    {evento.dia}
                  </span>
                </div>

                <div className="pl-2 text-center">
                  <span className="block font-serif text-sm font-semibold tracking-[0.04em] text-[#1D4432] [font-variant-numeric:lining-nums] sm:text-base">
                    {evento.hora}
                  </span>
                </div>
              </div>
            </section>

            {/* Dirección y botón Cómo llegar */}
            <section aria-label="Ubicación" className="mt-5 text-center">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7A6A63]">
                Lugar
              </p>
              <p className="mt-1 font-serif text-[26px] font-semibold leading-tight text-[#2C2220]">
                {evento.lugar}
              </p>
              {evento.direccion && (
                <p className="mx-auto mt-1 max-w-[30ch] text-sm leading-snug text-[#5C4D48]">
                  {evento.direccion}
                </p>
              )}

              {evento.googleMapsUrl && (
                <div className="mt-4">
                  <a
                    href={evento.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1D4432] bg-[#1D4432] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF6EE] shadow-sm transition hover:bg-[#153426] active:scale-[0.98]"
                  >
                    <svg className="h-4 w-4 text-[#E5C06E]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                    </svg>
                    Cómo llegar
                  </a>
                </div>
              )}
            </section>

            {/* Mensaje especial navideño y llamado "¡No falten!" */}
            {(evento.mensajeEspecial || evento.mensajeCierre) && (
              <section className="mt-6 rounded-xl border border-[#DFD1B9] bg-[#F5ECE0]/75 px-4 py-4 text-center">
                {evento.mensajeEspecial && (
                  <p className="font-serif text-[17px] leading-snug text-[#3D2E2A]">
                    {evento.mensajeEspecial}
                  </p>
                )}
                {evento.mensajeCierre && (
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#5C4A45]">
                    {evento.mensajeCierre}
                  </p>
                )}
                {evento.llamadoFinal && (
                  <div className="mt-3.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4432] px-4 py-1.5 font-serif text-base font-semibold italic tracking-wide text-[#FAF6EE] shadow-sm">
                      <span>{evento.llamadoFinal}</span>
                      <span aria-hidden="true" className="text-xs text-[#E5C06E]">♥</span>
                    </span>
                  </div>
                )}
              </section>
            )}

            <DivisorBotanico />

            {/* Formulario de confirmación (pasado como children) */}
            {children}

            {/* Cierre navideño */}
            <footer className="mt-7 pt-2 text-center">
              <PinoMinimalista />
              <p className="mt-2 font-script text-3xl text-[#8B1A24]">
                ¡Feliz Navidad!
              </p>
              <p className="mt-1 text-[11px] tracking-[0.14em] text-[#7A6A63]">
                {evento.familiaAnfitriona}
              </p>
              <div className="mt-4 flex justify-center">
                <span className="wax-seal-mini" aria-hidden="true">
                  <EstrellaLacre className="h-4 w-4" />
                </span>
              </div>
            </footer>
          </div>
        </div>
      </article>
    </main>
  );
}
