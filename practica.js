var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var PracticaTS;
(function (PracticaTS) {
    // CLASE PERSONA
    var Persona = /** @class */ (function () {
        function Persona(apellido, nombre, sexo, edad, altura, peso) {
            this._apellido = apellido;
            this._nombre = nombre;
            this._sexo = sexo;
            this._edad = edad;
            this._altura = altura;
            this._peso = peso;
        }
        Object.defineProperty(Persona.prototype, "apellido", {
            get: function () {
                return this._apellido;
            },
            set: function (apellido) {
                this._apellido = apellido;
            },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(Persona.prototype, "nombre", {
            get: function () {
                return this._nombre;
            },
            set: function (nombre) {
                this._nombre = nombre;
            },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(Persona.prototype, "sexo", {
            get: function () {
                return this._sexo;
            },
            set: function (sexo) {
                this._sexo = sexo;
            },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(Persona.prototype, "edad", {
            get: function () {
                return this._edad;
            },
            set: function (edad) {
                this._edad = edad;
            },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(Persona.prototype, "altura", {
            get: function () {
                return this._altura;
            },
            set: function (altura) {
                this._altura = altura;
            },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(Persona.prototype, "peso", {
            get: function () {
                return this._peso;
            },
            set: function (peso) {
                this._peso = peso;
            },
            enumerable: false,
            configurable: true
        });
        return Persona;
    }());
    PracticaTS.Persona = Persona;
    // CLASE ESTUDIANTE
    var Estudiante = /** @class */ (function (_super) {
        __extends(Estudiante, _super);
        function Estudiante(apellido, nombre, sexo, edad, altura, peso, promocion) {
            var _this = _super.call(this, apellido, nombre, sexo, edad, altura, peso) || this;
            _this._promocion = promocion;
            return _this;
        }
        Object.defineProperty(Estudiante.prototype, "promocion", {
            get: function () {
                return this._promocion;
            },
            set: function (promocion) {
                this._promocion = promocion;
            },
            enumerable: false,
            configurable: true
        });
        return Estudiante;
    }(Persona));
    PracticaTS.Estudiante = Estudiante;
    // CLASE CURSO
    var Curso = /** @class */ (function () {
        function Curso(materia) {
            this._materia = materia;
        }
        Object.defineProperty(Curso.prototype, "materia", {
            get: function () {
                return this._materia;
            },
            set: function (materia) {
                this._materia = materia;
            },
            enumerable: false,
            configurable: true
        });
        return Curso;
    }());
    PracticaTS.Curso = Curso;
    // CLASE FORMADOR
    var Formador = /** @class */ (function (_super) {
        __extends(Formador, _super);
        function Formador(apellido, nombre, sexo, edad, altura, peso) {
            var _this = _super.call(this, apellido, nombre, sexo, edad, altura, peso) || this;
            _this._listaDeCursos = [];
            return _this;
        }
        Object.defineProperty(Formador.prototype, "listaDeCursos", {
            get: function () {
                return this._listaDeCursos;
            },
            set: function (lista) {
                this._listaDeCursos = lista;
            },
            enumerable: false,
            configurable: true
        });
        Formador.prototype.aniadirCurso = function (curso) {
            this._listaDeCursos.push(curso);
        };
        Formador.prototype.mostrarListaDeCursos = function () {
            for (var _i = 0, _a = this._listaDeCursos; _i < _a.length; _i++) {
                var curso = _a[_i];
                console.log("- " + curso.materia);
            }
        };
        Formador.prototype.mostrar = function () {
            console.log("Yo, " + this.nombre + " " + this.apellido + ", enseño cursos de:");
            this.mostrarListaDeCursos();
        };
        return Formador;
    }(Persona));
    PracticaTS.Formador = Formador;
})(PracticaTS || (PracticaTS = {}));
// INSTANCIA FINAL
var curso1 = new PracticaTS.Curso("Java");
var curso2 = new PracticaTS.Curso("JavaScript");
var formador = new PracticaTS.Formador("Toledano", "Marcos", "Masculino", 23, 1.75, 80);
formador.aniadirCurso(curso1);
formador.aniadirCurso(curso2);
formador.mostrar();
