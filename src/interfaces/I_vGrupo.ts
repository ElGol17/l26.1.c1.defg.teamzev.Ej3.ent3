export interface I_vGrupo {
    onNuevaPersona(callback: () => void): void;
    reportar(promedio: number, total: number, peso: number): void;
}