
function operate(x, y, operation, callback) {
  let result;
  
  switch(operation) {
    case 'add':
      result = x + y;
      break;
    case 'substract':
      result = x - y;
      break;
    case 'multiply':
      result = x * y;
      break;
    case 'divide':
      result = x / y;
      break;
  }
  
  callback(result);
}

function callback(result) { console.log(result) }

operate(10, 5, 'add', callback)