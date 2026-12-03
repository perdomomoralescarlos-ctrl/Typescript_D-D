export class Sanitizer {

    public static detectarInyeccion(texto: string): boolean {

        const patronXSS = /<|>|<script|javascript:|onerror=|onload=/i;

        
    }
}