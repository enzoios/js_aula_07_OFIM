let numero1 = document.getElementById("n1")
let numero2 = document.getElementById("n2")

const textoDoResultado = document.getElementById("resultado")

function somar() {
    const resultado = Number(numero1.value) + Number(numero2.value);
    console.log(resultado)

    textoDoResultado.innerText = resultado;
}