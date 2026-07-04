"use strict";
class Tarefa {
    titulo;
    descricao;
    data;
    constructor(titulo, descricao) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.data = new Date();
    }
    renderizar() {
        const itemlista = document.createElement("li");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                itemlista.classList.add("concluida");
            }
            else {
                itemlista.classList.remove("concluida");
            }
        });
        const textoDaTarefa = document.createElement("span");
        textoDaTarefa.textContent = `${this.titulo} - ${this.descricao} (Criada em: ${this.data.toLocaleString()})`;
        itemlista.appendChild(checkbox);
        itemlista.appendChild(textoDaTarefa);
        return itemlista;
    }
}
const inputTitulo = document.getElementById("titulo-tarefa");
const inputDescricao = document.getElementById("descricao-tarefa");
const botaoAdicionar = document.getElementById("btn-adicionar");
const listaTarefas = document.getElementById("lista-tarefa");
botaoAdicionar.addEventListener("click", () => {
    const tituloDigitado = inputTitulo.value.trim();
    const descricaoDigitada = inputDescricao.value.trim();
    if (tituloDigitado === "") {
        alert("O título da tarefa não pode estar vazio!");
        return;
    }
    const novaTarefa = new Tarefa(tituloDigitado, descricaoDigitada);
    const htmlTarefa = novaTarefa.renderizar();
    listaTarefas.appendChild(htmlTarefa);
    inputTitulo.value = "";
    inputDescricao.value = "";
});
