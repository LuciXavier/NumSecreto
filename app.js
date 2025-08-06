
let nummax = 10;
let numSecreto = gerarNum();
let tentativa = 1;

let input = document.querySelector('.container__input');
input.max = nummax;


exibirTextoNaTela('h1', 'Jogo do Número Secreto');
exibirTextoNaTela('p', 'Escolha entre o número 1 e '+ nummax);

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}


function verificarChute(){
    let chute = document.querySelector('input').value;
   
    if(chute == numSecreto){
        exibirTextoNaTela('p', 'Parabéns! Você conseguiu descobrir na ' + tentativa + '° tentativa');
        document.getElementById('reiniciar').removeAttribute('disabled');
        
    }else{

        if(chute > numSecreto){
            exibirTextoNaTela('p', 'O número é menor, tente novamente');
        } else {
            exibirTextoNaTela('p', 'O número é maior, tente novamente');
        }

         tentativa++; 
         limparCampo();
    }
       
 } 

 function gerarNum() {
    return parseInt(Math.random() * nummax + 1);
    
}

function limparCampo(){
    chute = document.querySelector('input')
    chute.value = '';
}
        
function reiniciarJogo(){
    
    numSecreto = gerarNum();
    exibirTextoNaTela('h1', 'Jogo do Número Secreto');
    exibirTextoNaTela('p', 'Escolha entre o número 1 e '+ nummax);

}       
