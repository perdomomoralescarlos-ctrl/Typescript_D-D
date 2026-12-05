import { Componente } from "./modelos/Componentes.js";
import { GestorComponentes } from "./servicios/GestorComponentes.js";
import { Sanitizer } from "./servicios/Sanitizer.js";
import { ChartManager } from "./ui/ChartManager.js";
import { UIManager } from "./ui/UIManager.js";
// Instanciamos las tres clases principales de nuestra arquitectura.
const gestor = new GestorComponentes();
const ui = new UIManager();
const grafica = new ChartManager("categorias-chart");
// Capturamos el formulario y el input buscador del HTML.
const formulario = document.getElementById("component-form");
const buscador = document.getElementById("search-input");
// Escuchamos el evento 'submit' cuando el usuario pulsa el botón de registrar.
formulario.addEventListener("submit", (e) => {
    // Evita que el navegador recargue la página al enviar el formulario (es una SPA).
    e.preventDefault();
    // Limpia los mensajes de error de intentos anteriores.
    ui.limpiarErrores();
    // Recoge los valores actuales escritos en los 4 campos del formulario.
    const nombre = document.getElementById("nombre").value;
    const genero = document.getElementById("categoria").value;
    const precio = parseFloat(document.getElementById("precio").value);
    const fecha = document.getElementById("fecha").value;
    //Comprobación de seguridad (XSS y SQLi) sobre el campo de texto.
    if (Sanitizer.limpiarEntrada(nombre)) {
        ui.mostrarAlertaSeguridad("¡Alerta de seguridad! Se ha bloqueado un intento de inyección XSS o SQLi.");
        return; // Corta la ejecución aquí; no se crea ni se guarda nada.
    }
    //Validación de campos obligatorios vacíos (select y fecha).
    let hayError = false;
    if (!genero) {
        ui.mostrarErrorCampo("error-categoria", "Debes seleccionar una categoria.");
        hayError = true;
    }
    if (!fecha) {
        ui.mostrarErrorCampo("error-fecha", "Debes indicar una fecha válida.");
        hayError = true;
    }
    //Si falta alguno de esos campos, detiene el proceso para que el usuario lo corrija.
    if (hayError)
        return;
    //Intentamos crear el objeto dentro de un try/catch por si los setters lanzan un Error.
    try {
        // Si 'nombre' es muy corto o 'precio' es negativo, 'new Componente' lanzará una excepción y saltará al 'catch'.
        const nuevoComponente = new Componente(nombre, genero, precio, fecha);
        // Si todo es válido, lo guardamos en el array del gestor.
        gestor.agregar(nuevoComponente);
        // Creamos la tarjeta visual en el DOM y definimos qué pasará al pulsar sus botones.
        ui.crearTarjeta(nuevoComponente, 
        // Elimina la tarjeta cuando se pulsa "Eliminar" en esa misma tarjeta.
        (id) => {
            gestor.eliminar(id);
            grafica.actualizar(gestor.contarPorGenero());
        }, 
        //Cambia el estado de la tarjeta cuando se pulsa "Cambiar estado" en esa tarjeta.
        (id) => {
            const encontrado = gestor.buscar(id);
            if (encontrado) {
                encontrado.cambiarEstado();
                grafica.actualizar(gestor.contarPorGenero());
            }
        });
        // Actualizamos la gráfica con el nuevo elemento añadido.
        grafica.actualizar(gestor.contarPorGenero());
        // Vaciamos los campos del formulario para dejarlo listo para el siguiente registro.
        formulario.reset();
    }
    catch (error) {
        // Si el constructor o los setters de Componente lanzaron un Error, mostramos su mensaje debajo del input.
        if (error instanceof Error) {
            if (error.message.toLowerCase().includes("precio")) {
                ui.mostrarErrorCampo("error-precio", error.message);
            }
            else {
                ui.mostrarErrorCampo("error-nombre", error.message);
            }
        }
    }
});
// Escuchamos cada letra que se escribe en el buscador ('input') para filtrar en tiempo real.
buscador.addEventListener("input", () => {
    ui.filtrarEnDOM(buscador.value);
});
//# sourceMappingURL=main.js.map