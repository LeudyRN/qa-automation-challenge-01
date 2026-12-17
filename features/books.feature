# language: es
@books
Característica: Búsqueda de libros
  @BUS-01
  Escenario: Buscar un libro existente
    Dado que estoy en el catálogo de libros
    Cuando busco la palabra clave existente configurada
    Entonces se muestra al menos un libro y todos los títulos contienen la palabra clave

  @BUS-02
  Escenario: Buscar un libro inexistente
    Dado que estoy en el catálogo de libros
    Cuando busco una palabra clave inexistente
    Entonces la tabla del catálogo queda sin filas de resultados
