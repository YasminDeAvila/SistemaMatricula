/// ========formulario contato =================
function validarNomeContato() {

    let nome = document.getElementById("inomeContato").value.trim();
    let erro = document.getElementById("erroNomeContato");

    let numeros = "0123456789";
    let temNumero = false;

    for (let i = 0; i < numeros.length; i++) {
        if (nome.includes(numeros[i])) {
            temNumero = true;
            break;
        }
    }

    if (nome === "") {
        erro.innerText = "Digite seu nome.";
        return false;
    }

    if (nome.indexOf(" ") === -1) {
        erro.innerText = "Digite nome e sobrenome.";
        return false;
    }

    if (nome.length < 3 || temNumero) {
        erro.innerText = "Nome inválido (sem números)";
        return false;
    }

    erro.innerText = "";
    return true;
}

function validarEmailContato() {

    let email = document.getElementById("iemailContato").value.trim();
    let erro = document.getElementById("erroEmailContato");

    if (!email.includes("@") || !email.includes(".")) {
        erro.innerText = "Email inválido";
        return false;
    }

    erro.innerText = "";
    return true;
}

function validarMensagemContato() {

    let msg = document.getElementById("imensagemContato").value.trim();
    let erro = document.getElementById("erroMensagemContato");

    if (msg.length < 10) {
        erro.innerText = "Mensagem muito curta";
        return false;
    }

    erro.innerText = "";
    return true;
}

function validarFormularioContato() {

    let valido = true;

    if (!validarNomeContato()) valido = false;
    if (!validarEmailContato()) valido = false;
    if (!validarMensagemContato()) valido = false;

    let msgFinal = document.getElementById("imsgContato");

    if (valido) {
        msgFinal.innerText = "Mensagem enviada com sucesso!";
        msgFinal.style.color = "green";
        limparFormularioContato();
    } else {
        msgFinal.innerText = "Corrija os campos destacados";
        msgFinal.style.color = "red";
    }
}

function limparFormularioContato() {

    document.getElementById("inomeContato").value = "";
    document.getElementById("iemailContato").value = "";
    document.getElementById("imensagemContato").value = "";

    document.getElementById("erroNomeContato").innerText = "";
    document.getElementById("erroEmailContato").innerText = "";
    document.getElementById("erroMensagemContato").innerText = "";
}


// matricula;
function validarNome() {
    let nome = document.getElementById("inome").value.trim();
    let erro = document.getElementById("erroNome");

    erro.innerHTML = "";

    if (nome === "") {
        erro.innerHTML = "Digite seu nome.";
        erro.style.color = "red";
        return false;
    }

    if (nome.indexOf(" ") === -1) {
        erro.innerHTML = "Digite nome e sobrenome.";
        erro.style.color = "red";
        return false;
    }

    let numeros = "0123456789";

    for (let i = 0; i < nome.length; i++) {
        if (numeros.includes(nome[i])) {
            erro.innerHTML = "O nome não pode conter números.";
            erro.style.color = "red";
            return false;
        }
    }

    return true;
}

function validarEmail() {
    let email = document.getElementById("iemail").value.trim();
    let erro = document.getElementById("erroEmail");

    erro.innerHTML = "";

    if (email === "") {
        erro.innerHTML = "Digite seu email.";
        erro.style.color = "red";
        return false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        erro.innerHTML = "Email inválido.";
        erro.style.color = "red";
        return false;
    }

    return true;
}

function validarCpf() {
    let cpf = document.getElementById("icpf").value.trim();
    let erro = document.getElementById("erroCpf");

    erro.innerHTML = "";

    if (cpf === "") {
        erro.innerHTML = "Digite o CPF.";
        erro.style.color = "red";
        return false;
    }

    let numeros = "0123456789";

    if (cpf.length !== 14) {
        erro.innerHTML = "CPF deve ter 14 caracteres.";
        erro.style.color = "red";
        return false;
    }

    if (cpf[3] !== "." || cpf[7] !== "." || cpf[11] !== "-") {
        erro.innerHTML = "Formato inválido.";
        return false;
    }

    for (let i = 0; i < cpf.length; i++) {
        if (cpf[i] !== "." && cpf[i] !== "-" && !numeros.includes(cpf[i])) {
            erro.innerHTML = "CPF não pode conter letras.";
            erro.style.color = "red";
            return false;
        }
    }

    return true;
}

