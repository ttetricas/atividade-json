const pessoa4 = {
    nome: "João Mateus",
    data_nascimento: "2003-11-21",
    naturalidade: "Santos, SP",
    endereco: "Rua Frei Gaspar, 900 - Santos - SP",
    telefone: "(13) 99234-5555",
    email: "joaomateus03@email.com",
    parentesco: "Amigo"
};

const pessoa5 = {
    nome: "Bruna Costa",
    data_nascimento: "1999-02-14",
    naturalidade: "Mongaguá, SP",
    endereco: "Rua Rio Negro, 77 - Mongaguá - SP",
    telefone: "(13) 99123-8888",
    email: "bruna.costa@email.com",
    parentesco: "Tia"
};

const pessoa6 = {
    nome: "Rafael Lima",
    data_nascimento: "1990-07-05",
    naturalidade: "Itanhaém, SP",
    endereco: "Rua do Sol, 400 - Itanhaém - SP",
    telefone: "(13) 99777-6666",
    email: "rafa.lima@email.com",
    parentesco: "Cunhado"
};

pessoa4.parentesco = "Vizinho";
pessoa5.parentesco = "Irmã";
pessoa6.parentesco = "Sobrinho";

console.log("Pessoas (Daniel):");
console.log(pessoa4.nome);
console.log(pessoa5.nome);
console.log(pessoa6.nome);
