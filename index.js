function insertDisplay(value){
  document.querySelector('#display').value += value; 
}

function clean(){
    document.querySelector('#display').value= '';
}

function deleteNumber(){
    const display = document.querySelector('#display');
    display.value = display.value.slice(0, -1)
}

function result(){
    const display = document.querySelector('#display');
    try{
        display.value = eval(display.value);
    }catch{
        display.value = 'Error';
    }
}