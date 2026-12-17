# language: es
@login
Característica: Autenticación de usuarios
  @AUT-01
  Escenario: Inicio de sesión exitoso
    Dado que estoy en la página de login
    Cuando ingreso las credenciales válidas configuradas
    Entonces mi perfil muestra el usuario autenticado y el botón de cerrar sesión

  @AUT-02
  Escenario: Inicio de sesión fallido
    Dado que estoy en la página de login
    Cuando ingreso credenciales inválidas
    Entonces permanezco en login y veo el mensaje de credenciales inválidas
