const form = document.querySelector('#termo');
const campos = form.elements;
const responsavel = document.querySelector('#responsavel');
const adolescente = document.querySelector('#adolescente');
const download = form.querySelector('button');
const mensagem = document.querySelector('#mensagem');
let municipios = {};

function atualizarModo() {
  const adulto = campos.modo.value === 'adulto';
  responsavel.hidden = responsavel.disabled = adulto;
  adolescente.hidden = campos.adolescenteNome.disabled = adulto;
  document.querySelector('#nome-label').textContent = adulto ? 'Nome completo' : 'Nome completo do responsável';
  document.querySelector('#cpf-label').textContent = adulto ? 'CPF' : 'CPF do responsável';
  download.disabled = !window.jspdf || (!adulto && !Object.keys(municipios).length);
  mensagem.textContent = adulto ? 'A declaração de maioridade está disponível como rascunho para revisão.' : '';
}
campos.uf.addEventListener('change', () => {
  const cidades = municipios[campos.uf.value] ?? [];
  campos.cidade.replaceChildren(new Option(cidades.length ? 'Selecione' : 'Selecione a UF', ''));
  for (const cidade of cidades) campos.cidade.add(new Option(cidade));
  campos.cidade.disabled = !cidades.length;
});
form.addEventListener('change', (evento) => {
  if (evento.target.name === 'modo') {
    campos.nome.value = campos.cpf.value = '';
    campos.cpf.setCustomValidity('');
    atualizarModo();
  }
});
for (const atalho of document.querySelectorAll('[data-modo]')) {
  atalho.addEventListener('click', () => {
    const radio = [...campos.modo].find((opcao) => opcao.value === atalho.dataset.modo);
    if (!radio.checked) radio.click();
    radio.focus({ preventScroll: true });
  });
}
campos.cpf.addEventListener('input', () => campos.cpf.setCustomValidity(''));

function cpfValido(cpf) {
  if (!/^\d{11}$/.test(cpf) || /^(\d)\1+$/.test(cpf)) return false;
  return [9, 10].every((tamanho) => {
    const soma = [...cpf.slice(0, tamanho)].reduce((total, digito, i) => total + Number(digito) * (tamanho + 1 - i), 0);
    return (soma * 10 % 11) % 10 === Number(cpf[tamanho]);
  });
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const dados = Object.fromEntries([...new FormData(form)].map(([chave, valor]) => [chave, valor.trim()]));
  const cpf = dados.cpf.replace(/[^0-9]/g, '');
  if (!/^(\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/.test(dados.cpf) || !cpfValido(cpf)) {
    campos.cpf.setCustomValidity('Informe um CPF válido.');
    campos.cpf.reportValidity();
    return;
  }
  if (![dados.nome, dados.minecraft, dados.discord, dados.modo === 'adulto' || dados.adolescenteNome].every(Boolean)) {
    mensagem.textContent = 'Preencha o nome e os usuários das duas contas.';
    return;
  }
  dados.cpf = cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  const adulto = dados.modo === 'adulto';
  const codigo = crypto.randomUUID().toUpperCase();
  const data = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date());
  try {
    gerarTermo(window.jspdf.jsPDF, dados, adulto, codigo, data).save('civora-' + dados.modo + '-' + codigo + '.pdf');
    mensagem.textContent = 'PDF gerado. Código da solicitação ' + codigo;
  } catch {
    mensagem.textContent = 'O download falhou. Tente novamente.';
  }
});
atualizarModo();
fetch('municipios.json').then((resposta) => {
  if (!resposta.ok) throw new Error('Lista indisponível');
  return resposta.json();
}).then((lista) => {
  municipios = lista;
  for (const uf of Object.keys(municipios)) campos.uf.add(new Option(uf));
  atualizarModo();
}).catch(() => {
  if (campos.modo.value === 'menor') mensagem.textContent = 'Não foi possível carregar as cidades. Recarregue a página.';
});
