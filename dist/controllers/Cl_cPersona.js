import Cl_mPersona from "../models/Cl_mPersona.js";
export default class Cl_cPersona {
    vista;
    callback;
    constructor(vista) {
        this.vista = vista;
        this.vista.onCancelar(() => this.btCancelarOnClick());
        this.vista.onAceptar(() => this.btAceptarOnClick());
    }
    solicitarPersona(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        this.callback(new Cl_mPersona({ edad: this.vista.edad, peso: this.vista.peso }));
        this.vista.ocultar();
    }
}
//# sourceMappingURL=Cl_cPersona.js.map