const form = document.getElementById("cadastroForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();
    const cargo = document.getElementById("cargo").value;

    if(email === "" || senha === "" || cargo === ""){

        alert("Preencha todos os campos.");

        return;
    }

    alert("Cadastro realizado com sucesso!");
});