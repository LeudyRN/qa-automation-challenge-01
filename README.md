# Desafío 1 · Automatización web de DemoQA

Suite BDD en español para [DemoQA Book Store](https://demoqa.com/books). Usa TypeScript, Playwright, Cucumber y Page Object Model. Cubre el login válido e inválido y las búsquedas con y sin resultados. Cada escenario usa una sesión de Chromium aislada y aserciones que esperan el estado de la interfaz.

## Instalación

Se requiere Node.js 22 y acceso a DemoQA. Ejecuta estos comandos desde la raíz del proyecto en PowerShell.

```powershell
npm ci
npx playwright install chromium
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Configura `.env` con los siguientes datos.

| Variable | Uso |
| --- | --- |
| `BASE_URL` | URL del ambiente. Valor predeterminado `https://demoqa.com`. |
| `QA_USERNAME`, `QA_PASSWORD` | Credenciales de una cuenta de prueba previamente creada. Solo las usa `@AUT-01`. |
| `BOOK_KEYWORD` | Palabra clave existente. `Git` devuelve `Git Pocket Guide` en el catálogo verificado. |
| `HEADLESS` | Valor predeterminado `true`. Usa `false` para ver el navegador. |

## Ejecución

```powershell
npm run typecheck
npm test
```

Usa las etiquetas para ejecutar una parte de la suite.

```powershell
node run.cjs --tags '@books'
node run.cjs --tags '@login'
node run.cjs --tags 'not @AUT-01'
```

Cada corrida genera `report.html` y `report.json` en `reports/<fecha-UTC>/`. Cucumber adjunta capturas a los escenarios fallidos. `.env` y los reportes generados se excluyen de Git. En GitHub Actions, configura `QA_USERNAME` y `QA_PASSWORD` como secretos y ejecuta manualmente el flujo **QA automation**. Los reportes quedan disponibles en el artefacto `cucumber-reports`.

## Entregables

| Entregable | Ubicación |
| --- | --- |
| Plan y matriz de pruebas | [Plan de pruebas](docs/test-plan.md) |
| Escenarios Gherkin | [Login](features/login.feature) y [búsqueda](features/books.feature) |
| Automatización | [Pasos](src/steps), [Page Objects](src/pages) y [configuración de ejecución](src/support) |
| Resultados | [Reporte de ejecución](docs/test-execution.md) |
| Evaluación de registro | [Factibilidad de New User](docs/new-user-feasibility.md) |
