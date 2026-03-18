// DESAFIO FINAL //

const usuarios = [
  {id:1, nombre:"Ana", edad:20},
  {id:2, nombre:"Juan", edad:15},
  {id:3, nombre:"Pedro", edad:30}
];
function obtenerUsuarios(){
  return usuarios;
}
// 2. Obtener por ID
function obtenerUsuarioPorId(id){
  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].id === id) {
      return usuarios[i];
    }
  }
  return null;
}


// 3. Obtener mayores de edad
function obtenerMayores(){
  return usuarios.filter(function(usuario){
    return usuario.edad >= 18;
  });
}


// 4. Crear usuario
function crearUsuario(nombre, edad){
  const nuevoUsuario = {
    id: usuarios.length + 1,
    nombre: nombre,
    edad: edad
  };

  usuarios.push(nuevoUsuario);
  return nuevoUsuario;
}

// PRUEBAS CONSOLA //

console.log("Todos:");
console.log(obtenerUsuarios());

console.log("Por ID:");
console.log(obtenerUsuarioPorId(2));

console.log("Mayores:");
console.log(obtenerMayores());

console.log("Crear usuario:");
console.log(crearUsuario("Lucas", 22));

console.log("Lista actualizada:");
console.log(obtenerUsuarios());