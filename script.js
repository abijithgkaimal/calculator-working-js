function display(num){
    result.value += num
}

function clearAll(){
    result.value = ""
}

function del(){
 result.value = result.value.slice(0,-1)
}

function equalto(){
try{
    result.value = eval(result.value)

}catch (error){
  result.value= "ERROR"
  setTimeout(() => {
    result.value = ""
  },1000)
}
}
