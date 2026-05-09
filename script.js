const btn = document.getElementById("btn");

function carregarComentarios() {
  fetch("/comentario")
    .then((res) => res.json())

    .then((data) => {
      const div = document.getElementById("comments");

      div.innerHTML = "<p>Comentários:</p>";

      data.forEach((opnioes) => {
        div.innerHTML += `
                <p>
                    ${opnioes.nome}: ${opnioes.comentario}
                    <button onclick="deletarComentario(${opnioes.id})">Excluir</button>
                </p>
            `;
      });
    });
}
function deletarComentario(id) {
  fetch(`/delete/${id}`, {
    method: "DELETE",
  })
    .then((res) => res.json())
    .then(() => {
      carregarComentarios();
    });
}
carregarComentarios();

btn.onclick = () => {
  const nome = document.getElementById("nome").value;
  const comentario = document.getElementById("comentario").value;

  fetch("/comentarios", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      nome: nome,
      comentario: comentario,
    }),
  })
    .then((res) => res.json())

    .then((data) => {
      carregarComentarios();
    });
};
