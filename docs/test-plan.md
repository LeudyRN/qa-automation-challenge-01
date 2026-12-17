# Plan de pruebas · DemoQA Book Store

## Objetivo y alcance

Verificar desde la interfaz web que un usuario de prueba puede iniciar sesión, que las credenciales inválidas se rechazan y que el catálogo maneja búsquedas con y sin coincidencias. Evaluar la factibilidad de automatizar el alta desde **New User**. La gestión de la colección, la edición del perfil y el contrato de las API quedan fuera del alcance.

## Ambiente y datos

- Ambiente objetivo: DemoQA público, `https://demoqa.com`, configurable con `BASE_URL`.
- Ejecución: Chromium con Playwright, TypeScript y Cucumber. Cada escenario inicia con una sesión nueva y usa esperas basadas en el estado visible de la página.
- Acceso válido: cuenta de prueba creada previamente. Las credenciales se leen de `QA_USERNAME` y `QA_PASSWORD`.
- Acceso inválido: nombre sintético único y contraseña ficticia. La cuenta válida no se usa para provocar errores de autenticación.
- Búsqueda positiva: `Git`, configurable con `BOOK_KEYWORD`. El título `Git Pocket Guide` se verificó en el catálogo durante la ejecución de referencia.
- Búsqueda negativa: texto sintético único con prefijo `zz-no-book-`.

## Casos y criterios de aceptación

| ID | Prioridad | Precondición | Acción | Resultado esperado | Cobertura |
| --- | --- | --- | --- | --- | --- |
| AUT-01 | Alta | Cuenta válida disponible | Ingresar el usuario y la contraseña en `/login` | Se abre `/profile`, aparece el usuario esperado y está visible el botón de cierre de sesión | [Gherkin](../features/login.feature) |
| AUT-02 | Alta | Formulario de login accesible | Enviar un usuario inexistente y una contraseña ficticia | Se mantiene `/login` y aparece `Invalid username or password!` | [Gherkin](../features/login.feature) |
| BUS-01 | Alta | El catálogo contiene un título con la palabra clave | Escribir `Git` en el buscador | Se muestra al menos un libro y todos los títulos visibles contienen la palabra clave, sin distinguir mayúsculas | [Gherkin](../features/books.feature) |
| BUS-02 | Alta | El catálogo se cargó con libros | Escribir el texto sintético en el buscador | La tabla sigue visible y su cuerpo queda sin filas de resultados | [Gherkin](../features/books.feature) |
| REG-01 | Media | Formulario de login accesible | Abrir `New User`, inspeccionar el formulario y enviar los campos vacíos | Abre `/register`, el formulario impide el envío vacío y se documenta la dependencia de reCAPTCHA para el alta completa | [Estudio exploratorio](new-user-feasibility.md) |

## Ejecución y cierre

1. Instalar dependencias y Chromium según el [README](../README.md). Confirmar el ambiente, la cuenta de prueba y la disponibilidad del catálogo.
2. Ejecutar `npm run typecheck` y `npm test`. Para repetir `BUS-02`, ejecutar `node run.cjs --tags '@BUS-02'`.
3. Revisar el resumen de Cucumber y los archivos HTML y JSON. Revisar las capturas adjuntas a los fallos antes de compartirlas.
4. Dar por completada la validación cuando los cuatro escenarios automatizados estén aprobados y exista una decisión documentada para New User. Si faltan credenciales o el sitio está indisponible, identificar los casos afectados en el reporte y repetirlos al restablecer la precondición.

El sitio y el catálogo son externos. Si el contenido cambia, verificar la palabra clave en la interfaz antes de cambiar los datos de la prueba. Si cambia la interfaz, revisar primero el Page Object asociado al fallo. Consultar el [reporte de ejecución](test-execution.md) para ver el resultado de referencia.
