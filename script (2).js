console.log("log")
console.info("info")
console.log("warn")
console.log("error")
console.assert("assert" != false)
console.assert("assert" == false)

console.time("forLoop")

for(let i = 0; i<500; i++){
  console.log(233)
}
console.timeEnd("forLoop")
console.time("whileLoop")

let i = 0;
while(i < 500){
  console.log(233)
  i++;
}
console.timeEnd("whileLoop")
console.time("whileloop")