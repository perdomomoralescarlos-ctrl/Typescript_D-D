import { type GeneroComponente, Componente} from "../modelos/Componentes.js";

export class GestorComponentes {
    private lista: Componente[] = [];

    //añade un objeto al final del array
    public agregar(componente: Componente): void{
        this.lista.push(componente);
    }
    //elimina objetos por su id
    public eliminar(id: string): void {
        this.lista = this.lista.filter((item) => item.id !== id);
    }
    //bucar genero por su id
    public buscar(id: string): Componente | undefined {
        return this.lista.find((item) => item.id === id);
    }
    //devuelve objeto con el recuento total de componentes por cada genero.
    public contarPorGenero(): Record<GeneroComponente, number> {
        const contar: Record<GeneroComponente, number> = {CPU:0, Grafica:0, RAM: 0, Memoria: 0, Cascara: 0 };
        for (const componente of this.lista){
            contar[componente.genero]++;
        }
        return contar;
    }
}