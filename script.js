let idAtual = 1;

function buscarFuncionario(id) {
    const campoId = document.querySelector("header input");
    const idBuscado = campoId.value || id;

    fetch(`https://dummyjson.com/users/${idBuscado}`)
        .then(response => response.json())
        .then(funcionario => {
            const funcionarioNome = document.querySelector("#funcionario-nome");
            const funcionarioCargo = document.querySelector("#funcionario-cargo");
            const funcionarioDepto = document.querySelector("#funcionario-depto");
            const funcionarioEmail = document.querySelector("#funcionario-email");
            const funcionarioId = document.querySelector("#funcionario-id");
            const funcionarioImagem = document.querySelector("#img-funcionario");

            funcionarioNome.textContent = `${funcionario.firstName} ${funcionario.lastName}`;
            funcionarioCargo.textContent = `Cargo: ${funcionario.company.title}`;
            funcionarioDepto.textContent = `Depto: ${funcionario.company.department}`;
            funcionarioEmail.textContent = `Email: ${funcionario.email}`;
            funcionarioId.textContent = `ID: ${funcionario.id}`;
            campoId.value = funcionario.id;
            funcionarioImagem.removeAttribute("src");
            funcionarioImagem.alt = "";
            funcionarioImagem.style.visibility = "hidden";
        });
}

document.querySelector(".container button").addEventListener("click", function () {
    buscarFuncionario(idAtual);
});

buscarFuncionario(idAtual);

/*
async function buscarImg(genero) {
    const response = await fetch(`https://randomuser.me/api/?gender=${gender}`);
    const imgFuncionario = await genero.json();
    document.querySelector("imgFuncionario").
} 

async function proximo() {
    idAtual++;
    await buscarFuncionario(idAtual);
}

async function anterior() {
    if (idAtual > 1) {
        idAtual--;
        await buscarFuncionario(idAtual);
    }
}
*/
