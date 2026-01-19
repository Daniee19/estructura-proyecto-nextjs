// lib/axios.ts

// Importamos la librería axios
// Axios sirve para hacer peticiones HTTP (GET, POST, PUT, DELETE)
import axios from "axios";

// Creamos una instancia personalizada de axios
// Esta instancia se usará en TODA la aplicación
export const api = axios.create({
  // URL base del backend
  // Se combina con las rutas que pongas luego (ej: /users) -> Si usas Nextjs como backend usa /api en el env
  baseURL: process.env.NEXT_PUBLIC_API_URL,

  // Permite enviar cookies automáticamente en cada request
  // Muy importante para autenticación con cookies
  withCredentials: true,

  // Headers que se enviarán en TODAS las peticiones
  headers: {
    // Indicamos que enviamos JSON
    "Content-Type": "application/json",

    // Indicamos que esperamos recibir JSON
    Accept: "application/json",
  },
});


// ===============================
// INTERCEPTOR DE REQUEST
// ===============================
// Este código se ejecuta ANTES de enviar cada petición
api.interceptors.request.use(
  (config) => {
    // Verificamos si estamos en el navegador
    // (en el servidor no existe window ni localStorage)
    const token =
      typeof window !== "undefined"
        ? localStorage.getItem("token")
        : null;

    // Si existe un token, lo agregamos al header Authorization
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // IMPORTANTE: siempre devolver la configuración
    return config;
  },

  // Si ocurre un error antes de enviar la request
  (error) => Promise.reject(error)
);


// ===============================
// INTERCEPTOR DE RESPONSE
// ===============================
// Este código se ejecuta DESPUÉS de recibir la respuesta
api.interceptors.response.use(
  // Si la respuesta fue exitosa (200, 201, etc.)
  (response) => response,

  // Si ocurrió un error en la respuesta
  (error) => {
    // Si el backend responde con 401 (no autorizado)
    if (error.response?.status === 401) {
      // Aquí podrías:
      // - cerrar sesión
      // - borrar token
      // - redirigir a /login
      console.warn("Sesión expirada");
    }

    // Reenviamos el error para que lo maneje quien llamó la función
    return Promise.reject(error);
  }
);