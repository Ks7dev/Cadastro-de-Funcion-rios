let idAtual = 1;

const funcionarioNome = document.querySelector("#funcionario-nome");
const funcionarioCargo = document.querySelector("#funcionario-cargo");
const funcionarioDepto = document.querySelector("#funcionario-depto");
const funcionarioEmail = document.querySelector("#funcionario-email");
const funcionarioId = document.querySelector("#funcionario-id");
const funcionarioImagem = document.querySelector("#img-funcionario");
const campoId = document.querySelector("header input");
const botaoAlterar = document.querySelector(".container button");
const botaoProximo = document.querySelector("#botao-proximo");
const botaoAnterior = document.querySelector("#botao-anterior");

async function buscarFuncionario(id) {
    const response = await fetch(`https://dummyjson.com/users/${id}`);
    const funcionario = await response.json();

    funcionarioNome.textContent = `${funcionario.firstName} ${funcionario.lastName}`;
    funcionarioCargo.textContent = `Cargo: ${funcionario.company.title}`;
    funcionarioDepto.textContent = `Depto: ${funcionario.company.department}`;
    funcionarioEmail.textContent = `Email: ${funcionario.email}`;
    funcionarioId.textContent = `ID: ${funcionario.id}`;
    idAtual = funcionario.id;
    campoId.value = funcionario.id;
}

async function buscarImg(genero) {
    return;
}

async function proximo() {
    idAtual++;
    campoId.value = idAtual;
    await buscarFuncionario(idAtual);
}

async function anterior() {
    if (idAtual > 1) {
        idAtual--;
        campoId.value = idAtual;
        await buscarFuncionario(idAtual);
    }
}

botaoAlterar.addEventListener("click", function () {
    buscarFuncionario(campoId.value || idAtual);
});

botaoProximo.addEventListener("click", proximo);
botaoAnterior.addEventListener("click", anterior);
campoId.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        buscarFuncionario(campoId.value || idAtual);
    }
});

buscarFuncionario(1);
