# Auth App — React + TypeScript

Aplicación de autenticación desarrollada como prueba técnica.

## Requisitos

- Node.js 18+
- npm 9+

## Instalación y ejecución

```bash
npm install
npm run dev
```

La aplicación corre en **http://localhost:8080** (puerto requerido para el flujo de recuperación de contraseña).

## Flujo de uso

1. **Recuperar contraseña** → ir a `/recuperar-contrasena`, ingresar el correo registrado
2. El API enviará un correo con un enlace a `localhost:8080/restablecer-contrasena?token=...`
3. Ese enlace abre el formulario para definir nueva contraseña
4. **Login** → ir a `/login` con las credenciales
5. **Dashboard** → área protegida accesible solo autenticado

## Rutas

| Ruta | Descripción |
|------|-------------|
| `/login` | Inicio de sesión |
| `/recuperar-contrasena` | Solicitar recuperación de contraseña |
| `/restablecer-contrasena?token=...` | Definir nueva contraseña |
| `/dashboard` | Menú principal (protegido) |

## Decisiones técnicas

- **React 18 + TypeScript + Vite**: setup estándar, rápido y moderno. Vite sirve en puerto 8080 por configuración (`vite.config.ts`).
- **React Router v6**: routing declarativo con rutas protegidas mediante un componente `ProtectedRoute`.
- **AuthContext**: estado de autenticación global con `Context API`. Tokens guardados en `localStorage`. Incluye lógica de auto-refresh cada 14 minutos.
- **Capa de servicios (`api.ts`)**: todas las llamadas HTTP en un solo lugar, con manejo de errores centralizado en `handleResponse`.
- **Sin librerías de UI externas**: CSS propio con variables y diseño limpio. Mantiene el bundle pequeño y sin dependencias innecesarias.
- **Manejo de errores**: cada formulario muestra errores descriptivos del API y estados de loading con spinner.

## Stack

- React 18
- TypeScript 5
- Vite 5
- React Router v6
- CSS puro (sin frameworks)
