# Desafío 1 — Automatización web

Suite BDD para DemoQA Books con TypeScript, Playwright y Cucumber. Los escenarios cubren login válido e inválido y búsqueda positiva y negativa. Cada escenario utiliza un navegador aislado; POM centraliza acciones y localizadores. Las aserciones de Playwright esperan condiciones sin sleeps fijos.

## Instalación
Requiere Node.js 20 o 22.

```sh
npm install
npx playwright install chromium
```

Copiar `.env.example` a `.env` (PowerShell: `Copy-Item .env.example .env`). Crear manualmente un usuario de prueba en DemoQA y configurar QA_USERNAME y QA_PASSWORD. Verificar que BOOK_KEYWORD corresponde a un título existente; Git es un valor inicial no verificado. BASE_URL permite configurar el ambiente.

```sh
npm run typecheck
npm test
```

Cada ejecución genera HTML y JSON en `reports/<fecha>/`; los fallos adjuntan capturas al reporte. Para ver el navegador configurar HEADLESS=false. No publicar secretos ni evidencias con datos sensibles. El análisis de registro está en `docs/new-user-feasibility.md`.

## Estado de validación
Código inicial basado en la estructura conocida de DemoQA, sin ejecución contra el sitio. Verificar selectores, mensajes y catálogo en vivo. No se incluyen reportes simulados. Publicar el repositorio y adjuntar un reporte real revisado después de ejecutar la suite.
