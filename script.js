let mudou = false;

function mudarCor() {
    if(mudou === false) {
        document.body.style.backgroundColor = "#444"
        mudou = true; // alterando o valor da variável mudou para true
    } else {
        document.body.style.backgroundColor = "white"
        mudou = false;
    }
}


