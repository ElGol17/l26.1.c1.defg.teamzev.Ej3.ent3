export default class Cl_mPersona {
    _edad;
    _peso;
    constructor({ edad, peso }) {
        this._edad = edad;
        this._peso = peso;
    }
    get edad() {
        return this._edad;
    }
    set edad(valor) {
        this._edad = +valor;
    }
    set peso(peso) {
        this._peso = +peso;
    }
    get peso() {
        return this._peso;
    }
}
//# sourceMappingURL=Cl_mPersona.js.map