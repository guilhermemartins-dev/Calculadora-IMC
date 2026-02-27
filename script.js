function calcular () {
    let peso = document.getElementById ("peso").value;
    let altura = document.getElementById ("altura").value;

    let imc = peso / (altura * altura);
    let mensagem = "";

    if (imc <18.5) {
        mensagem ="Você está abaixo do peso";
    } else if (imc <25) {
        mensagem = "Você está em um peso adequado";
    } else if (imc <30) {
        mensagem = "Você está um pouco acima do peso adequado";
    } else {
        mensagem = "Você está obeso";
    }

    document.getElementById("resultado").innerText=
    "IMC: " + imc.toFixed(2) + " - " + mensagem;
}