const menorValor = 1
const maiorValor = 100
const numeroSecreto = gerarNumeroAleatório()
const elementoMenorValor = document.getElementById('menor-valor')
const elementoMaiorValor = document.getElementById('maior-valor')

function gerarNumeroAleatório() {
    return parseInt(Math.random() * maiorValor + 1)
    
}

console.log('Número Secreto:',numeroSecreto)

elementoMenorValor.innerHTML = menorValor
elementoMaiorValor.innerHTML = maiorValor