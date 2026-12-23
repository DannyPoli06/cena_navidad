import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';

// Configuración de Firebase del proyecto cena-navidad-ddiaz-2026
// (opcionalmente sobreescribible mediante variables VITE_FIREBASE_* en .env)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyA_uhfsVt1H-1cWQyypdtvIqRsli4uMRHg',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'cena-navidad-ddiaz-2026.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'cena-navidad-ddiaz-2026',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'cena-navidad-ddiaz-2026.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '857298525004',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:857298525004:web:216306b766ec753b4e8de9',
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.startsWith('TU_') &&
    firebaseConfig.projectId &&
    !firebaseConfig.projectId.startsWith('TU_')
);

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

const COLECCION = 'confirmaciones';

/**
 * Guarda una confirmación en la colección `confirmaciones`.
 * Documento plano: { familia, asiste, cantidad, fecha }
 */
export async function guardarConfirmacion({ familia, asiste, cantidad }) {
  const payload = {
    familia: familia.trim() || 'Sin especificar',
    asiste: Boolean(asiste),
    cantidad: asiste ? Math.max(1, Number(cantidad) || 1) : 0,
    fecha: serverTimestamp(),
  };

  if (!isFirebaseConfigured) {
    // En desarrollo local permite probar el flujo completo antes de pegar credenciales
    if (import.meta.env.DEV) {
      console.warn(
        '[Firebase] Usando modo vista previa local: pega tus credenciales en src/firebase.js para guardar en Firestore.'
      );
      return { id: `preview-${Date.now()}`, preview: true };
    }
    throw new Error('Firebase no está configurado. Agrega tus credenciales en src/firebase.js.');
  }

  const docRef = await addDoc(collection(db, COLECCION), payload);
  return { id: docRef.id, preview: false };
}

/**
 * Lee todas las confirmaciones ordenadas de la más reciente a la más antigua.
 */
export async function obtenerConfirmaciones() {
  if (!isFirebaseConfigured) {
    return { items: [], notConfigured: true };
  }

  const q = query(collection(db, COLECCION), orderBy('fecha', 'desc'));
  const snapshot = await getDocs(q);

  const items = snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      familia: data.familia || 'Sin especificar',
      asiste: Boolean(data.asiste),
      cantidad: Number(data.cantidad) || 0,
      fecha: data.fecha?.toDate ? data.fecha.toDate() : null,
    };
  });

  return { items, notConfigured: false };
}
