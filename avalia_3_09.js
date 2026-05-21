let salario = parseInt(prompt('Digite o seu salário:'))
let tempo = parseInt(prompt('Digite o seu tempo de empresa: (em anos)'))
let aumento;
let salarioNovo;


if(tempo > 5){
    aumento = salario*0.1
    salarioNovo = salario+aumento
}
else{
    aumento = salario*0.05
    salarioNovo = salario+aumento
}

console.log(`O seu antigo salário era de R$${salario}, mas após um aumento de R$${aumento}, ele foi para R$${salarioNovo}.`)
