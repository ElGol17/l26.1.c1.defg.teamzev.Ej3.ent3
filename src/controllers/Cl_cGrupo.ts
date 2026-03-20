import Cl_mGrupo from "../models/Cl_mGrupo.js";
import type { I_vGrupo } from "../interfaces/I_vGrupo.js";
import Cl_cPersona from "./Cl_cPersona.js";

export default class Cl_cGrupo {
    private mGrupo: Cl_mGrupo = new Cl_mGrupo();
    private vGrupo: I_vGrupo;
    private cPersona: Cl_cPersona;

    constructor(vistaGrupo: I_vGrupo, controladorPersona: Cl_cPersona) {
        this.vGrupo = vistaGrupo;
        this.cPersona = controladorPersona;

        this.vGrupo.onNuevaPersona(() => this.procesar1Persona());
    }

    private procesar1Persona() {
        this.cPersona.solicitarPersona((persona) => {
        if (persona !== null) {
            this.mGrupo.procesar(persona);
            this.mGrupo.agregarPersona(persona);
            this.vGrupo.reportar(
            this.mGrupo.promedio(),
            this.mGrupo.totalPersonas(),
            this.mGrupo.promedioPeso()
            );
        }
        });
    }
}