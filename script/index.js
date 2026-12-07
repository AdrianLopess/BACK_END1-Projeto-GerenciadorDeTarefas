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
    alterarTema(temaInicial);

    headerIcon = document.createElement("div");
    headerIcon.id = "userIcon";
    header.append(headerIcon);


    main.append(form());

    let footerSpan = document.createElement("span");
    footerSpan.textContent = "Projeto desenvolvido no curso Desenvolvimento Back-End I";
    footer.append(footerSpan);
    imprimeTarefas();
    imprimeHeader();
}
const imprimeTarefas = () => {
    const tarefas = JSON.parse(localStorage.getItem("tarefas")) ?? [];

    if (tarefas.length > 0) {
        if (document.querySelector("#tarefas")) {
            document.querySelector("#tarefas").remove();
        }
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
            } else {
                div.classList.add("pendente");
                div.classList.add(`${element.prioridade}`);

                divSpan = document.createElement("div");
                let button = document.createElement("a");
                button.href = "#";
                button.textContent = "Concluir";
                divSpan.append(button);
                div.append(divSpan);
                button.addEventListener("click", (e) => {
                    e.preventDefault();
                    concluirTarefa(element);
                })
            }
        });
    }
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
        adicionaTarefa();
        form.reset();
    })

    return form;
}
const adicionaTarefa = () => {
    const form = document.querySelector("form");
    let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    if (!Array.isArray(tarefas)) {
        tarefas = [tarefas];
    }
    const max = tarefas.reduce((maior, tarefa) => {
        return Math.max(maior, Number(tarefa.id) || 0);
    }, 0);
    console.log(tarefas)
    const novaTarefa = {
        "id": max + 1,
        "nome": form.nome.value,
        "descricao": form.descricao.value,
        "prioridade": form.prioridade.value,
        "prazo": form.prazo.value,
        "situacao": "pendente"
    };
    console.log(novaTarefa);

    tarefas.push(novaTarefa);
    console.log(tarefas);
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
    imprimeTarefas();
}

const concluirTarefa = (item) => {
    const tarefas = JSON.parse(localStorage.getItem("tarefas"));
    tarefas.forEach((element) => {
        if (item.id == element.id) {
            element.situacao = "concluida";
            return;
        }
    })
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
    imprimeTarefas();
}
const imprimeHeader = () => {
    let div = document.querySelector("#pageIcon");
    let img = document.createElement("img");
    img.src = "./images/logo.png";
    div.append(img);

    div = document.querySelector("#userIcon");
    let span = document.createElement("span");
    span.textContent = "Autenticar-se";
    div.append(span);
    div.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = './pages/form.html';
    })
}
const verificarSessao = async () => {
    fetch("./php/verificarSessao.php", {
        credentials: "same-origin"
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
                window.location.href = "pages/usuarioLogado.html";
                return;
            }
            console.log(resultado.mensagem);
        })
        .catch((erro)=>{
            console.error(erro);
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