const imprimePagina = () => {
    const header = document.createElement("header");
    const main = document.createElement("main");
    const footer = document.createElement("footer");
    console.log("criado");

    document.body.append(header, main, footer);

    let headerIcon = document.createElement("div");
    headerIcon.id = "pageIcon";
    let button = document.createElement("button");
    headerIcon.append(button);
    button.type = "button";
    button.id = "themeToggle";
    button.textContent = "Alterar tema";
    button.addEventListener("click", () => {
        const temaAtual = document.body.classList.contains("dark")
            ? "escuro"
            : "claro";

        const novoTema = temaAtual === "claro"
            ? "escuro"
            : "claro";

        alterarTema(novoTema);

        document.cookie = `tema=${novoTema}; max-age=31536000; path=/; SameSite=Lax`;
    })
    header.append(headerIcon);

    headerIcon = document.createElement("div");
    headerIcon.id = "userIcon";
    header.append(headerIcon);
    alterarTema(temaInicial);

    headerIcon = document.createElement("div");
    headerIcon.id = "logout";
    header.append(headerIcon);

    main.append(form());

    let footerSpan = document.createElement("span");
    footerSpan.textContent = "Projeto desenvolvido no curso Desenvolvimento Back-End I";
    footer.append(footerSpan);
    imprimeHeader();
    imprimeTarefas();
}
const imprimeTarefas = () => {
    if (document.querySelector("#tarefas")) {
        document.querySelector("#tarefas").remove();
    }
    fetch("../php/imprimirTarefas.php")
        .then((resultado) => {
            if (!resultado.ok) {
                throw new Error("Erro: ", resultado.status);
            }
            return resultado.text();
        })
        .then((texto) => {
            console.log("Resposta do php: ", texto);
            const resultado = JSON.parse(texto);
            console.log(resultado);
            if (resultado.sucesso) {
                const tarefas = resultado.tarefas;
                if (tarefas.length > 0) {
                    const tasks = document.createElement("div");
                    document.body.insertBefore(tasks, document.querySelector("footer"))
                    tasks.id = "tarefas";

                    tarefas.forEach((element) => {
                        const div = document.createElement("div");
                        div.classList.add("tarefa");
                        tasks.append(div);

                        let divSpan = document.createElement("div");
                        let span = document.createElement("span")
                        span.textContent = element.nome;
                        divSpan.append(span);
                        div.append(divSpan);

                        divSpan = document.createElement("div");
                        span = document.createElement("span")
                        span.textContent = "Descricao: ";
                        divSpan.append(span);
                        span = document.createElement("span");
                        span.textContent = element.descricao;
                        divSpan.append(span);
                        div.append(divSpan);

                        divSpan = document.createElement("div");
                        span = document.createElement("span")
                        span.textContent = "Prioridade: ";
                        divSpan.append(span);
                        span = document.createElement("span");
                        span.textContent = element.prioridade;
                        divSpan.append(span);
                        div.append(divSpan);

                        divSpan = document.createElement("div");
                        span = document.createElement("span")
                        span.textContent = "Prazo: ";
                        divSpan.append(span);
                        span = document.createElement("span");
                        span.textContent = element.prazo;
                        divSpan.append(span);
                        div.append(divSpan);

                        if (element.situacao == "concluida") {
                            div.classList.add("concluida");
                            div.classList.add(`${element.prioridade}`);
                            divSpan = document.createElement("div");
                            let button = document.createElement("a");
                            button.href = "#";
                            button.classList.add("excluir")
                            button.textContent = "Excluir";
                            divSpan.append(button);
                            div.append(divSpan);
                            button.addEventListener("click", (e) => {
                                e.preventDefault();
                                excluirTarefa(element);
                            })
                        } else {
                            div.classList.add("pendente");
                            div.classList.add(`${element.prioridade}`);

                            divSpan = document.createElement("div");
                            let button = document.createElement("a");
                            button.href = "#";
                            button.classList.add("conclcuir")
                            button.textContent = "Concluir";
                            divSpan.append(button);
                            div.append(divSpan);
                            button.addEventListener("click", (e) => {
                                e.preventDefault();
                                concluirTarefa(element);
                            })
                            divSpan = document.createElement("div");
                            button = document.createElement("a");
                            button.href = "#";
                            button.classList.add("exluir");
                            button.textContent = "Excluir";
                            divSpan.append(button);
                            div.append(divSpan);
                            button.addEventListener("click", (e) => {
                                e.preventDefault();
                                excluirTarefa(element);
                            })
                        }
                    });
                }
            }
        })
        .catch((erro) => {
            console.error(erro);
        })
}
const form = () => {
    const form = document.createElement("form");
    let formLabel = document.createElement("label");
    let formInput = document.createElement("input");
    formInput.type = "text";
    formInput.id = "nomeTarefa";
    formInput.name = "nome";
    formInput.required = true;
    formInput.placeholder = "Insira o nome da tarefa";
    formLabel.textContent = "Nome:"
    formLabel.for = "nomeTarefa";
    formLabel.append(formInput);
    form.append(formLabel);

    formLabel = document.createElement("label");
    formInput = document.createElement("input");
    formInput.type = "text";
    formInput.id = "descTarefa";
    formInput.name = "descricao";
    formInput.required = true;
    formInput.placeholder = "Descreva a tarefa";
    formLabel.textContent = "Descricao:"
    formLabel.for = "descTarefa";
    formLabel.append(formInput);
    form.append(formLabel);

    formLabel = document.createElement("label");
    formInput = document.createElement("select");
    formInput.required = true;
    let option = document.createElement("option");
    option.textContent = "<-- informe a prioridade -->";
    option.value = "";
    option.disabled = true;
    option.selected = true;
    formInput.append(option);

    option = document.createElement("option");
    option.textContent = "Alta";
    option.value = "alta";
    formInput.append(option);

    option = document.createElement("option");
    option.textContent = "Média";
    option.value = "media";
    formInput.append(option);

    option = document.createElement("option");
    option.textContent = "Baixa";
    option.value = "baixa";
    formInput.append(option);

    formInput.id = "prioTarefa";
    formInput.name = "prioridade";
    formInput.required = true;
    formLabel.textContent = "Prioridade:"
    formLabel.for = "prioTarefa";
    formLabel.append(formInput);
    form.append(formLabel);

    formLabel = document.createElement("label");
    formInput = document.createElement("input");
    formInput.type = "date";
    formInput.id = "prazoTarefa";
    formInput.name = "prazo";
    formInput.required = true;
    formLabel.textContent = "Prazo:"
    formLabel.for = "prazoTarefa";
    formLabel.append(formInput);
    form.append(formLabel);

    formInput = document.createElement("input");
    formInput.type = "submit";
    formInput.value = "Registrar";
    formInput.name = "registrar";
    form.append(formInput);

    formInput = document.createElement("input");
    formInput.type = "reset";
    formInput.value = "Limpar";
    formInput.name = "limpar";
    form.append(formInput);

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        adicionaTarefa(e.target);
        form.reset();
    })

    return form;
}
const adicionaTarefa = (target) => {
    const dados = new FormData(target);
    fetch("../php/adicionarTarefa.php", {
        method: "POST",
        body: dados
    })
        .then((resposta) => {
            if (!resposta.ok) {
                throw new Error("Erro HTTP: " + resposta.status)
            }
            return resposta.text();
        })
        .then((texto) => {
            console.log("Resposta do PHP: ", texto);
            const resultado = JSON.parse(texto);
            console.log(resultado);
            if (resultado.sucesso) {
                imprimeTarefas();
            }
        })
        .catch((erro) => {
            console.error(erro);
        })
}

