function evil(n) {
let binary = n.toString(2)
let count = 0 

for(let n of binary){
  if(n =='1'){
    count++
  }
}
  
  return count%2 != 0 ? "It's Odious!" : "It's Evil!" ; 



}
