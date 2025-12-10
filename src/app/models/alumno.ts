export class Alumno {
    
    constructor(
        private _nombre: string,
        private _apellidos: string,
        private _fecha_nacimiento: Date,
        private _notas: number[] = []
    ){};

    //Getters y setters
    get fecha_nacimiento(): Date { return this._fecha_nacimiento; }
    set fecha_nacimiento(value: Date) { this._fecha_nacimiento = value; }
    get apellidos(): string { return this._apellidos; }
    get notas(): number[] { return this._notas; }

    set apellidos(value: string) { this._apellidos = value; }
    get nombre(): string { return this._nombre; }
    set nombre(value: string) { this._nombre = value; }
    set notas(value: number[]) { this._notas = value; }


    //Other methods
    get notaMedia(): number {
        return this._notas.reduce((acum, n) => acum+n)/this._notas.length; 
    }

}
