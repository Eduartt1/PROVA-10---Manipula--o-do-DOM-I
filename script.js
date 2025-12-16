const inputTarefa = document.getElementById("inputTarefa")
const btnAdicionar = document.getElementById("btnAdicionar")
const listaTarefas = document.getElementById("listaTarefas")

btnAdicionar.addEventListener("click", function () {

    const textoTarefa = inputTarefa.value

    if (textoTarefa === "") {
        alert("Digite uma tarefa!")
        return
    }

    const li = document.createElement("li")
    li.textContent = textoTarefa

    li.addEventListener("click", function () {
        li.classList.toggle("concluida")
    });

    const btnRemover = document.createElement("button")
    btnRemover.textContent = "Remover"

    btnRemover.addEventListener("click", function (event) {
        event.stopPropagation()
        listaTarefas.removeChild(li)
    });

    li.appendChild(btnRemover)

    listaTarefas.appendChild(li)

    inputTarefa.value = ""
});