const concluirTarefa = async (item) => {
    const data = new FormData();
    data.append("id", item.id);
    fetch("../php/concluirTarefa.php", {
        method: "POST",
        body: data
    })
        .then((resposta) => {
            if (!resposta.ok) {
                throw new Error("Erro HTTP: " + resposta.status);
            }
            return resposta.text();
        })
        .then((texto) => {
            console.log(texto);
            const resultado = JSON.parse(texto);
            if (resultado.sucesso) {
                console.log(resultado.tarefas);
            }
        })
        .catch((erro) => {
            console.error(erro);
        })
        .finally(() => {
            imprimeTarefas();
        })
}
const excluirTarefa = async (item) => {
    const data = new FormData();
    data.append("id", item.id);
    fetch("../php/excluirTarefa.php", {
        method: "POST",
        body: data
    })
        .then((resposta) => {
            if (!resposta.ok) {
                throw new Error("Erro HTTP: " + resposta.status);
            }
            return resposta.text();
        })
        .then((texto) => {
            console.log(texto);
            const resultado = JSON.parse(texto);
            if (resultado.sucesso) {
                console.log(resultado.tarefas);
            }
        })
        .catch((erro) => {
            console.error(erro);
        })
        .finally(() => {
            imprimeTarefas();
        })
}
const imprimeHeader = () => {

    let div = document.querySelector("#pageIcon");
    let img = document.createElement("img");
    img.src = "../images/logo.png";
    div.append(img);
    div.addEventListener("click", (e) => {
        e.preventDefault();
        window.location.href = "../index.html";
    })

    div = document.querySelector("#userIcon");
    let span = document.createElement("span");
    span.textContent = "Autenticar-se";
    span.id = "userName"
    div.append(span);

    div = document.querySelector("#logout");
    span = document.createElement("span");
    span.id = "logoutIcon";
    span.textContent = "Encerrar Sessão"
    div.append(span);

    div.addEventListener('click', (e) => {
        e.preventDefault();
        fetch("../php/logout.php")
            .then((resposta) => {
                if (!resposta.ok) {
                    throw new Error("Erro HTTP: " + resposta.mensagem);
                }
                return resposta.text();
            })
            .then((texto) => {
                console.log("Resposta do PHP: ", texto);
                const resposta = JSON.parse(texto);
                console.log(resposta);
                if (resposta.sucesso) {
                    window.location.href = "../index.html";
                }
            })
            .catch((erro) => {
                console.error(erro);
            })
    })

}
const verificarSessao = async () => {
    fetch("../php/verificarSessao.php", {
        credentials: "same-origin"
    })
        .then((resposta) => {
            if (!resposta.ok) {
                throw new Error("Erro HTTP: " + resposta.status);
            }
            return resposta.text();

        })
        .then((texto) => {
            console.log("Resposta do PHP: ", texto);
            const dados = JSON.parse(texto);
            if (dados.sucesso) {
                document.querySelector("#userName").textContent = "Olá, " + dados.usuario + "!";
                return;
            }
        })
        .catch((erro)=>{
            console.error(erro+"\nRedirecionando para a pagina inicial....");
            setTimeout(()=>{window.location.href = "../index.html"}, 5000);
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

imprimePagina();
verificarSessao();