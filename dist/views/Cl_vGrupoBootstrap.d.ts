import type { I_vGrupo } from "../interfaces/I_vGrupo.js";
export default class Cl_vGrupoBootstrap implements I_vGrupo {
    private lblPromedio;
    private lblTotal;
    private lblPromPeso;
    private btNuevaPersona;
    constructor();
    onNuevaPersona(callback: () => void): void;
    reportar(promedio: number, total: number, promPeso: number): void;
}
//# sourceMappingURL=Cl_vGrupoBootstrap.d.ts.map