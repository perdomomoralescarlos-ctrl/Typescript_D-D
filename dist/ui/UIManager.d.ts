import { Componente } from "../modelos/Componentes.js";
export declare class UIManager {
    private contenedor;
    private contador;
    private contadorTotal;
    private alertaSeguridad;
    private mensajeSeguridad;
    private mensajeVacio;
    crearTarjeta(componente: Componente, alEliminar: (id: string) => void, alCambiarEstado: (id: string) => void): void;
    filtrarEnDOM(textoBusqueda: string): void;
    actualizarContador(): void;
    mostrarErrorCampo(idSpan: string, mensaje: string): void;
    limpiarErrores(): void;
    mostrarAlertaSeguridad(mensaje: string): void;
}
//# sourceMappingURL=UIManager.d.ts.map