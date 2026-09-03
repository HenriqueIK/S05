let numero = 42;
let texto = "Olá";

console.log(typeof numero === "number");
console.log(typeof numero === typeof texto);

let pessoa = {
    nome: "João",
    idade: 30,
    profissao: "engenheiro"
};

console.log(pessoa.nome);
console.log(pessoa["nome"]);
let chave = "nome";
console.log(pessoa[chave]);

for (let chave in pessoa){
    console.log(chave + ": " + pessoa[chave]);
}