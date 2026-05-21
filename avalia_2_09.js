let idade = parseInt(prompt('Digite a sua idade:'))
let certificado = prompt('Você possui certificação? (sim/não)').toLowerCase()

if(certificado != 'sim' || certificado != 'não'){
    alert('Responda apenas sim ou não, por favor.')
}
else{
if(idade >= 18){ 
    if(certificado == 'sim'){
        alert('Você possui qualificação para entrar na área automatizada de maquinas pesadas.')
    }
    else{
        alert('Você não possui qualificação para entrar na área automatizada de maquinas pesadas devido a falta de certificação de segurança.')
    }
}
else{
    if(certificado == 'sim'){
        alert('Você não possui qualificação para entrar na área automatizada de maquinas pesadas devido a sua idade (menor de 18 anos).')
    }
    else{
        alert('Você não possui qualificação para entrar na área automatizada de maquinas pesadas devido a sua idade (menor de 18 anos) e a falta de certificação de segurança.')
    }
}
}