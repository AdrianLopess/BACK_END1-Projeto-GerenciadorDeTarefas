const imprimePagina = ()=>{
    const header = document.createElement("header");
    const main = document.createElement("main");
    const footer = document.createElement("footer");
    console.log("criado");

    document.body.append(header, main, footer);

    let headerIcon = document.createElement("div");
    headerIcon.id= "pageIcon";
    header.append(headerIcon);

    headerIcon = document.createElement("div");
    headerIcon.id = "userIcon";
    header.append(headerIcon);

    main.append(form());

    let footerSpan = document.createElement("span");
    footerSpan.textContent="Projeto desenvolvido no curso Desenvolvimento Back-End I";
    footer.append(footerSpan);

}
const imprimeTarefas = ()=>{

}
const form = ()=>{
    const form = document.createElement("form");
    let formLabel = document.createElement("label");
    let formInput = document.createElement("input");
    formInput.type="text";
    formInput.id="nomeTarefa";
    formInput.name="nome";
    formInput.required = true;
    formInput.placeholder = "Insira o nome da tarefa";
    formLabel.textContent = "Nome:"
    formLabel.for = "nomeTarefa";
    formLabel.append(formInput);
    form.append(formLabel);

    formLabel = document.createElement("label");
    formInput = document.createElement("input");
    formInput.type="text";
    formInput.id="descTarefa";
    formInput.name="descricao";
    formInput.required = true;
    formInput.placeholder = "Descreva a tarefa";
    formLabel.textContent = "Descricao:"
    formLabel.for = "descTarefa";
    formLabel.append(formInput);
    form.append(formLabel);

    formLabel = document.createElement("label");
    formInput = document.createElement("select");
    let option = document.createElement("option");
    option.textContent="<-- informe a prioridade -->";
    option.value = " ";
    formInput.append(option);

    option = document.createElement("option");
    option.textContent="Alta";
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

    formInput.id="prioTarefa";
    formInput.name="prioridade";
    formInput.required = true;
    formLabel.textContent = "Prioridade:"
    formLabel.for = "prioTarefa";
    formLabel.append(formInput);
    form.append(formLabel);

    formLabel = document.createElement("label");
    formInput = document.createElement("input");
    formInput.type="date";
    formInput.id="prazoTarefa";
    formInput.name="prazo";
    formInput.required = true;
    formLabel.textContent = "Prazo:"
    formLabel.for = "prazoTarefa";
    formLabel.append(formInput);
    form.append(formLabel);

    formInput = document.createElement("input");
    formInput.type="submit";
    formInput.value = "Registrar";
    formInput.name="registrar";
    form.append(formInput);

    formInput = document.createElement("input");
    formInput.type="reset";
    formInput.value = "Limpar";
    formInput.name="limpar";
    form.append(formInput);

    form.addEventListener("submit", (e)=>{
        e.preventDefault();
        adicionaTarefa();
    })

    return form;
}
const adicionaTarefa = ()=>{
    const form = document.querySelector("form");
    const tarefas = JSON.stringify(localStorage.getItem("tarefas")) || [];
    console.log(tarefas)
    const novaTarefa = [
        "nome" : form.nome.value,
        "descricao" = form.descricao.value,
        "prioridade" = form.prioridade.value,
        "prazo" = form.prazo.value
    ];
    console.log(novaTarefa);

    tarefas.push(novaTarefa);
    console.log(tarefas);
    localStorage.setItem("tarefas", tarefas);
}
imprimePagina();