import { Juego } from "../models/Componentes.js";

export class UIManager {
  // Referencias a los elementos fijos del HTML.
  private contenedor = document.getElementById("lista-componentes")!;
  private contador = document.getElementById("visible-count")!;
  private contadorTotal = document.getElementById("total-count")!;
  private alertaSeguridad = document.getElementById("alerta-seguridad")!;
  private mensajeSeguridad = document.getElementById("security-message")!;
  private mensajeVacio = document.getElementById("empty-state")!;
  