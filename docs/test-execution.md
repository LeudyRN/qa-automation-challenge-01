# Reporte de ejecución · DemoQA Book Store

El **17 de diciembre de 2026 a las 18:10 AST**, la suite completó **4 de 4 escenarios** y **12 de 12 pasos** en 10 segundos. `npm run typecheck` y `npm test` terminaron con código 0.

| Elemento | Valor |
| --- | --- |
| Sitio | DemoQA público (`https://demoqa.com`) |
| Ambiente local | Windows, Node.js 22.13.0 |
| Herramientas | Chromium 160.0.8195.19, Playwright 1.66.0, Cucumber 11.3.0 |
| Palabra clave positiva | `Git` |
| Identificador de corrida | `2026-12-17T22-10-09-028Z` |

| Caso | Resultado | Validación |
| --- | --- | --- |
| BUS-01 | Aprobado | La búsqueda devolvió títulos que contienen `Git`, incluido `Git Pocket Guide`. |
| BUS-02 | Aprobado | La tabla siguió visible con cero filas para el texto inexistente. |
| AUT-01 | Aprobado | El perfil mostró el usuario de prueba y el botón de cierre de sesión. |
| AUT-02 | Aprobado | El login rechazó las credenciales inválidas y mostró `Invalid username or password!`. |
| REG-01 | Evaluado | La inspección confirmó la navegación, la validación de campos obligatorios y la dependencia de reCAPTCHA. Véase el [estudio de factibilidad](new-user-feasibility.md). |

El [JSON original de Cucumber](evidence/cucumber-2026-12-17.json) conserva los resultados por escenario y paso. La versión HTML de esta corrida se generó en `reports/2026-12-17T22-10-09-028Z/report.html`. Una nueva ejecución de `npm test` vuelve a generar ambos formatos.