function validarTelefone() {
    let tel = document.getElementById("itelefone").value.trim();
    let erro = document.getElementById("erroTelefone");

    erro.innerHTML = "";

    if (tel === "") {
        erro.innerHTML = "Digite o telefone.";
        erro.style.color = "red";
        return false;
    }

    if (tel.length < 10) {
        erro.innerHTML = "Telefone inválido.";
        erro.style.color = "red";
        return false;
    }

    return true;
}

function validarNomeResponsavel() {
    let nome = document.getElementById("inomeResponsavel").value.trim();
    let erro = document.getElementById("erroNomeResponsavel");

    erro.innerHTML = "";

    if (nome === "") {
        erro.innerHTML = "Digite o nome do responsável.";
        erro.style.color = "red";
        return false;
    }

    if (nome.indexOf(" ") === -1) {
        erro.innerHTML = "Digite nome e sobrenome.";
        erro.style.color = "red";
        return false;
    }

    return true;
}

// ---------------------

function validarMatricula() {

    let v1 = validarNome();
    let v2 = validarEmail();
    let v3 = validarCpf();
    let v4 = validarTelefone();
    let v5 = validarNomeResponsavel();

    let valido = v1 && v2 && v3 && v4 && v5;

    if (valido) {
        salvarMatricula();
    } else {
        document.getElementById("imsg").innerText =
            "Corrija os campos antes de enviar.";
        document.getElementById("imsg").style.color = "red";
    }
}
// ---------------------
let listaDeMatriculas = [];

class Matricula {
    constructor() {
        this.nome = "";
        this.cpf = "";
        this.email = "";
        this.telefone = "";
        this.nomeResponsavel = "";
    }
}
// ---------------------
function salvarMatricula() {

    let matricula = new Matricula();

    matricula.nome = document.getElementById("inome").value;
    matricula.cpf = document.getElementById("icpf").value;
    matricula.email = document.getElementById("iemail").value;
    matricula.telefone = document.getElementById("itelefone").value;
    matricula.nomeResponsavel = document.getElementById("inomeResponsavel").value;

    listaDeMatriculas.push(matricula);

    document.getElementById("imsg").innerHTML =
        "Matrícula realizada com sucesso!";
    document.getElementById("imsg").style.color = "green";

    limparFormularioMatricula();
}

function limparFormularioMatricula() {

    document.getElementById("inome").value = "";
    document.getElementById("icpf").value = "";
    document.getElementById("iemail").value = "";
    document.getElementById("itelefone").value = "";
    document.getElementById("inomeResponsavel").value = "";

    document.getElementById("erroNome").innerHTML = "";
    document.getElementById("erroCpf").innerHTML = "";
    document.getElementById("erroEmail").innerHTML = "";
    document.getElementById("erroTelefone").innerHTML = "";
    document.getElementById("erroNomeResponsavel").innerHTML = "";
}

function mostrarMatriculas() {

    let container = document.getElementById("listaMatriculas");

    container.innerHTML = "";

    if (!listaDeMatriculas || listaDeMatriculas.length === 0) {
        container.innerHTML = "<p>Nenhuma matrícula cadastrada.</p>";
        return;
    }

    let html = "<h3>Matrículas cadastradas</h3>";
    for (let i = 0; i < listaDeMatriculas.length; i++) {
        let m = listaDeMatriculas[i];

        html += `
            <div class="card-matricula">
                <p><strong>Nome:</strong> ${m.nome}</p>
                <p><strong>CPF:</strong> ${m.cpf}</p>
                <p><strong>Email:</strong> ${m.email}</p>
                <p><strong>Telefone:</strong> ${m.telefone}</p>
                <p><strong>Responsável:</strong> ${m.nomeResponsavel}</p>
            </div>
        `;
    }

    container.innerHTML = html;
}