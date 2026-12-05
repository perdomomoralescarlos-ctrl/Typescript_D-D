export class Sanitizer {
    static limpiarEntrada(texto) {
        //deteccion de etiquetas html y atributos/protocolos de js
        const patronxss = /<|>|<script|javascript:|onerror=|onload=/i;
        //detecta inyeziones tipo '1'='1' y comandos que puede afectar a la base de datos.
        const patronsqlito = /('\s*OR\s*'([^']+)'\s*=\s*'\2|\bOR\s+(\d+)\s*=\s*\3|;\s*DROP|UNION\s+SELECT)/i;
        return patronxss.test(texto) || patronsqlito.test(texto);
    }
}
//# sourceMappingURL=Sanitizer.js.map