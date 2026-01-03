function validaFormulario(){
  if (document.getElementById("nome").value != "" && document.getElementById("email").value           !="" && document.getElementById("numero").value !=""){
        alert("Prontinho! Você receberá as novidades por e-mail!")
  }else{
        alert("Preencha seu nome, e-mail e telefone")
  }
}

document.getElementById("botaoEnviar").addEventListener("click", validaFormulario);
