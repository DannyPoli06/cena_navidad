
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Sobre from './components/Sobre';
import Formulario from './components/Formulario';
import { isFirebaseConfigured, obtenerConfirmaciones } from './firebase';

// ============================================================================
// Edita aquí los detalles de tu Cena Navideña Familiar
// ============================================================================
const EVENTO = {
  // Texto del sobre cerrado y vista admin
  titulo: 'Cena Navideña',
  subtitulo: 'Familiar',

  // Versículo superior de la carta
  versiculo: 'Porque donde dos o más se reúnen en mi nombre, ahí estoy yo.',
  cita: 'Mateo 18:20',

  // Encabezado y mensaje principal de la carta
  tituloCarta: '¡Están invitados!',
  introAntes: 'Para pasar un momento lindo, a una',
  introDestacado: 'cenita en familia,',
  introDespues:
    'donde podamos compartir, reír, agradecer y disfrutar juntos la magia de la Navidad.',

  // Fecha, hora y lugar (tus datos reales conservados)
  diaSemana: 'Jueves',
  mes: 'Diciembre',
  dia: '24',
  hora: '8:30 PM',
  lugar: 'Casa N7 - Casa de Adri',
  direccion:
    'Calle Principal #123 De la panaderia don vini una cuadra mas arriba en la casa esquinera',
  googleMapsUrl: 'https://maps.app.goo.gl/npv4usc1KGjUo55H8',

  // Mensaje cálido familiar y cierre
  mensajeEspecial:
    'Será una noche especial para compartir en familia y dar gracias a Dios por tenernos juntos.',
  mensajeCierre:
    'Que esta Navidad nos recuerde el amor de Dios, la importancia de nuestra familia y la alegría de estar unidos.',
  llamadoFinal: '¡No falten!',
  familiaAnfitriona: 'Con todo nuestro cariño, la familia Diaz Bedon',

  // Coloca tu canción descargada en public/audio/musica-navidad.mp3
  // Si aún no hay archivo allí, suena una suave caja musical navideña integrada.
  audioUrl: '/audio/musica-navidad.mp3',
};

// Partículas de nieve ligera con posiciones deterministas
const COPOS = [
  { left: '6%', size: 4, duration: '13s', delay: '0s', drift: '18px', gold: false },
  { left: '15%', size: 3, duration: '16s', delay: '2.5s', drift: '-14px', gold: true },
  { left: '24%', size: 5, duration: '12s', delay: '1s', drift: '22px', gold: false },
  { left: '36%', size: 3, duration: '18s', delay: '4s', drift: '-20px', gold: false },
  { left: '48%', size: 4, duration: '14s', delay: '0.8s', drift: '15px', gold: true },
  { left: '59%', size: 5, duration: '15s', delay: '3.2s', drift: '-18px', gold: false },
  { left: '70%', size: 3, duration: '17s', delay: '1.8s', drift: '24px', gold: false },
  { left: '81%', size: 4, duration: '12.5s', delay: '5s', drift: '-15px', gold: true },
  { left: '91%', size: 5, duration: '14.5s', delay: '2.1s', drift: '16px', gold: false },
  { left: '42%', size: 3, duration: '19s', delay: '6.5s', drift: '12px', gold: false },
  { left: '66%', size: 4, duration: '15.5s', delay: '7.2s', drift: '-22px', gold: true },
  { left: '12%', size: 3, duration: '17.5s', delay: '8s', drift: '20px', gold: false },
];

// Pequeño respaldo musical suave ("Noche de Paz" estilo caja de música) si no hay MP3 en public/
async function crearCajaMusicalNavidena() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  const ctx = new AudioCtx();
  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      ctx.close().catch(() => {});
      return null;
    }
  }

  if (ctx.state !== 'running') {
    ctx.close().catch(() => {});
    return null;
  }

  const notas = [
    [392.0, 0.9], [440.0, 0.3], [392.0, 0.6], [329.63, 1.5],
    [392.0, 0.9], [440.0, 0.3], [392.0, 0.6], [329.63, 1.5],
    [587.33, 1.0], [587.33, 0.5], [493.88, 1.5],
    [523.25, 1.0], [523.25, 0.5], [392.0, 1.5],
  ];

  let indice = 0;
  let timer = null;
  let activo = true;

  const tocarSiguiente = () => {
    if (!activo) return;
    const [freq, dur] = notas[indice % notas.length];
    indice += 1;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;

    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.95);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur);

    timer = window.setTimeout(tocarSiguiente, dur * 1000);
  };

  tocarSiguiente();

  return {
    stop() {
      activo = false;
      if (timer) window.clearTimeout(timer);
      if (ctx.state !== 'closed') ctx.close().catch(() => {});
    },
  };
}

