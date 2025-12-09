import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Alumno } from './models/alumno';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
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

  ngOnInit(): void {
    console.log("datos = " + this.datos);
    console.log("alumnos= " + this.compis);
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

  public mediaEstudiantes(): void{
    console.log(this.alumnos.reduce((acum, al: Alumno) => acum + al.notaMedia) / this.alumnos.length);
  }

}
