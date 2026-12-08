var countSheep = function (num){

let n = num
let arr = []
while(n>0){
  arr.push(String(n) + " " + 'sheep...' )
  n--
}
  
  return arr.reverse().join("")



}
