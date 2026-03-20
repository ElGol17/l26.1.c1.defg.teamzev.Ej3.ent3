export default class Cl_vPersonaBootstrap {
    inEdad;
    inPeso;
    btCancelar;
    btAceptar;
    modal;
    constructor() {
        this.inEdad = document.getElementById("persona_inEdad");
        this.inPeso = document.getElementById("persona_inPeso");
        this.btCancelar = document.getElementById("persona_btCancelar");
        this.btAceptar = document.getElementById("persona_btAceptar");
        const elementoModal = document.getElementById("persona");
        this.modal = new bootstrap.Modal(elementoModal);
    }
    get edad() {
        return +this.inEdad.value;
    }
    get peso() {
        return +this.inPeso.value;
    }
    mostrar() {
        this.inEdad.value = "";
        this.modal.show();
    }
    ocultar() {
        this.modal.hide();
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
}
//# sourceMappingURL=Cl_vPersonaBootstrap.js.map