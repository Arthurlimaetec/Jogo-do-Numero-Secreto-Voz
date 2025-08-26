function verificacaoChute(){
    const numero = +chute

    if (chuteInvalido(numero)) {
        elementoChute.innerHTML += '<div>Valor Inválido</div>'
        return
    }

    if (maiorOuMenor(numero)){
        elementoChute.innerHTML += `
        <div>Valor inválido: Fala um numero entre ${menorValor} e ${maiorValor}</div>`
        return
    }

    if(numero === numeroSecreto) {
        document.body.innerHTML = `
        <h2>Você Acertou!</h2>
        <h3>O Numero Secreto era ${numeroSecreto}</h3>
        <button id="jogar-novamente" class="btn-jogar">Jogar novamente</button>
        `
    } else if (numero > numeroSecreto){
        elementoChute.innerHTML += `<div>O número secreto é menor <i class="fa-solid fa-down-long"></i></div>`
    } else {
        elementoChute.innerHTML += `<div>O número secreto é maior <i class="fa-solid fa-arrow-up-long"></i></div>`
    }
}

function chuteInvalido(numero) {
    return Number.isNaN(numero)
}

function maiorOuMenor(numero){
    return numero > maiorValor || numero < menorValor
}

recognition.addEventListener('end', () => recognition.start())

document.body.addEventListener('click', e=> {
    if(e.target.id == 'jogar-novamente'){
        window.location.reload()
    }
})