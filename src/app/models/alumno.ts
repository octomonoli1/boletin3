export class Alumno {
    
    constructor(
        private _nombre: string,
        private _apellidos: string,
        private _fecha_nacimiento: Date,
        private _notaT1: number,
        private _notaT2: number,
        private _notaT3: number
    ){};

    //Getters y setters
    get fecha_nacimiento(): Date { return this._fecha_nacimiento; }
    set fecha_nacimiento(value: Date) { this._fecha_nacimiento = value; }
    get apellidos(): string { return this._apellidos; }
    set apellidos(value: string) { this._apellidos = value; }
    public get nombre(): string { return this._nombre; }
    public set nombre(value: string) { this._nombre = value; }

    //Other methods
    get notaMedia(): number {return (this._notaT1 + this._notaT2 + this._notaT3)/3}

}
