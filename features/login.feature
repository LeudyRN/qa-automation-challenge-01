# language: es
Característica: Autenticación de usuarios
  Escenario: Inicio de sesión exitoso
    Dado que estoy en la página de login
    Cuando ingreso las credenciales válidas configuradas
    Entonces se muestra mi usuario autenticado

  Escenario: Inicio de sesión fallido
    Dado que estoy en la página de login
    Cuando ingreso credenciales inválidas
    Entonces se muestra el mensaje de credenciales inválidas
