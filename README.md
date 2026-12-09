# Agenda Escolar · Papis & Mamis

Sitio web y aplicación de agenda escolar para familias y docentes, en un único archivo `index.html`.

## Qué incluye

- **Sitio web (landing):** presentación, demo interactivo guiado, funciones, cómo empezar, instalación y precio.
- **Aplicación completa:** salas por nivel, tareas y mochila, actividades individuales, chat con adjuntos, resumen de las 20:00 hs y cuenta familiar compartida.
- Funciona sin servidor: guarda los datos en `localStorage` y, si se configura Firebase, sincroniza en tiempo real.

## Estructura

```
.
├── index.html
├── README.md
└── .gitignore
```

## Publicar con GitHub Pages

1. Subí estos archivos a un repositorio nuevo en GitHub.
2. Entrá a **Settings → Pages**.
3. En **Source** elegí **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
4. Guardá. En un minuto el sitio queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Datos para probar

| Sala | Código | Clave |
|------|--------|-------|
| Jardín | `SALA-ROJA` | `1234` |
| Primaria | `3GRADO-B` | `2026` |

## Configuración opcional

- **Enlaces a la app:** los botones "Probar la app" y "Abrir la app" abren la aplicación completa dentro del mismo sitio (dirección con `?app=1`).
- **Sincronización en la nube:** la app usa Firebase (Authentication anónima + Firestore). La configuración está en `MANUAL_FIREBASE_CONFIG` dentro de `index.html`.

## Aviso

Es una versión de prueba. No cargues datos sensibles de menores.
