//1

function formatearNombre(nombre) {
  let primera = nombre.charAt(0).toUpperCase();
  let resto = nombre.slice(1).toLowerCase();
  return primera + resto;
}

console.log(formatearNombre("JUAN"));   // "Juan"
console.log(formatearNombre("mARIA")); 


//2

function contarLetras(texto) {
  let sinEspacios = texto.replaceAll(" ", "");
  return sinEspacios.length;
}

console.log(contarLetras("Soy dobro santi"))

//3

function maximo(a, b, c) {
  let mayor = a;

  if (b > mayor) {
    mayor = b;
  }

  if (c > mayor) {
    mayor = c;
  }

  return mayor;
}

console.log(maximo(10, 11, 7))

//4


  function validarPassword(password) {
  let tieneNumero = false;
  for (let i = 0; i < password.length; i++) {
    if (!isNaN(password[i]) && password[i] !== " ") {
      tieneNumero = true;
    }
  }

if (password.length > 7 && tieneNumero)
  {
  return false;
  }
  else{
    return true;
  }
}

console.log(validarPassword("Santiago"));

//PARTE 2   
//1

function sumarArray(numeros){
  let acumulador = 0;
for (let i = 0; i < numeros.length; i++)
{
acumulador += numeros[i];
}
return acumulador;
}

console.log(sumarArray([1,2,3,4,5,6,1,2,3,4,5,6]))

//2

function mayorArray (numeros)
{
  let mayor = 0;

  for (let i = 0; i < numeros.length; i++)
{
if (mayor < numeros[i]){
mayor = numeros[i];
}
}
return mayor;
}

console.log(mayorArray([1,65,2,4,7,9,556,43]))

//3

function paresArray (numeros)
{
  let pares = [];

  for (let i = 0; i < numeros.length; i++)
{
 if (numeros[i] % 2 === 0) {
      pares.push(numeros[i]);
    }
}
return pares;
}

console.log (paresArray([1.343423,34234325,687,9,54,3,76,4,3,2465]))

//Parte 3    

const usuario = {
  nombre: "Ana",
  edad: 20,
  activo: false
};

const productos = [
  {nombre:"Mouse", precio:10},
  {nombre:"Teclado", precio:25},
  {nombre:"Monitor", precio:200}
];

//1

function descripcionUsuario (usuario)
{
 console.log (usuario.nombre + " tiene " + usuario.edad + " años")
}

console.log (descripcionUsuario(usuario))


//2

function activarUsuario (usuario)
{
  usuario.activo = true;
  return usuario;
}


console.log(activarUsuario(usuario))

//3

function precioTotal (productos)
{
 let total = 0

 for (let i = 0; i < productos.length; i++)
{
total += productos[i].precio 
}
return total;
}

console.log(precioTotal(productos))

//PARTE 4

const usuarios = [
{nombre:"Ana", edad:17},
{nombre:"Juan", edad:25},
{nombre:"Pedro", edad:30}]

//1

function crearArray(usuarios){
let solonombres = usuarios.map(function(usuario){
  return usuario.nombre;
});
return solonombres;
}
console.log(crearArray(usuarios))

//2
function usuariosMayores(usuarios){
  return usuarios.filter(function(usuario){
    return usuario.edad >= 18;
  });
}
console.log(usuariosMayores(usuarios))

//3
function sumaEdades(usuarios){
  return usuarios.reduce(function(total, usuario){
    return total + usuario.edad;
  },0);
}
console.log(sumaEdades(usuarios))

//PARTE 5

const producto = {
  nombre: "Notebook",
  precio: 1000
};

//1
const { nombre, precio } = producto;

console.log(nombre);
console.log(precio);

//2
const productoConStock = {
  ...producto,
  stock: 5
};

console.log(productoConStock);

//PARTE 6
// 16
console.log("Ejercicio 16")
function buscarProducto(productos, nombre){
  for (let i = 0; i < productos.length; i++) {
    if (productos[i].nombre === nombre) {
      return productos[i];
    }
  }
  return null;
}
console.log(buscarProducto(productos, "Monitor"));

// 17
console.log("Ejercicio 17")
function productosCaros(productos){
  return productos.filter(function(producto){
    return producto.precio > 50;
  });
}
console.log(productosCaros(productos));

// 18
console.log("Ejercicio 18")
function promedio(numeros){
  let suma = 0;

  for (let i = 0; i < numeros.length; i++) {
    suma += numeros[i];
  }

  return suma / numeros.length;
}
console.log(promedio([10,8,6,9]));

