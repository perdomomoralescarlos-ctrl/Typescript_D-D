//generos de los componentes
export type GeneroComponente= "CPU" | "Grafica" | "RAM" | "Memoria" | "Cascara";

export class Componente {

    //no se modifica
    public readonly id: string;
    public readonly genero: GeneroComponente;
    public readonly fecha: string;

    //si se modifica
    private _nombre: string;
    private _precio: numeber;
    private _completo: boolean;

    //constructor
    constructor(nombre:string, genero: GeneroComponente, precio: number, fecha: string) {
        
        this.id = crypto.randomUUID();
        this.genero = genero;
        this.fecha = fecha;

        this._completo= false;
        this._nombre= "";
        this._precio = 0;

        this.nombre = nombre;
        this.precio = precio;
    }
    //getter nombre
    public get nombre(): string {
        return this._nombre;
    }

    //setter nombre
    public set nombre (valvula: string){
        if (valvula.trim().length < 2){
            throw new Error("El nombre del componente no puede estar vacio.");
        }
        this._nombre = valvula.trim();
    }

    //getter precio
     public get precio(): number {
        return this._precio;
    }

    //setter precio
    public set precio (precion: number){
        if (isNaN(precion) || precion <= 0){
            throw new Error("El precio del componente no puede tener un valor igual o menor a 0.");
        }
        this._precio = precion;
    }

    //getter completo
    public get completo(): boolean {
        return this._completo;
    }
    //Metodo para cambiar booleano a true
    public cambiarEstado(): void {
        this._completo = !this._completo;
    }
}