
let alunos = [];



function calcularMedia(nota1, nota2) {
  let media = (nota1 + nota2) / 2;
  return Number(media.toFixed(2));
}

function calcularConceito(media) {
  if (media >= 80) {
    return "A";
  } else if (media >= 50) {
    return "B";
  } else {
    return "C";
  }
}


function procurarAluno(matricula) {
  return alunos.findIndex(function (aluno) {
    return aluno.matricula === matricula;
  });
}


function notaValida(texto) {
  if (texto.trim() === "") {
    return false;
  }
  let nota = Number(texto);
  return !isNaN(nota) && nota >= 0 && nota <= 100;
}



function atualizarTabela() {
  let corpo = document.getElementById("corpo-tabela");
  corpo.innerHTML = "";

  alunos.forEach(function (aluno) {
    let media = calcularMedia(aluno.nota1, aluno.nota2);
    let conceito = calcularConceito(media);

    let linha = document.createElement("tr");
    let valores = [
      aluno.matricula,
      aluno.nome,
      aluno.idade,
      aluno.nota1,
      aluno.nota2,
      media.toFixed(2),
      conceito
    ];

    valores.forEach(function (valor) {
      let celula = document.createElement("td");
      celula.textContent = valor;
      linha.appendChild(celula);
    });

    corpo.appendChild(linha);
  });
}



function cadastrarAluno() {
  let matricula = document.getElementById("matricula").value.trim();
  let nome = document.getElementById("nome").value.trim();
  let idade = document.getElementById("idade").value.trim();
  let nota1 = document.getElementById("nota1").value;
  let nota2 = document.getElementById("nota2").value;

  if (matricula === "" || nome === "" || idade === "") {
    alert("Preencha a matrícula, o nome e a idade do aluno!");
    return;
  }

  if (isNaN(Number(idade)) || Number(idade) <= 0) {
    alert("Digite uma idade válida!");
    return;
  }

  if (!notaValida(nota1) || !notaValida(nota2)) {
    alert("As notas devem ser números de 0 a 100 (use ponto, ex: 8.5)");
    return;
  }

  // não permite matrícula repetida
  if (procurarAluno(matricula) !== -1) {
    alert("Erro: já existe um aluno cadastrado com a matrícula " + matricula);
    return;
  }

  let aluno = {
    matricula: matricula,
    nome: nome,
    idade: Number(idade),
    nota1: Number(nota1),
    nota2: Number(nota2)
  };

  alunos.push(aluno);
  atualizarTabela();

  
  document.getElementById("matricula").value = "";
  document.getElementById("nome").value = "";
  document.getElementById("idade").value = "";
  document.getElementById("nota1").value = "";
  document.getElementById("nota2").value = "";
}



function buscarAluno() {
  let matricula = document.getElementById("busca-matricula").value.trim();
  let msg = document.getElementById("msg-buscar");
  let dados = document.getElementById("dados-busca");

  let posicao = procurarAluno(matricula);

  if (posicao === -1) {
    msg.textContent = '>> "Nenhum aluno foi encontrado"';
    dados.textContent = "";
    return;
  }

  let aluno = alunos[posicao];
  let media = calcularMedia(aluno.nota1, aluno.nota2);
  let conceito = calcularConceito(media);

  msg.textContent = '>> "Aluno encontrado"';
  dados.textContent =
    "Matrícula: " + aluno.matricula +
    " | Nome: " + aluno.nome +
    " | Idade: " + aluno.idade +
    " | Nota 1: " + aluno.nota1 +
    " | Nota 2: " + aluno.nota2 +
    " | Média: " + media.toFixed(2) +
    " | Conceito: " + conceito;
}



function removerAluno() {
  let matricula = document.getElementById("remove-matricula").value.trim();
  let msg = document.getElementById("msg-remover");

  let posicao = procurarAluno(matricula);

  if (posicao === -1) {
    msg.textContent = '>> "Nenhum aluno foi removido"';
    return;
  }

  alunos.splice(posicao, 1);
  atualizarTabela();
  msg.textContent = '>> "O aluno de matrícula ' + matricula + ' foi removido com sucesso"';
  document.getElementById("remove-matricula").value = "";
}



function editarNotas() {
  let matricula = document.getElementById("edita-matricula").value.trim();
  let nota1 = document.getElementById("edita-nota1").value;
  let nota2 = document.getElementById("edita-nota2").value;

  let posicao = procurarAluno(matricula);

  if (posicao === -1) {
    alert("O aluno de matrícula " + matricula + " não foi encontrado");
    return;
  }

  if (!notaValida(nota1) || !notaValida(nota2)) {
    alert("As notas devem ser números de 0 a 100 (use ponto, ex: 8.5)");
    return;
  }

  alunos[posicao].nota1 = Number(nota1);
  alunos[posicao].nota2 = Number(nota2);

  
  atualizarTabela();

  document.getElementById("edita-matricula").value = "";
  document.getElementById("edita-nota1").value = "";
  document.getElementById("edita-nota2").value = "";
}



document.getElementById("btn-cadastrar").addEventListener("click", cadastrarAluno);
document.getElementById("btn-buscar").addEventListener("click", buscarAluno);
document.getElementById("btn-remover").addEventListener("click", removerAluno);
document.getElementById("btn-editar").addEventListener("click", editarNotas);