import Chart from "chart.js/auto";
import { GeneroComponente } from "../modelos/Componentes.js"

export class ChartManager {
    private chart: Chart;

    //constructor de grafica inicial
    constructor(canvasId: string) {
        const canvas = document.getElementById(canvasId) as HTMLCanvasElement;

        this.chart = new Chart(canvas, {
            type: "bar",
            data: {
                //etiquetas eje X
                labels: ["CPU", "Grafica", "RAM", "Memoria", "Cascara"],
                datasets: [
                    {
                        label: "Componentes por genero",
                        data: [0,0,0,0,0],
                        backgroundColor: ["red","green","blue","yellow","pink"],
                    },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
            },
        });
    }

    //metodo para actualizar la grafica con añadidos/borrados en main.ts
    public actualizar(datos: Record<GeneroComponente, number>): void {
        this.chart.data.datasets[0].data = [
            datos.CPU,
            datos.Grafica,
            datos.RAM,
            datos.Memoria,
            datos.Cascara,
        ];

        this.chart.update();
    }
}