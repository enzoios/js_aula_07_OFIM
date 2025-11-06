let mensagem = document.getElementById("mensagem")

function compararSenha() {
    let senha1 = document.getElementById("senha1").value;
    let senha2 = document.getElementById("senha2").value;
    

    if (senha1 === "" || senha2 === "") {
        mensagem.innerText = "O campo de senha está vazio 😴🥱😴"
        mensagem.style.color = "red"
    } else if(senha1 === senha2) {
        mensagem.innerText = "✅ Senha confirmada com sucesso ✅"
        mensagem.style.color = "green"
    } else {
        mensagem.innerText = "As senhas estão incorretas, verifique novamente!";
        mensagem.style.color = "greenyellow";
    }
}