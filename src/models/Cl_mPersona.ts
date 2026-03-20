export default class Cl_mPersona {
    private _edad: number;
    private _peso: number;

    constructor({ edad, peso }: { edad: number; peso: number }) {
        this._edad = edad;
        this._peso = peso;
    }
    get edad(): number {
        return this._edad;
    }

    set edad(valor: number) {
        this._edad = +valor;
    }
    set peso(peso: number) {
        this._peso = +peso;
    }
    get peso(): number {
        return this._peso;
    }
    }