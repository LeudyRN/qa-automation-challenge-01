# language: es
Característica: Búsqueda de libros
  Escenario: Buscar un libro existente
    Dado que estoy en el catálogo de libros
    Cuando busco la palabra clave existente configurada
    Entonces los títulos encontrados contienen la palabra clave

  Escenario: Buscar un libro inexistente
    Dado que estoy en el catálogo de libros
    Cuando busco una palabra clave inexistente
    Entonces no se muestran títulos de libros
