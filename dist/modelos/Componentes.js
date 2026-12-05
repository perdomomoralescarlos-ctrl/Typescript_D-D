export class Componente {
    //constructor
    constructor(nombre, genero, precio, fecha) {
        this.id = crypto.randomUUID();
        this.genero = genero;
        this.fecha = fecha;
        this._completo = false;
        this._nombre = "";
        this._precio = 0;
        this.nombre = nombre;
        this.precio = precio;
    }
    //getter nombre
    get nombre() {
        return this._nombre;
    }
    //setter nombre
    set nombre(valvula) {
        if (valvula.trim().length < 2) {
            throw new Error("El nombre del componente no puede estar vacio.");
        }
        this._nombre = valvula.trim();
    }
    //getter precio
    get precio() {
        return this._precio;
    }
    //setter precio
    set precio(precion) {
        if (isNaN(precion) || precion <= 0) {
            throw new Error("El precio del componente no puede tener un valor igual o menor a 0.");
        }
        this._precio = precion;
    }
    //getter completo
    get completo() {
        return this._completo;
    }
    //Metodo para cambiar booleano a true
    cambiarEstado() {
        this._completo = !this._completo;
    }
}
//# sourceMappingURL=Componentes.js.map