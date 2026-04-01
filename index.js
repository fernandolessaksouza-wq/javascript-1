const livros =  require('./listaLivros');

let maisBarato = 0;

for (let atual = 0; atual < livros.length; atual++) {
    if (livros[atual].preco < livros[maisBarato].preco) {
    maisBarato = atual
    }
}

console.log (`O jogo feito por Fernando custa ${livros[maisBarato].
preco} e o seu nome é ${livros[maisBarato].titulo}`) 