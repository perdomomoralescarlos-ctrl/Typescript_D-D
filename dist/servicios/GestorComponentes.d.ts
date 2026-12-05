import { type GeneroComponente, Componente } from "../modelos/Componentes.js";
export declare class GestorComponentes {
    private lista;
    agregar(componente: Componente): void;
    eliminar(id: string): void;
    buscar(id: string): Componente | undefined;
    contarPorGenero(): Record<GeneroComponente, number>;
}
//# sourceMappingURL=GestorComponentes.d.ts.map