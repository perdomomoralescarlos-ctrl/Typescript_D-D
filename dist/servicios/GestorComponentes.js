import { Componente } from "../modelos/Componentes.js";
export class GestorComponentes {
    constructor() {
        this.lista = [];
    }
    //añade un objeto al final del array
    agregar(componente) {
        this.lista.push(componente);
    }
    //elimina objetos por su id
    eliminar(id) {
        this.lista = this.lista.filter((item) => item.id !== id);
    }
    //bucar genero por su id
    buscar(id) {
        return this.lista.find((item) => item.id === id);
    }
    //devuelve objeto con el recuento total de componentes por cada genero.
    contarPorGenero() {
        const contar = { CPU: 0, Grafica: 0, RAM: 0, Memoria: 0, Cascara: 0 };
        for (const componente of this.lista) {
            contar[componente.genero]++;
        }
        return contar;
    }
}
//# sourceMappingURL=GestorComponentes.js.map