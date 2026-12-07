const imprimePagina = () => {
    const header = document.createElement("header");
    const main = document.createElement("main");
    const footer = document.createElement("footer");

    document.body.append(header, main, footer);

    let headerIcon = document.createElement("div");
    headerIcon.id = "pageIcon";
    header.append(headerIcon);
    let button = document.createElement("button");
    headerIcon.append(button);
    button.type = "button";
    button.id = "themeToggle";
    button.textContent = "Alterar tema";
    button.addEventListener("click", (e) => {
        e.stopPropagation();
        const temaAtual = document.body.classList.contains("dark")
            ? "escuro"
            : "claro";

        const novoTema = temaAtual === "claro"
            ? "escuro"
            : "claro";

        alterarTema(novoTema);

        document.cookie = `tema=${novoTema}; max-age=31536000; path=/; SameSite=Lax`;
    })
    alterarTema(temaInicial);

    headerIcon = document.createElement("div");
    headerIcon.id = "userIcon";
    header.append(headerIcon);

    let footerSpan = document.createElement("span");
    footerSpan.textContent = "Projeto desenvolvido no curso Desenvolvimento Back-End I";
    footer.append(footerSpan);

    imprimeHeader();
}
const imprimeForm = () => {
    const main = document.querySelector("main");

    let form = document.createElement("form");
    form.id = "cadastro";
    let h3 = document.createElement("h3")
    h3.textContent = "Cadastro";
    form.append(h3);
    let label = document.createElement("label");
    label.for = "cadNome";
    label.textContent = "Nome:"
    let input = document.createElement("input");
    input.placeholder = "Insira seu nome";
    input.name = "cadNome";
    input.id = "cadNome";
    input.required = true;
    input.type = "text";
    label.append(input);
    form.append(label);

    label = document.createElement("label");
    label.for = "cadEmail";
    label.textContent = "E-mail:"
    input = document.createElement("input");
    input.placeholder = "Insira seu email";
    input.name = "cadEmail";
    input.id = "cadEmail";
    input.required = true;
    input.type = "email";
    label.append(input);
    form.append(label);

    label = document.createElement("label");
    label.for = "cadSenha";
    label.textContent = "Senha:"
    input = document.createElement("input");
    input.placeholder = "Insira uma senha";
    input.name = "cadSenha";
    input.id = "cadSenha";
    input.required = true;
    input.type = "password";
    let button = document.createElement("button");
    button.textContent = "Mostrar senha";
    button.type = "button";
    button.addEventListener("click", (e) => {
        const senha = document.querySelector("#cadSenha")
        if (senha.type == "text") {
            senha.type = "password";
        } else {
            senha.type = "text";
        }
    })
    label.append(input, button);
    form.append(label);

    let div = document.createElement("div");
    div.classList.add("divBotoes");
    input = document.createElement("input");
    input.type = "submit";
    input.value = "Cadastrar";
    input.classList.add("enviar");
    div.append(input);
    input = document.createElement("input");
    input.type = "reset";
    input.classList.add("apagar");
    input.value = "Apagar";
    div.append(input);
    form.append(div);
    main.append(form);
    document.querySelector("#cadastro").addEventListener("submit", async (e) => {
        e.preventDefault();
        const dados = new FormData(e.target);
        fetch("../php/cadastro.php", {
            method: "POST",
            body: dados
        })
            .then((resposta) => {
                if (!resposta.ok) {
                    console.error("Erro HTTP: ", resposta.status);
                }
                return resposta.text();
            })
            .then((texto) => {
                console.log("Resposta do php: ", texto);
                const resultado = JSON.parse(texto);
                console.log(resultado);
                if (resultado.sucesso) {
                    window.location.href = "usuarioLogado.html";
                } else {
                    throw new Error("Erro HTTP: " + resultado.mensagem);
                }
            })
            .catch((erro) => {
                console.error(erro);
            })
    })

    form = document.createElement("form");
    form.id = "login";
    h3 = document.createElement("h3");
    h3.textContent = "Login";
    form.append(h3);

    label = document.createElement("label");
    label.for = "logEmail";
    label.textContent = "E-mail:"
    input = document.createElement("input");
    input.placeholder = "Insira seu email";
    input.name = "logEmail";
    input.id = "logEmail";
    input.required = true;
    input.type = "email";
    label.append(input);
    form.append(label);

    label = document.createElement("label");
    label.for = "logSenha";
    label.textContent = "Senha:"
    input = document.createElement("input");
    input.placeholder = "Insira a senha";
    input.name = "logSenha";
    input.id = "logSenha";
    input.required = true;
    input.type = "password";
    button = document.createElement("button");
    button.textContent = "Mostrar senha";
    button.type = "button";
    button.addEventListener("click", (e) => {
        const senha = document.querySelector("#logSenha")
        if (senha.type == "text") {
            senha.type = "password";
        } else {
            senha.type = "text";
        }
    })
    label.append(input, button);
    form.append(label);

    div = document.createElement("div");
    div.classList.add("divBotoes");
    input = document.createElement("input");
    input.type = "submit";
    input.value = "Autenticar";
    input.classList.add("enviar");
    div.append(input);
    input = document.createElement("input");
    input.type = "reset";
    input.classList.add("apagar");
    input.value = "Apagar";
    div.append(input);
    form.append(div);
    main.append(form);

    document.querySelector("#login").addEventListener("submit", async (e) => {
        e.preventDefault();
        const dados = new FormData(e.target);
        fetch("../php/login.php", {
            method: "POST",
            body: dados
        })
            .then((resposta) => {
                if (!resposta.ok) {
                    throw new Error("Erro HTTP: "+resposta.status);
                }
                return resposta.text();
            })
            .then((texto) => {
                console.log("Resposta do php: ", texto);
                const resultado = JSON.parse(texto);
                console.log(resultado);
                if (resultado.sucesso) {
                    window.location.href = "usuarioLogado.html";
                } else {
                    throw new Error("Erro HTTP: " + resultado.mensagem);
                }
            })
            .catch((erro) => {
                console.error(erro);
            })
    })

}
const imprimeHeader = () => {

    let div = document.querySelector("#pageIcon");
    let img = document.createElement("img");
    img.src = "./../images/logo.png";
    div.append(img);
    div.addEventListener("click", (e) => {
        e.preventDefault();
        window.location.href = "../index.html";
    })

    div = document.querySelector("#userIcon");
    let span = document.createElement("span");
    span.textContent = "Autenticar-se";
    div.append(span);
}
const verificarSessao = async () => {
    fetch("../php/verificarSessao.php", {
        credentials: "same-origin"
    })
        .then((resposta) => {
            if (!resposta.ok) {
                console.error("Erro HTTP: ", resposta.status);
            }
            return resposta.text();
        })
        .then((texto) => {
            console.log("Resposta do php: ", texto);
            const resultado = JSON.parse(texto);
            console.log(resultado);
            if(resultado.sucesso) {
                window.location.href = "../pages/usuarioLogado.html";
            }
        })
}
const alterarTema = (tema) => {
    document.body.classList.toggle("dark", tema === "escuro");
    const button = document.querySelector("#themeToggle")

    button.textContent = tema === "escuro"
        ? "Tema claro"
        : "Tema escuro";
}
const preferencia = window.matchMedia("(prefers-color-scheme: dark)");
const cookieTema = document.cookie.split("; ").find(cookie => cookie.startsWith("tema="));

const temaSalvo = cookieTema ? cookieTema.split("=")[1] : null;

const temaInicial = temaSalvo ?? (preferencia.matches ? "escuro" : "claro");

verificarSessao();
imprimePagina();
imprimeForm();