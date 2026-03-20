export default class Cl_vGrupoBootstrap {
    lblPromedio;
    lblTotal;
    lblPromPeso;
    btNuevaPersona;
    constructor() {
        this.lblPromedio = document.getElementById("body_lblPromedio");
        this.lblTotal = document.getElementById("body_lblTotal");
        this.lblPromPeso = document.getElementById("body_lblPromPeso");
        this.btNuevaPersona = document.getElementById("body_btNuevaPersona");
    }
    onNuevaPersona(callback) {
        this.btNuevaPersona.onclick = callback;
    }
    reportar(promedio, total, promPeso) {
        this.lblPromedio.innerHTML = promedio.toString();
        this.lblTotal.innerHTML = total.toString();
        this.lblPromPeso.innerHTML = promPeso.toString();
    }
}
//# sourceMappingURL=Cl_vGrupoBootstrap.js.map