let produto = prompt('Digite o seu produto:')
let qtdAtual = parseInt(prompt('Digite a quantidade atual:'))
let qtdMinima = parseInt(prompt('Digite a quantidade mínima'))

let qtdCompras = qtdMinima - qtdAtual

alert(`Seu produto (${produto}), possui uma quantidade atual de ${qtdAtual} e para atingir a quantidade mínima ${qtdMinima}, será necessário comprar mais ${qtdCompras} ${produto}.`)