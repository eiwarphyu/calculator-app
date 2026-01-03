let display = document.querySelector('.display');
let totalValue = '';

function countDigits(str) {
    return str.replace(/\D/g, '').length; 
    // /\D/ = NOT a digit (letters, symbols, operators, dots, spaces)
    // g = global. if you don't put g, it will remove only first non-digit.
    // /\d/ = any digit (0–9)
}

function append(value){                  //true or false
    if (countDigits(totalValue) >= 15 && /\d/.test(value)) {
        alert("Can't enter more than 15 digits");
        return;
    }

    totalValue += value;
    displayUpdate();
}
function clearAll(){
    totalValue = '';
    displayUpdate();
}
function deleteOne(){
    totalValue = String(totalValue);
    totalValue = totalValue.slice(0,-1);
    displayUpdate();
}
function calculate(){
    try{
        totalValue = eval(totalValue);
    }catch{
        totalValue = 'Error';
    }
    displayUpdate();
}
function displayUpdate(){
    display.innerHTML = totalValue;
}
