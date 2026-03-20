import Cl_mPersona from "./Cl_mPersona.js";
export default class Cl_mGrupo {
    personas = [];
    _totalPeso = 0;
    agregarPersona(p) {
        this.personas.push(p);
    }
    promedio() {
        if (this.personas.length === 0)
            return 0;
        const suma = this.personas.reduce((acc, p) => acc + p.edad, 0);
        return Math.round(suma / this.personas.length);
    }
    totalPersonas() {
        return this.personas.length;
    }
    promedioPeso() {
        if (this.personas.length === 0) {
            return 0;
        }
        else {
            return this._totalPeso / this.personas.length;
        }
    }
    procesar(p) {
        this._totalPeso += p.peso;
    }
}
//# sourceMappingURL=Cl_mGrupo.js.map