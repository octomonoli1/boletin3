import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Alumno } from './models/alumno';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

//Todo componente que implementa oninit
//debe definir un metodo llamado ngOnInit que se ejecuta nada mas cargar la pagina
//seria lo equivcalente al window.onload de temas anteriores (js y ts nativo)
export class App implements OnInit{

  protected readonly title = signal('boletin3');
  public datos: number[] = [1,7,8,3,4,9];
  public compis: string[] = ["Juan de la palmilla", "Jesus", "Alberto", "Andres", "Antonio de triana", "Amanda", "Pedro", "Enrique"];
  public alumnos: Alumno[] = [];
  public opt: string = "";
  public mensaje: string = "";

  ngOnInit(): void {
    console.log("datos = " + this.datos);
    console.log("alumnos= " + this.compis);
    const pepito: Alumno = new Alumno("Pepito","Martin Gonzalez", new Date, [9,2,1]);
    const paquita: Alumno = new Alumno("Paquita","Santos Roldan", new Date, [5,9,5]);
    const juana: Alumno = new Alumno("Juana","Lopez Ruiz", new Date, [9,8,9]);
    const antonio: Alumno = new Alumno("Antonio","Guerrero Sanchez", new Date, [8,2,6]);
    this.alumnos.push(pepito, paquita, juana, antonio);
  }

  public dobleDatos(): void{
    console.log(this.datos.map(n => n*2));
  }

  public mayorCinco(): void{
    console.log(this.datos.filter(n => n>=5));
  }

  public ordena(flag: boolean): void{
    if(flag){
      console.log(this.datos.sort()); //Por defecto
      // console.log(this.datos.sort(a,b => a-b));
    }else{
      console.log(this.datos.sort((a,b) => b-a));
    }
  }

  public muestraAlumnosMayusculayA(): void{
    console.log(this.compis
      .map(a => a.toUpperCase())
      .filter(a => a.startsWith("A")));
  }

  public mediaDatos(): void{
    console.log((this.datos.reduce((acum, n) => acum + n) / this.datos.length).toFixed(2));
  }

  public aplicaPorcentaje(precios: number[], porcentaje: number): void{
    console.log(precios.map(p=> p*(1-porcentaje/100)));
  }

  public mostrarEstadisticas(): void{
    let notasTotales = this.notasByAlumnos();
    console.log(notasTotales);

    switch(this.opt){
      case 'a': 
        //Mostrar la moda
        this.mostrar_moda(notasTotales);
        break;
      case 'b': 
        //Mostrar la media
        this.mostrar_media(notasTotales);
        break;
      case 'c': 
        //Mostrar media aprobados
        this.media_aprobados(notasTotales);
        break;
      case 'd': 
        //Mostrar nota maxima mayores al 2000
        this.nota_maxima_anyo(2000);
        break;
      default:
        console.error("Opcion no encontrada");
        break;
    }
  }

  //Metodos de uso interno, no accesibles desde fuera de la clase
  public notasByAlumnos(): number[] {
    return this.alumnos.flatMap(alumno => alumno.notas);
  }

  private mostrar_media(notasTotales: number[]): void{
    this.mensaje = "La nota media es: " + 
          notasTotales.reduce((acum, n) => acum + n) / notasTotales.length;
  }

  private mostrar_moda(notasTotales: number[]){
    let recuentoNotas: Map<number, number> =  new Map();
    let valorMaximo: number = 0;
    let claveMaxima: number = 0;
    for(let n of notasTotales){
      recuentoNotas.set(n, (recuentoNotas.get(n) || 0) + 1);
    }

    for(let [k,v] of recuentoNotas){
      if(v > valorMaximo){
        valorMaximo = v;
        claveMaxima = k;
      }
    }

    this.mensaje = "La moda es: " + claveMaxima;

  }

  private media_aprobados(notasTotales: number[]): void{
    this.mensaje = "La nota media es: " + notasTotales
      .filter(n=>n>5)
      .reduce((acum, n) => acum + n) / (notasTotales.filter(n=>n>5)).length;
  }


  private nota_maxima_anyo(year: number): void{
    this.mensaje = "La nota maxima de los alumnos mayores al 2000 es : " + this.alumnos.filter(a => a.fecha_nacimiento.getFullYear() > year)
      .flatMap(a => a.notas)
      .reduce((max, n) => n > max? n : max);
  }

}
