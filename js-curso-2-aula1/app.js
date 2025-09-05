let numeroAleatorio = gerarNumero();
let tentativas = 1;


// Recebe 2 paramentros, 
function exibirTexto(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

function gerarNumero(){
    return parseInt(Math.random() * 10 + 1);   
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo(){
    
}

function verificarChute(){
    let chute = document.querySelector('input').value;
    if(numeroAleatorio == chute){
        let resposta = document.getElementById('resposta');
        resposta.innerHTML = 'Acertou ' + tentativas;
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else {
        let resposta = document.getElementById('resposta');
        resposta.innerHTML = 'Errou';
        tentativas++
        limparCampo()
    }
    console.log(numeroAleatorio);
}

exibirTexto('h1', 'Jogo insano');
exibirTexto('p', 'Esse é um jogo insano');
