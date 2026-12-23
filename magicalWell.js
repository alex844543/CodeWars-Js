function magicalWell(a, b, n) {

  let ans = 0
  
  for(let i = 0 ; i<n ; i++){
    let ai = a*b
    ans+=ai
    a+=1
    b+=1
  }
  
  return ans
  
  
  
}
