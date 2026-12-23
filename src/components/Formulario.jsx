import { useEffect, useState } from 'react';
import { guardarConfirmacion } from '../firebase';

// false = MODO PRUEBAS (al recargar la página puedes volver a llenar el formulario)
// true  = MODO PRODUCCIÓN (limita a 1 respuesta por dispositivo con localStorage)
const BLOQUEAR_UNA_VEZ_POR_DISPOSITIVO = true;

const STORAGE_KEY = 'cena_navidad_rsvp_v2';
const LEGACY_STORAGE_KEYS = ['cena_navidad_rsvp_v1'];

export function leerRespuestaGuardada() {
  if (!BLOQUEAR_UNA_VEZ_POR_DISPOSITIVO) return null;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('reset') === '1') return null;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.asiste === 'boolean') return parsed;
    return null;
  } catch {
    return null;
  }
}

function guardarEnLocalStorage(registro) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(registro));
  } catch {
    // Ignorar si localStorage no está disponible (modo privado estricto)
  }
}

export default function Formulario({ onConfirmado }) {
  const [respuestaPrevia, setRespuestaPrevia] = useState(null);
  const [eleccion, setEleccion] = useState(null); // null | 'si' | 'no'
  const [familia, setFamilia] = useState('');
  const [cantidad, setCantidad] = useState(1);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');
  const [enviadoAhora, setEnviadoAhora] = useState(null); // { asiste, familia, cantidad, preview }

  useEffect(() => {
    try {
      LEGACY_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
    } catch {
      // Ignorar si localStorage no está disponible
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get('reset') === '1') {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignorar si localStorage no está disponible
      }
      params.delete('reset');
      const nuevaUrl =
        window.location.pathname +
        (params.toString() ? `?${params.toString()}` : '') +
        window.location.hash;
      window.history.replaceState({}, '', nuevaUrl);
      return;
    }

    if (!BLOQUEAR_UNA_VEZ_POR_DISPOSITIVO) {
      return;
    }

    const previa = leerRespuestaGuardada();
    if (previa) {
      setRespuestaPrevia(previa);
    }
  }, []);

  const decrementar = () => setCantidad((prev) => Math.max(1, prev - 1));
  const incrementar = () => setCantidad((prev) => Math.min(25, prev + 1));

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setError('');

    const asiste = eleccion === 'si';
    const nombreLimpio = familia.trim();

    if (asiste && !nombreLimpio) {
      setError('Por favor escribe el nombre de tu familia.');
      return;
    }

    setEnviando(true);
    try {
      const cantidadFinal = asiste ? Math.max(1, cantidad) : 0;
      const familiaFinal = nombreLimpio || 'Sin especificar';

      const res = await guardarConfirmacion({
        familia: familiaFinal,
        asiste,
        cantidad: cantidadFinal,
      });

      const registro = {
        familia: familiaFinal,
        asiste,
        cantidad: cantidadFinal,
        guardadoEn: new Date().toISOString(),
        preview: Boolean(res?.preview),
      };

      if (BLOQUEAR_UNA_VEZ_POR_DISPOSITIVO) {
        guardarEnLocalStorage(registro);
      }
      setEnviadoAhora(registro);
      if (onConfirmado) onConfirmado(registro);
    } catch (err) {
      setError(
        err?.message ||
          'No pudimos registrar tu respuesta en este momento. Intenta nuevamente.'
      );
    } finally {
      setEnviando(false);
    }
  };

  // Estado 1: Acaba de enviar su respuesta en esta sesión
  if (enviadoAhora) {
    return (
      <section className="animate-fade-up text-center py-4 px-2">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#1D4432]/10 text-[#1D4432]">
          {enviadoAhora.asiste ? (
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="h-6 w-6 text-[#8B1A24]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 21s-7-4.35-9.33-8.28C.92 9.75 2.4 6 6.1 6c2.02 0 3.37 1.07 3.9 2.02C10.53 7.07 11.88 6 13.9 6c3.7 0 5.18 3.75 3.43 6.72C19 16.65 12 21 12 21z"
              />
            </svg>
          )}
        </div>

        {enviadoAhora.asiste ? (
          <>
            <h3 className="font-script text-4xl text-[#8B1A24] leading-tight">
              ¡Qué alegría!
            </h3>
            <p className="mt-2 font-serif text-xl text-[#2C2220] leading-snug">
              Los esperamos con mucho cariño
            </p>
            <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-[#C8A253]/50 bg-[#F5F0E6] px-4 py-1.5 text-xs font-medium text-[#5C4D48]">
              <span>{enviadoAhora.familia}</span>
              <span className="text-[#C8A253]">•</span>
              <span>
                {enviadoAhora.cantidad}{' '}
                {enviadoAhora.cantidad === 1 ? 'persona' : 'personas'}
              </span>
            </div>
          </>
        ) : (
          <>
            <h3 className="font-script text-4xl text-[#8B1A24] leading-tight">
              ¡Gracias por avisarnos!
            </h3>
            <p className="mt-2 font-serif text-lg text-[#4A3B37] leading-relaxed">
              Agradecemos mucho el tiempo que te tomaste para responder.
              Te extrañaremos en la mesa y te deseamos una muy{' '}
              <span className="font-semibold text-[#1D4432]">Feliz Navidad</span>.
            </p>
          </>
        )}

        {enviadoAhora.preview && (
          <p className="mt-4 rounded-lg bg-amber-900/10 px-3 py-2 text-[11px] text-[#6B4A1B]">
            Modo vista previa local: agrega tus credenciales en{' '}
            <code className="font-semibold">src/firebase.js</code> para guardar en Firestore.
          </p>
        )}
      </section>
    );
  }

  // Estado 2: El usuario ya había respondido anteriormente (localStorage)
  if (respuestaPrevia) {
    return (
      <section className="animate-fade-up rounded-xl border border-[#C8A253]/45 bg-[#F4EDE0]/85 px-4 py-5 text-center">
        <div className="mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#1D4432] text-[#FAF6EE]">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-serif text-2xl font-semibold text-[#8B1A24]">
          ¡Ya registramos tu respuesta!
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[#5C4D48]">
          {respuestaPrevia.asiste ? (
            <>
              Confirmaste asistencia para{' '}
              <strong className="font-semibold text-[#2C2220]">
                {respuestaPrevia.familia}
              </strong>{' '}
              ({respuestaPrevia.cantidad}{' '}
              {respuestaPrevia.cantidad === 1 ? 'persona' : 'personas'}). ¡Los esperamos!
            </>
          ) : (
            <>
              Registramos que no podrás acompañarnos
              {respuestaPrevia.familia && respuestaPrevia.familia !== 'Sin especificar'
                ? ` (${respuestaPrevia.familia})`
                : ''}
              . ¡Te deseamos una Feliz Navidad!
            </>
          )}
        </p>
        <p className="mt-2.5 text-[11px] text-[#7A6A63]">
          Puedes consultar arriba la fecha, hora y ubicación cuando lo necesites.
        </p>
      </section>
    );
  }

  // Estado 3: Pregunta inicial y formulario condicional
  return (
    <section aria-labelledby="rsvp-titulo" className="pt-1">
      <p className="text-center text-[11px] font-medium uppercase tracking-[0.22em] text-[#1D4432]">
        Confirmación de asistencia
      </p>
      <h2
        id="rsvp-titulo"
        className="mt-1.5 text-center font-serif text-[26px] font-semibold leading-tight text-[#8B1A24]"
      >
        ¿Nos acompañarán en esta cena?
      </h2>
      <p className="mx-auto mt-2 max-w-[32ch] text-center text-[11.5px] leading-relaxed text-[#6B5B55]">
        Por favor llena <strong className="font-semibold text-[#4A3B37]">una sola confirmación por familia</strong>{' '}
        indicando el total de integrantes.
      </p>

      {/* Botones Sí / No */}
      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => {
            setEleccion('si');
            setError('');
          }}
          className={`w-full cursor-pointer rounded-xl px-4 py-3.5 text-sm font-medium transition-all ${
            eleccion === 'si'
              ? 'bg-[#8B1A24] text-[#FAF6EE] shadow-md ring-2 ring-[#C8A253]/70 ring-offset-2 ring-offset-[#FAF6EE]'
              : 'bg-[#8B1A24]/92 text-[#FAF6EE] shadow-sm hover:bg-[#74131C] active:scale-[0.99]'
          }`}
        >
          Sí, ahí estaremos
        </button>

        <button
          type="button"
          onClick={() => {
            setEleccion('no');
            setError('');
          }}
          className={`w-full cursor-pointer rounded-xl border px-4 py-3.5 text-sm font-medium transition-all ${
            eleccion === 'no'
              ? 'border-[#8B1A24] bg-[#8B1A24]/10 text-[#74131C] ring-2 ring-[#8B1A24]/30 ring-offset-2 ring-offset-[#FAF6EE]'
              : 'border-[#C9B79C] bg-[#F5F0E6]/80 text-[#4A3B37] hover:border-[#8B1A24]/60 hover:bg-[#EFE6D6] active:scale-[0.99]'
          }`}
        >
          No podré asistir
        </button>
      </div>

      {/* Formulario condicional */}
      {eleccion === 'si' && (
        <form
          onSubmit={manejarEnvio}
          className="animate-fade-up mt-5 space-y-4 rounded-xl border border-[#DFD1B9] bg-[#F6EFE2]/80 p-4"
        >
          <div>
            <label
              htmlFor="familia-si"
              className="block text-xs font-medium uppercase tracking-[0.14em] text-[#4A3B37]"
            >
              Nombre de la familia <span className="text-[#8B1A24]">*</span>
            </label>
            <input
              id="familia-si"
              type="text"
              required
              autoComplete="name"
              placeholder="Ej. Familia García"
              value={familia}
              onChange={(e) => setFamilia(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#D4C3A7] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2C2220] placeholder-[#9B8D84] outline-none transition focus:border-[#8B1A24] focus:ring-2 focus:ring-[#8B1A24]/15"
            />
          </div>

          <div>
            <span className="block text-xs font-medium uppercase tracking-[0.14em] text-[#4A3B37]">
              ¿Cuántos vienen? <span className="text-[#8B1A24]">*</span>
            </span>
            <div className="mt-2 flex items-center justify-between rounded-lg border border-[#D4C3A7] bg-[#FFFDF9] px-3 py-2">
              <button
                type="button"
                onClick={decrementar}
                disabled={cantidad <= 1}
                aria-label="Disminuir cantidad"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D4C3A7] bg-[#F6EFE2] text-lg font-medium text-[#2C2220] transition hover:border-[#8B1A24] hover:text-[#8B1A24] disabled:cursor-not-allowed disabled:opacity-40"
              >
                −
              </button>

              <div className="text-center">
                <span className="font-serif text-3xl font-semibold text-[#8B1A24]">
                  {cantidad}
                </span>
                <span className="ml-1.5 text-xs text-[#6B5B55]">
                  {cantidad === 1 ? 'persona' : 'personas'}
                </span>
              </div>

              <button
                type="button"
                onClick={incrementar}
                disabled={cantidad >= 25}
                aria-label="Aumentar cantidad"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D4C3A7] bg-[#F6EFE2] text-lg font-medium text-[#2C2220] transition hover:border-[#1D4432] hover:text-[#1D4432] disabled:cursor-not-allowed disabled:opacity-40"
              >
                +
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="text-center text-xs font-medium text-[#9E1F28]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={enviando}
            className="w-full cursor-pointer rounded-xl bg-[#1D4432] px-4 py-3 text-sm font-medium tracking-wide text-[#FAF6EE] shadow-sm transition hover:bg-[#153426] active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
          >
            {enviando ? 'Guardando confirmación...' : 'Confirmar asistencia'}
          </button>
        </form>
      )}

      {eleccion === 'no' && (
        <form
          onSubmit={manejarEnvio}
          className="animate-fade-up mt-5 space-y-4 rounded-xl border border-[#DFD1B9] bg-[#F6EFE2]/80 p-4"
        >
          <div>
            <label
              htmlFor="familia-no"
              className="block text-xs font-medium uppercase tracking-[0.14em] text-[#4A3B37]"
            >
              Nombre de la familia{' '}
              <span className="normal-case tracking-normal text-[#7A6A63]">
                (opcional)
              </span>
            </label>
            <input
              id="familia-no"
              type="text"
              autoComplete="name"
              placeholder="Para saber quién contestó"
              value={familia}
              onChange={(e) => setFamilia(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#D4C3A7] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#2C2220] placeholder-[#9B8D84] outline-none transition focus:border-[#8B1A24] focus:ring-2 focus:ring-[#8B1A24]/15"
            />
          </div>

          {error && (
            <p role="alert" className="text-center text-xs font-medium text-[#9E1F28]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={enviando}
            className="w-full cursor-pointer rounded-xl bg-[#7B1420] px-4 py-3 text-sm font-medium tracking-wide text-[#FAF6EE] shadow-sm transition hover:bg-[#620F19] active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
          >
            {enviando ? 'Enviando respuesta...' : 'Confirmar respuesta'}
          </button>
        </form>
      )}
    </section>
  );
}
