var x,y,z;
x = 5;
y = 6;
z = x + y;

console.log(z)

function exemploLet(){
    let x = 10;

    console.log(x); // saida = 10

    if (true) {
        let x = 20;
        console.log(x); // saida = 20
    }

    console.log(x);
}

exemploLet(); 

// Numeros

let inteiro = 10;
let decimal = 10.5;
console.log(typeof inteiro);

console.log(Math.pow(2,3));
console.log(Math.sqrt(16));

// Texto

let nome = "Henrique";
let saudacao = "Olá" + nome + "!";

let mensagem = "Bem Vindo"
mensagem += "ao JavaScript";
console.log(mensagem);

let texto = "JavaScript";
console.log(texto.length);

// Inserindo frutas

let frutas = [];
frutas.push("Laranja");
frutas.pop();
frutas.push("Laranja", "Maça", "Banana");

let tamanho = frutas.length;

console.log(frutas);
console.log(tamanho);

console.log(frutas[2]); // Passa pela fruta na posição 2

frutas.forEach(fruta => console.log(fruta)); // Passa por todas as frutas

let idade = 15;
if (idade >= 18){
    console.log("Maior de idade");
} else {
    console.log("Menor de idade");
}

let nota = 85;

if(nota >= 90 && idade == 18){
    console.log("Aprovado com escelencia");
}else if(nota >=70){
    console.log("Aprovado");
}else{
    console.log("Reprovado")
}

for (let i = 0; i < 5; i++){
    console.log("Iteração " + i)
}

let cores = ["Vermelho", "Verde", "Azul"];

for(let i = 0; i < cores.length; i++){
    console.log("Iteracao" + i)
}