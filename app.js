'use strict'

const botaoCadastrar = document.getElementById('cadastrar')

function cadastrarFoto(){
    const caixaFoto = document.getElementById ('foto')
    const galeria = document.getElementById('galeria')

    const novaImagem = document.createElement('img')
    novaImagem.src = caixaFoto.value //ele vai procurar o valor que a pessoa digitar no input
    
    galeria.append (novaImagem)

}


botaoCadastrar.addEventListener('click', cadastrarFoto)