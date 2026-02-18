namespace PracticaTS {

  // CLASE PERSONA

  export class Persona {

    private _apellido: string;
    private _nombre: string;
    private _sexo: string;
    private _edad: number;
    private _altura: number;
    private _peso: number;

    constructor(apellido: string, nombre: string, sexo: string, edad: number, altura: number, peso: number) {
      this._apellido = apellido;
      this._nombre = nombre;
      this._sexo = sexo;
      this._edad = edad;
      this._altura = altura;
      this._peso = peso;
    }

    get apellido(): string {
      return this._apellido;
    }

    get nombre(): string {
      return this._nombre;
    }

    get sexo(): string {
      return this._sexo;
    }

    get edad(): number {
      return this._edad;
    }

    get altura(): number {
      return this._altura;
    }

    get peso(): number {
      return this._peso;
    }

    set apellido(apellido: string) {
      this._apellido = apellido;
    }

    set nombre(nombre: string) {
      this._nombre = nombre;
    }

    set sexo(sexo: string) {
      this._sexo = sexo;
    }

    set edad(edad: number) {
      this._edad = edad;
    }

    set altura(altura: number) {
      this._altura = altura;
    }

    set peso(peso: number) {
      this._peso = peso;
    }
  }

  // CLASE ESTUDIANTE

  export class Estudiante extends Persona {

    private _promocion: string;

    constructor(apellido: string, nombre: string, sexo: string, edad: number, altura: number, peso: number, promocion: string) {
      super(apellido, nombre, sexo, edad, altura, peso);
      this._promocion = promocion;
    }

    get promocion(): string {
      return this._promocion;
    }

    set promocion(promocion: string) {
      this._promocion = promocion;
    }
  }

  // CLASE CURSO

  export class Curso {

    private _materia: string;

    constructor(materia: string) {
      this._materia = materia;
    }

    get materia(): string {
      return this._materia;
    }

    set materia(materia: string) {
      this._materia = materia;
    }
  }

  // CLASE FORMADOR

  export class Formador extends Persona {

    private _listaDeCursos: Curso[];

    constructor(apellido: string, nombre: string, sexo: string, edad: number, altura: number, peso: number) {
      super(apellido, nombre, sexo, edad, altura, peso);
      this._listaDeCursos = [];
    }

    get listaDeCursos(): Curso[] {
      return this._listaDeCursos;
    }

    set listaDeCursos(lista: Curso[]) {
      this._listaDeCursos = lista;
    }

    aniadirCurso(curso: Curso): void {
      this._listaDeCursos.push(curso);
    }

    mostrarListaDeCursos(): void {
      for (let curso of this._listaDeCursos) {
        console.log("- " + curso.materia);
      }
    }

    mostrar(): void {
      console.log("Yo, " + this.nombre + " " + this.apellido + ", enseño cursos de:");
      this.mostrarListaDeCursos();
    }
  }

}


// INSTANCIA FINAL


let curso1 = new PracticaTS.Curso("Java");
let curso2 = new PracticaTS.Curso("JavaScript");

let formador = new PracticaTS.Formador("Toledano", "Marcos", "Masculino", 23, 1.75, 80);

formador.aniadirCurso(curso1);
formador.aniadirCurso(curso2);

formador.mostrar();