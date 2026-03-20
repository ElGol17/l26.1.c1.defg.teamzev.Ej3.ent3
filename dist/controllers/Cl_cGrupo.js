import Cl_mGrupo from "../models/Cl_mGrupo.js";
import Cl_cPersona from "./Cl_cPersona.js";
export default class Cl_cGrupo {
    mGrupo = new Cl_mGrupo();
    vGrupo;
    cPersona;
    constructor(vistaGrupo, controladorPersona) {
        this.vGrupo = vistaGrupo;
        this.cPersona = controladorPersona;
        this.vGrupo.onNuevaPersona(() => this.procesar1Persona());
    }
    procesar1Persona() {
        this.cPersona.solicitarPersona((persona) => {
            if (persona !== null) {
                this.mGrupo.procesar(persona);
                this.mGrupo.agregarPersona(persona);
                this.vGrupo.reportar(this.mGrupo.promedio(), this.mGrupo.totalPersonas(), this.mGrupo.promedioPeso());
            }
        });
    }
}
//# sourceMappingURL=Cl_cGrupo.js.map