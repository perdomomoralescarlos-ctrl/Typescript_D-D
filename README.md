# Typescript_D-D
TypeScrypt proyecto
Primero que nada buenas Josue que tal espero que valla bien la operacion, ahora fuera de eso voy a hablar un poco del proyecto de primeras
queria hacerlo de un proyecto que tuve en primer año pero era demasiado para mi ya que soy un poco lentito en desarrollo pero bueno la idea
principal era un proyecto de Dnd del año pasado tenia un poco la logica que era la siguiente(Si quiere esto se lo puede saltar a la linea 15): aplicación enfocada en dnd donde de clases
 predefinidas elijas una con unas stats predefinidas donde le pongas tu personaje y luego de crear un par de personajes puedas seleccionarlo 
 para que luchen entre si, dentro del combate tienen ataque básico, especial y definitiva. las clases son POO ósea que heredan los valores:
  vida, defensa, ataque, definitiva, posibilidad de ataque y suerte. Vida: cuando llegue a cero pierde y el otro gana, defensa: Cada clase
   tiene tiene una cantidad minimo 1 máximo 20, si la posibilidad de ataque es mayor a la defensa impacta y hace el daño de ataque, Ataque:
    Hace daño a la vida del contrario si consigue dar el ataque, definitiva un ataque que hace el doble de daño y da siempre pero es de un
     solo uso, Posibilidad de ataque: Tira un dado de 1 a 20 si supera la defensa del opjetivo le hace daño, Suerte: Si no da al objetivo la
      siguiente tirada de posibilidad de impacto aumenta en +2 (esto ultimo para agilizar el combate).
      Pero me parecio demasiado para mi solo asi que simplifique a un apartado que tambien me gusta componentes informaticos.
       
Iniciar el proyecto
Para iniciarlo primero en comandos "npm install" luego "npx tsc" para compilar el codigo y por ultimo un servidor local yo lo prove con phyton que este es su comando "python -m http.server 8080" y por ultimo habrir "localhost:8080"

Funcionamiento

index.html y style.css: Estructura visual de la pagina.

src/modelos/Componentes.ts: Define la clase Componente y sus categorias. Valida mediante getters y setters que los datos sean correctos y controla el estado completo (Pendiente / Comprado).

src/servicios/Sanitizer.ts: Analiza los textos introducidos en el formulario para detectar y bloquear intentos de inyeccion de codigo (XSS) o comandos (SQLi).

src/servicios/GestorComponentes.ts: Administra la lista de componentes en memoria (añadir, buscar por ID, eliminar y contar cuantos elementos hay por cada categoria).

src/ui/UIManager.ts: Manipula el DOM en tiempo real para crear las tarjetas dinamicamente con createElement, filtrar resultados al escribir en el buscador, actualizar los contadores y mostrar alertas de error o seguridad.

src/ui/ChartManager.ts: Gestiona la grafica de barras de Chart.js y la actualiza cada vez que se añade o elimina un componente.

src/main.ts: Es el punto de entrada que conecta todas las piezas anteriores: escucha los eventos del formulario y del buscador, pasa los
 datos por Sanitizer, los guarda en GestorComponentes y ordena a UIManager y ChartManager actualizar la pantalla.