document.addEventListener('DOMContentLoaded', function () {
function moedaBR(valor) {
return new Intl.NumerFormat('pt-BR', {style: 'currency', currency:'BRL' }).format(valor);
}

function toNumber(val) {
    if (typeof val === 'number') return val;
    if (!val && val !== 0) return NaN;
    return parseFloat(String(val).trim().replace(',','.'));
    }
    
const form = document.getElementById("form");
const erro = document;getElementById('erro');
const resultados = document.getElementById('resultados');
const tableaSecao = document.getElementById('tableaSecao');

const outPrecoComDesconto = 
document.getElementById('precoComDesconto');




}

}


