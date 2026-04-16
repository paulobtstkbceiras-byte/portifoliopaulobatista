const projetos = [
  {
    nome: "Sistema de Controle Financeiro",
    descricao: "Projeto para acompanhamento de despesas e receitas públicas."
  },
  {
    nome: "Portfólio Profissional",
    descricao: "Site desenvolvido com HTML, CSS e JavaScript."
  },
  {
    nome: "Dashboard Educacional",
    descricao: "Painel de indicadores escolares e gestão pedagógica."
  }
];

const listaProjetos = document.getElementById("lista-projetos");

projetos.forEach((projeto) => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <h3>${projeto.nome}</h3>
    <p>${projeto.descricao}</p>
  `;

  listaProjetos.appendChild(card);
});