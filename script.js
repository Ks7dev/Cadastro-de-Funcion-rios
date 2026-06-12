let idAtual = 1;
async function buscarFuncionario(id) {
    const response = await fetch(`https://api.com/funcionarios/${id}`);
    const funcionario = await response.json();
    document.querySelector("p-nome").textContent = funcionario.nome;
    document.querySelector("p-cargo").textContent = funcionario.cargo;
    document.querySelector("p-depat").textContent = funcionario.depat
    document.querySelector("p-email").textContent = funcionario.email
}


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
