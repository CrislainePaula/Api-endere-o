const cepInput = document.getElementById("cep");
const btnBuscar = document.getElementById("btnBuscar");
const mensagem = document.getElementById("mensagem");

btnBuscar.addEventListener("click", buscarEndereco);
cepInput.addEventListener("blur", buscarEndereco);

function buscarEndereco() {
  let cep = cepInput.value;

  // Remove tudo que não for número
  cep = cep.replace(/\D/g, "");

  if (cep.length === 0) {
    return;
  }

  if (cep.length !== 8) {
    mostrarMensagem("Digite um CEP válido com 8 números.", "erro");
    limparCampos();
    return;
  }

  mostrarMensagem("Buscando endereço...", "sucesso");

  fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then(function(resposta) {
      return resposta.json();
    })
    .then(function(dados) {
      if (dados.erro) {
        mostrarMensagem("CEP não encontrado.", "erro");
        limparCampos();
        return;
      }

      document.getElementById("rua").value = dados.logradouro;
      document.getElementById("bairro").value = dados.bairro;
      document.getElementById("cidade").value = dados.localidade;
      document.getElementById("estado").value = dados.uf;

      mostrarMensagem("Endereço encontrado!", "sucesso");
    })
    .catch(function() {
      mostrarMensagem("Erro ao consultar a API.", "erro");
      limparCampos();
    });
}

function mostrarMensagem(texto, tipo) {
  mensagem.className = "mensagem " + tipo;
  mensagem.innerText = texto;
}

function limparCampos() {
  document.getElementById("rua").value = "";
  document.getElementById("bairro").value = "";
  document.getElementById("cidade").value = "";
  document.getElementById("estado").value = "";
}
