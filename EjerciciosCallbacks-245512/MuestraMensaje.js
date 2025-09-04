function showMessage(callback) {
  setTimeout(() => {
    callback('Mensaje mostrado después de 3 segundos')
  }, 3000)
}

const callback = (mensaje) => { console.log(mensaje) }

showMessage(callback)