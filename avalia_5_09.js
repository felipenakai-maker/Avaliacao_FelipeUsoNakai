let qtdPecas;
let media;
let i;
let soma = 0;

for(i = 1; i < 6; i++){
    qtdPecas = parseInt(prompt('Digite a quantidade de produtos do dia:'));
    soma += qtdPecas;
    if(i == 5){
        break
    }
}

media = soma/i;

alert(`A quantidade de peças no total foi de ${soma} e a média diária foi de ${media}.`);