# Factibilidad de New User

El alta completa por la interfaz se deja fuera de la suite repetible contra DemoQA público por su dependencia de Google reCAPTCHA. La navegación al formulario y la validación de campos obligatorios sí son candidatas a automatización. El escenario de login válido usa una cuenta de prueba creada previamente.

## Inspección del 17 de diciembre de 2026

1. Desde `/login`, el botón `New User` abrió `/register`.
2. El formulario mostró `First Name`, `Last Name`, `UserName`, `Password`, `Register` y `Back to Login`.
3. Al pulsar `Register` con el formulario vacío, el navegador marcó el primer campo como inválido y la página permaneció en el registro.
4. El documento cargó una referencia a `google.com/recaptcha/api.js`. Las capturas previas en [`flaw/`](../flaw/) documentan el mensaje `Please verify reCaptcha to register` y errores del componente. El alta completa quedó sin verificar en la inspección de referencia.

La [captura del formulario vacío](evidence/new-user-form.png) corresponde a la inspección de referencia.

## Riesgos y dependencias

| Dependencia | Efecto en la prueba |
| --- | --- |
| reCAPTCHA y disponibilidad de Google | Un desafío interactivo o un error de configuración puede detener el alta aunque los campos sean correctos. |
| Disponibilidad del sitio y del servicio de cuentas | Una falla externa puede impedir crear usuarios o validar el resultado. |
| Unicidad del usuario, política de contraseña y limpieza | Un alta positiva requiere datos válidos y únicos. Repetirla contra el sitio público deja cuentas persistentes. |

Para incluir un alta positiva en una suite de integración se requiere un entorno de pruebas bajo control del equipo, una configuración de reCAPTCHA para pruebas y un mecanismo acordado para aprovisionar y limpiar usuarios. En DemoQA, mantener la cuenta existente como precondición de `AUT-01` conserva la cobertura del login.
