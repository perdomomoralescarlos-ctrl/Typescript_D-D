import { Componente } from "../modelos/Componentes.js";
export class UIManager {
    constructor() {
        // Referencias a los elementos fijos del HTML.
        this.contenedor = document.getElementById("lista-componentes");
        this.contador = document.getElementById("visible-count");
        this.contadorTotal = document.getElementById("total-count");
        this.alertaSeguridad = document.getElementById("security-alert");
        this.mensajeSeguridad = document.getElementById("security-message");
        this.mensajeVacio = document.getElementById("empty-state");
    }
    // Recibe dos funciones callback ('alEliminar' y 'alCambiarEstado') para avisar a main.ts cuando se pulsen los botones.
    crearTarjeta(componente, alEliminar, alCambiarEstado) {
        //Crea una etiqueta <div> vacia en memoria.
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta";
        tarjeta.dataset.id = componente.id;
        const titulo = document.createElement("h3");
        titulo.textContent = `${componente.nombre} [${componente.genero}]`;
        //Crea el parrafo <p> con las horas y la fecha.
        const detalle = document.createElement("p");
        detalle.textContent = `Precio: ${componente.precio.toFixed(2)} $ \vert{} Añadido: ${componente.fecha}`;
        //Crea el boton para alternar el estado del registro.
        const btnEstado = document.createElement("button");
        btnEstado.textContent = "Pendiente";
        // Asigna el evento 'click' individual solo a este boton.
        btnEstado.addEventListener("click", () => {
            // Ejecuta la funcion que actualiza el objeto en GestorComponentes y la gráfica.
            alCambiarEstado(componente.id);
            // Cambia el texto del boton segun el nuevo estado del objeto.
            btnEstado.textContent = componente.completo ? "Comprado" : "Pendiente";
        });
        //Crea el boton para eliminar esta tarjeta concreta.
        const btnBorrar = document.createElement("button");
        btnBorrar.textContent = "Eliminar";
        btnBorrar.addEventListener("click", () => {
            // Ejecuta la funcion que borra el objeto del array en GestorComponetes y actualiza la gráfica.
            alEliminar(componente.id);
            // Elimina este <div> del HTML directamente sin re-renderizar toda la lista.
            tarjeta.remove();
            // Recalcula el numero de tarjetas visibles.
            this.actualizarContador();
        });
        //Mete todos los elementos hijos dentro del div 'tarjeta'.
        tarjeta.append(titulo, detalle, btnEstado, btnBorrar);
        // Añade la tarjeta ya montada al contenedor principal de la pagina.
        this.contenedor.appendChild(tarjeta);
        // Actualiza el contador superior de resultados.
        this.actualizarContador();
    }
    // Oculta o muestra tarjetas en el DOM segun lo que el usuario escriba en el buscador.
    filtrarEnDOM(textoBusqueda) {
        // Convierte la busqueda a minusculas y quita espacios.
        const termino = textoBusqueda.toLowerCase().trim();
        // Selecciona todas las tarjetas dibujadas actualmente en el contenedor.
        const tarjetas = this.contenedor.querySelectorAll(".tarjeta");
        tarjetas.forEach((tarjeta) => {
            // Lee todo el texto visible de la tarjeta en minusculas.
            const contenido = tarjeta.textContent?.toLowerCase() ?? "";
            // Comprueba si el texto de la tarjeta contiene lo que escribio el usuario.
            const coincide = contenido.includes(termino);
            // Si coincide la muestra ('flex' o 'block'), si no coincide la oculta ('none').
            tarjeta.style.display = coincide ? "flex" : "none";
        });
        // Actualiza el contador para que refleje solo las tarjetas que quedaron visibles.
        this.actualizarContador();
    }
    // Cuenta cuantas tarjetas NO estan ocultas (display !== 'none') y actualiza el numero en pantalla.
    actualizarContador() {
        const tarjetas = this.contenedor.querySelectorAll(".tarjeta");
        let visibles = 0;
        tarjetas.forEach((t) => {
            if (t.style.display !== "none")
                visibles++;
        });
        this.contador.textContent = visibles.toString();
        this.contadorTotal.textContent = tarjetas.length.toString();
        this.mensajeVacio.classList.toggle("hidden", tarjetas.length > 0);
    }
    // Escribe un mensaje de error rojo debajo de un campo concreto del formulario.
    mostrarErrorCampo(idSpan, mensaje) {
        const span = document.getElementById(idSpan);
        if (span)
            span.textContent = mensaje;
    }
    // Borra todos los mensajes de error anteriores y oculta el cartel rojo de seguridad.
    limpiarErrores() {
        document.querySelectorAll(".error-msg").forEach((el) => (el.textContent = ""));
        this.alertaSeguridad.classList.add("hidden");
    }
    // Muestra el banner rojo de aviso cuando Sanitizer bloquea un ataque XSS o SQLi.
    mostrarAlertaSeguridad(mensaje) {
        this.mensajeSeguridad.textContent = mensaje;
        this.alertaSeguridad.classList.remove("hidden");
    }
}
//# sourceMappingURL=UIManager.js.map