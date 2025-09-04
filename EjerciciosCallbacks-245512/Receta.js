function cortarIngredientes(ingredientes, callback) {
  setTimeout(() => {
    console.log(`cortando .... ${ingredientes}`);
    callback();
  }, 3000)
}

function cocinar(accion, callback) {
  setTimeout(() => {
    console.log(`cocinado... ${accion}`);
    callback();
  }, 4000)
}

function servirPlato(plato) {
  console.log(`¡Listo! el plato: ${plato} esta servido`)
}

function prepararReceta(plato, callback) {
  cortarIngredientes('vegetales', () => {
    cocinar('saltear', () => {
      cortarIngredientes('pollo', () => {
        cocinar('freir', () => {
          cocinar('mezclar todo', () => {
            servirPlato(plato);
            callback();
          })
        })
      })
    })
  })
}
prepararReceta('Pollo frito', () => {
  console.log('receta completa');
})