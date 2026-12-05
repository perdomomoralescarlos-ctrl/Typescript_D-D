export type GeneroComponente = "CPU" | "Grafica" | "RAM" | "Memoria" | "Cascara";
export declare class Componente {
    readonly id: string;
    readonly genero: GeneroComponente;
    readonly fecha: string;
    private _nombre;
    private _precio;
    private _completo;
    constructor(nombre: string, genero: GeneroComponente, precio: number, fecha: string);
    get nombre(): string;
    set nombre(valvula: string);
    get precio(): number;
    set precio(precion: number);
    get completo(): boolean;
    cambiarEstado(): void;
}
//# sourceMappingURL=Componentes.d.ts.map