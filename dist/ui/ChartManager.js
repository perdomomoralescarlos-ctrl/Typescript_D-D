import {} from "../modelos/Componentes.js";
export class ChartManager {
    //constructor de grafica inicial
    constructor(canvasId) {
        const canvas = document.getElementById(canvasId);
        this.chart = new Chart(canvas, {
            type: "bar",
            data: {
                //etiquetas eje X
                labels: ["CPU", "Grafica", "RAM", "Memoria", "Cascara"],
                datasets: [
                    {
                        label: "Componentes por genero",
                        data: [0, 0, 0, 0, 0],
                        backgroundColor: ["red", "green", "blue", "yellow", "pink"],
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
    actualizar(datos) {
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
//# sourceMappingURL=ChartManager.js.map