const fs = require('node:fs');

function callback(err){
    if(err){
        console.error('Sucedio un error al escribir en el archivo', err);
        return;
    }
    console.log('Terminé de escribir en el archivo');

    fs.readFile('archivo.txt', 'utf8', (err, data) =>{
        if(err){
            console.error('Sucedio un error al leer el archivo', err);
            return;
        }

        console.log(data);
    });
}

console.log('Paso1');
fs.writeFile('archivo.txt', 'Hola mundo! estoy escribiendo en mi archivo de manera asincrona', callback);
