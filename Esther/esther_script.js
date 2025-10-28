const pessoa1 = {
    nome: "Eduarda Gonçalves",
    data_nascimento: "2002-06-12",
    naturalidade: "Mongaguá, SP",
    endereco: "Rua Borboletas Psicodélicas, 45 - Mongaguá - SP",
    telefone: "(13) 99122-3344",
    email: "dudagoncalves002@email.com",
    parentesco: "Amiga"
};

const pessoa2 = {
    nome: "Lucas Rodrigues",
    data_nascimento: "1997-04-08",
    naturalidade: "Santos, SP",
    endereco: "Avenida Alecrim Dourado, 280 - Santos - SP",
    telefone: "(13) 99788-6611",
    email: "lucas.rodrigues@email.com",
    parentesco: "Irmão"
};

const pessoa3 = {
    nome: "Maisa Almeida",
    data_nascimento: "2004-04-27",
    naturalidade: "Mongaguá, SP",
    endereco: "Rua Almirante, 767 - Mongaguá - SP",
    telefone: "(13) 99456-2299",
    email: "maisa.almeida@email.com",
    parentesco: "Prima"
};

pessoa1.parentesco = "Colega";
pessoa2.parentesco = "Tio";
pessoa3.parentesco = "Sobrinha";

console.log("Pessoas (Esther):");
console.log(pessoa1.nome);
console.log(pessoa2.nome);
console.log(pessoa3.nome);
