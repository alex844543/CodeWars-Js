function whatListAmIOn(actions){
let g = 0 ; 
  let b = 0;
  
for(let i = 0 ; i < actions.length ; i++){
  
  if(actions[i][0] === 'b' || actions[i][0] === 'f' || actions[i][0] === 'k')
    b++
  else if (actions[i][0] === 'g' || actions[i][0] === 's' || actions[i][0] === 'n')
    g++
  }
  
  if(g > b){
    return 'nice'
  }else if(b>g){
    return 'naughty'
  }
  
  return 'naughty'

}
