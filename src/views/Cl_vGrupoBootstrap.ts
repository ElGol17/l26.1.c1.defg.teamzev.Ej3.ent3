import type { I_vGrupo } from "../interfaces/I_vGrupo.js";

export default class Cl_vGrupoBootstrap implements I_vGrupo {
    private lblPromedio: HTMLElement;
    private lblTotal: HTMLElement;
    private lblPromPeso: HTMLElement;
    private btNuevaPersona: HTMLButtonElement;

    constructor() {
        this.lblPromedio = document.getElementById("body_lblPromedio") as HTMLElement;
        this.lblTotal = document.getElementById("body_lblTotal") as HTMLElement;
        this.lblPromPeso = document.getElementById("body_lblPromPeso") as HTMLElement;
        this.btNuevaPersona = document.getElementById("body_btNuevaPersona") as HTMLButtonElement;
    }

    onNuevaPersona(callback: () => void): void {
        this.btNuevaPersona.onclick = callback;
    }

    reportar(promedio: number, total: number, promPeso: number): void {
        this.lblPromedio.innerHTML = promedio.toString();
        this.lblTotal.innerHTML = total.toString();
        this.lblPromPeso.innerHTML = promPeso.toString();
    }
}