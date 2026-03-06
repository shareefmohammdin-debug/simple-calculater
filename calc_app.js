// if display.length > 13 font-size = 30px 

let display = document.getElementById('change')

function updateFontSize() {
    const length = display.value.length ;
    if(length > 15){
        display.style.fontSize = "20px"
    }else if(length > 10){
        display.style.fontSize = "30px"
    }else{
        display.style.fontSize = "45px"
    }
}
updateFontSize()