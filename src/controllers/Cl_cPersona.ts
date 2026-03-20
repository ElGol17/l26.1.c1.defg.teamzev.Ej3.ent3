import Cl_mPersona from "../models/Cl_mPersona.js";
import type { I_vPersona } from "../interfaces/I_vPersona.js";

export default class Cl_cPersona {
    private vista: I_vPersona;
    private callback!: (persona: Cl_mPersona | null) => void;

    constructor(vista: I_vPersona) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }

    solicitarPersona(callback: (persona: Cl_mPersona | null) => void) {
        this.callback = callback;
        this.vista.mostrar();
    }

    private btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }

    private btAceptarOnClick() {
        this.callback(new Cl_mPersona({ edad: this.vista.edad , peso: this.vista.peso}));
        this.vista.ocultar();
    }
}