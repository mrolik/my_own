function pow (x, y){
  var result = 1;
  for (let i = 0; i < y; i++) {
        result = result * x;
    }

    return result;
}
console.log(pow(2, 2));

  