function VistaAdmin() {
  const [confirmaciones, setConfirmaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const cargarDatos = useCallback(async () => {
    setCargando(true);
    setError('');
    try {
      const { items } = await obtenerConfirmaciones();
      setConfirmaciones(items);
    } catch (err) {
      setError(err?.message || 'No se pudieron cargar las confirmaciones.');
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  const resumen = useMemo(() => {
    const asisten = confirmaciones.filter((c) => c.asiste);
    const noAsisten = confirmaciones.filter((c) => !c.asiste);
    const totalPersonas = asisten.reduce((acc, c) => acc + (Number(c.cantidad) || 0), 0);
    return { asisten, noAsisten, totalPersonas };
  }, [confirmaciones]);

  const formatearFecha = (fecha) => {
    if (!fecha) return 'Sin fecha';
    return fecha.toLocaleString('es-ES', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="bg-burgundy-festive min-h-dvh px-4 py-8 text-[#2C2220]">
      <div className="relative z-10 mx-auto max-w-2xl">
        <div className="parchment-card rounded-2xl p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6C5A7] pb-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#1D4432]">
                Resumen de asistencia
              </p>
              <h1 className="font-serif text-3xl font-semibold text-[#8B1A24]">
                {EVENTO.titulo} {EVENTO.subtitulo}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={cargarDatos}
                disabled={cargando}
                className="cursor-pointer rounded-lg border border-[#1D4432] bg-[#1D4432] px-3.5 py-2 text-xs font-medium text-[#FAF6EE] transition hover:bg-[#153426] disabled:opacity-60"
              >
                {cargando ? 'Actualizando...' : 'Actualizar'}
              </button>
              <a
                href={window.location.pathname}
                className="rounded-lg border border-[#C9B79C] bg-[#F5F0E6] px-3.5 py-2 text-xs font-medium text-[#4A3B37] transition hover:border-[#8B1A24]"
              >
                Ver invitación
              </a>
            </div>
          </div>

          {!isFirebaseConfigured && (
            <div className="mt-4 rounded-xl border border-amber-700/30 bg-amber-100/70 p-4 text-xs leading-relaxed text-amber-950">
              <strong>Firebase aún no configurado:</strong> pega las credenciales de tu
              proyecto en <code className="font-semibold">src/firebase.js</code> para
              consultar la colección <code className="font-semibold">confirmaciones</code>.
            </div>
          )}

          {error && (
            <div className="mt-4 rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-[#8B1A24]">
              {error}
            </div>
          )}

          {/* Tarjetas resumen */}
          <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="rounded-xl border border-[#C8A253]/50 bg-[#1D4432] p-3.5 text-center text-[#FAF6EE]">
              <span className="block font-serif text-3xl font-bold sm:text-4xl">
                {resumen.totalPersonas}
              </span>
              <span className="mt-0.5 block text-[11px] uppercase tracking-wider text-[#E5C06E]">
                Personas en Total
              </span>
            </div>

            <div className="rounded-xl border border-[#D4C3A7] bg-[#F5F0E6] p-3.5 text-center">
              <span className="block font-serif text-3xl font-bold text-[#1D4432] sm:text-4xl">
                {resumen.asisten.length}
              </span>
              <span className="mt-0.5 block text-[11px] uppercase tracking-wider text-[#5C4D48]">
                Familias Sí asisten
              </span>
            </div>

            <div className="rounded-xl border border-[#D4C3A7] bg-[#F5F0E6] p-3.5 text-center">
              <span className="block font-serif text-3xl font-bold text-[#8B1A24] sm:text-4xl">
                {resumen.noAsisten.length}
              </span>
              <span className="mt-0.5 block text-[11px] uppercase tracking-wider text-[#5C4D48]">
                Familias No asisten
              </span>
            </div>
          </div>

          {/* Listas de respuestas */}
          {cargando ? (
            <p className="py-10 text-center text-sm text-[#6B5B55]">
              Cargando respuestas...
            </p>
          ) : confirmaciones.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#6B5B55]">
              Aún no hay respuestas registradas.
            </p>
          ) : (
            <div className="mt-6 space-y-6">
              {/* Confirmados */}
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1D4432]">
                  Familias confirmadas ({resumen.asisten.length})
                </h2>
                {resumen.asisten.length === 0 ? (
                  <p className="mt-2 text-xs text-[#7A6A63]">Ninguna todavía.</p>
                ) : (
                  <ul className="mt-2.5 divide-y divide-[#E4D8C3] rounded-xl border border-[#DFD1B9] bg-[#FFFDF9]">
                    {resumen.asisten.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 px-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#2C2220]">
                            {item.familia}
                          </p>
                          <p className="text-[11px] text-[#7A6A63]">
                            {formatearFecha(item.fecha)}
                          </p>
                        </div>
                        <span className="rounded-full bg-[#1D4432]/12 px-3 py-1 text-xs font-semibold text-[#1D4432]">
                          {item.cantidad} {item.cantidad === 1 ? 'persona' : 'personas'}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* No asisten */}
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B1A24]">
                  No podrán asistir ({resumen.noAsisten.length})
                </h2>
                {resumen.noAsisten.length === 0 ? (
                  <p className="mt-2 text-xs text-[#7A6A63]">Ninguna respuesta negativa.</p>
                ) : (
                  <ul className="mt-2.5 divide-y divide-[#E4D8C3] rounded-xl border border-[#DFD1B9] bg-[#FFFDF9]">
                    {resumen.noAsisten.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 px-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-medium text-[#4A3B37]">
                            {item.familia}
                          </p>
                          <p className="text-[11px] text-[#7A6A63]">
                            {formatearFecha(item.fecha)}
                          </p>
                        </div>
                        <span className="rounded-full bg-[#8B1A24]/10 px-3 py-1 text-xs font-medium text-[#8B1A24]">
                          No asiste
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const esAdmin = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('admin') === '1';
  }, []);

  const [estadoSobre, setEstadoSobre] = useState('cerrado'); // 'cerrado' | 'abriendo' | 'abierto'
  const [musicaActiva, setMusicaActiva] = useState(false);

  const audioRef = useRef(null);
  const cajaMusicalRef = useRef(null);
  const musicaActivaRef = useRef(false);
  const pausadaManualRef = useRef(false);

  const iniciarMusica = useCallback(async ({ desdeGesto = false } = {}) => {
    if (musicaActivaRef.current || pausadaManualRef.current) return;

    try {
      if (audioRef.current) {
        audioRef.current.volume = 0.35;
        await audioRef.current.play();
        musicaActivaRef.current = true;
        setMusicaActiva(true);
        return;
      }
    } catch (err) {
      // Si el navegador bloqueó autoplay sin gesto previo, esperamos al toque del sobre
      if (!desdeGesto && err?.name === 'NotAllowedError') {
        return;
      }
      // Si no hay MP3 en public/musica-navidad.mp3, usamos la caja musical suave
    }

    const caja = await crearCajaMusicalNavidena();
    if (caja) {
      cajaMusicalRef.current = caja;
      musicaActivaRef.current = true;
      setMusicaActiva(true);
    }
  }, []);

  const pausarMusica = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (cajaMusicalRef.current) {
      cajaMusicalRef.current.stop();
      cajaMusicalRef.current = null;
    }
    musicaActivaRef.current = false;
    setMusicaActiva(false);
  }, []);

  // Intentar iniciar la música automáticamente al abrir el enlace (si el navegador lo permite)
  useEffect(() => {
    if (esAdmin) return undefined;
    iniciarMusica({ desdeGesto: false });

    return () => {
      if (cajaMusicalRef.current) {
        cajaMusicalRef.current.stop();
        cajaMusicalRef.current = null;
      }
      musicaActivaRef.current = false;
    };
  }, [esAdmin, iniciarMusica]);

  const abrirSobre = () => {
    if (estadoSobre !== 'cerrado') return;
    // En móviles (iOS/Android), el toque en el sobre desbloquea automáticamente el audio
    iniciarMusica({ desdeGesto: true });
    setEstadoSobre('abriendo');
    window.setTimeout(() => {
      setEstadoSobre('abierto');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1050);
  };

  const toggleMusica = async () => {
    if (musicaActivaRef.current) {
      pausadaManualRef.current = true;
      pausarMusica();
      return;
    }

    pausadaManualRef.current = false;
    await iniciarMusica({ desdeGesto: true });
  };

  if (esAdmin) {
    return <VistaAdmin />;
  }

  return (
    <div className="bg-burgundy-festive min-h-dvh w-full">
      {/* Capa de nieve y destellos sutiles */}
      <div className="snow-layer" aria-hidden="true">
        {COPOS.map((copo, idx) => (
          <span
            key={idx}
            className={`snowflake ${copo.gold ? 'snowflake--gold' : ''}`}
            style={{
              left: copo.left,
              width: `${copo.size}px`,
              height: `${copo.size}px`,
              animationDuration: copo.duration,
              animationDelay: copo.delay,
              '--drift': copo.drift,
            }}
          />
        ))}
      </div>

      {/* Audio opcional en bucle (public/audio/musica-navidad.mp3) */}
      <audio ref={audioRef} src={EVENTO.audioUrl} loop preload="auto" />

      <Sobre
        estado={estadoSobre}
        onAbrir={abrirSobre}
        evento={EVENTO}
        musicaActiva={musicaActiva}
        onToggleMusica={toggleMusica}
      >
        <Formulario />
      </Sobre>
    </div>
  );
}
