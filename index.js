const inputBox = document.getElementById("inputBox");
const toFarenheit = document.getElementById("toFarenheit");
const toCelsius = document.getElementById("toCelsius");
const myButton = document.getElementById("myButton");
const result = document.getElementById("result");
let temp;

function convert(){

    if(toFarenheit.checked){
        temp = Number(inputBox.value);
        temp = temp * 9 / 5 + 32;
        result.textContent = `${temp}°F`;
    }
    else if(toCelsius.checked){
        temp = Number(inputBox.value);
        temp = (temp - 32) * (5/9);
        result.textContent = `${temp}°C`;

    }
    else{
        result.textContent = "Please Select a Unit";
    }

}