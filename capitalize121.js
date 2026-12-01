function capitalize(string, indices) {

let arr = string.split("")
for(let i = 0 ; i<indices.length ; i++){
  if (arr[indices[i]] !== undefined)
  arr[indices[i]] = arr[indices[i]].toUpperCase()
}

  return arr.join("") 

}
