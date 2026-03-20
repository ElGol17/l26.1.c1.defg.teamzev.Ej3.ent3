import type { I_vPersona } from "../interfaces/I_vPersona.js";
export default class Cl_vPersonaBootstrap implements I_vPersona {
    private inEdad;
    private inPeso;
    private btCancelar;
    private btAceptar;
    private modal;
    constructor();
    get edad(): number;
    get peso(): number;
    mostrar(): void;
    ocultar(): void;
    onAceptar(callback: () => void): void;
    onCancelar(callback: () => void): void;
}
//# sourceMappingURL=Cl_vPersonaBootstrap.d.ts.map