const fs = require('node:fs');
console.log('Empezamos a escribir en nuestro archivo de texto');
fs.writeFileSync('archivo.txt', 'Hola mundo! estoy escribiendo mi primer archivo con node.js');
console.log('Terminando de escribir mi archivo');
console.log('empezando a leer el archivo');
const data = fs.readFileSync('archivo.txt', 'utf8');
console.log('Este es el resultado de la lectura del archivo');
console.log(data);
