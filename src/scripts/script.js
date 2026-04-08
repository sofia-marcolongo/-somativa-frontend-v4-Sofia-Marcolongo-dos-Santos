const saudacao = document.querySelector('#status-oficina')
const bannerCor = document.getElementById('banner-esportivo');
const tempoReal = document.getElementById("km-viagem");
const previewTexto = document.getElementById("preview-texto");
const listaInteressados = document.getElementById("btn-interessado", "modelo-carro", "lista-carros");
const contador = document.getElementById("contador");
const tenhoInteresse = document.getElementById('btn-interessado');
const texto = document.getElementById("text");
const listarCarros = document.getElementById("lista-carros");


const agora = new Date()
const hora = agora.getHours()

if (hora >= 1 && hora < 12){
    saudacao.textContent = "Pé na estrada, bom dia!!"
}
else if (hora >= 12 && hora <= 18){
    saudacao.textContent = "Tarde perfeita para um test-drive!"
}
else if (hora >= 18 && hora <= 24){
    saudacao.textContent = "Oficina fechada, boa noite!"
}else {
    saudacao.textContent = "A hora do seu computador está com erro!"
}

// ___________________________________________________


bannerCor.addEventListener('mouseover', () =>{
    bannerCor.style.background = "#c0392b";
    bannerCor.style.texto = "f1c40f";
});

bannerCor.addEventListener('mouseout', () =>{
    bannerCor.style.background = "#ecf0f1";
});

//____________________________________________________ TERMINAR


tempoReal.addEventListener("input", () => {
  previewTexto.textContent = "Digitando: " + "tempoReal.value / 12" ;
});


//_____________________________________________________


tenhoInteresse.addEventListener("click", () => {
    tenhoInteresse.style.background = "#40c84b";
}
if (value == "Fusca" ){
    tenhoInteresse.textContent = "Relíquia encontrada!"
}
);


//______________________________________________________

const btnReset = document.createElement("button");
btnReset.textContent = "";

function resetarTudo() {
  listarCarros = "";
  texto.value = "";
  previewTexto.textContent = "Digitando: ...";
}

btnReset.addEventListener("click", resetarTudo);