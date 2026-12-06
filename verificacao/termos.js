function gerarTermo(PDF, dados, adulto, codigo, data) {
  const doc = new PDF({ unit: 'mm', format: 'a4' });
  let y = 17;
  function bloco(texto, tamanho = 10, negrito = false) {
    doc.setFont('helvetica', negrito ? 'bold' : 'normal');
    doc.setFontSize(tamanho);
    const altura = tamanho * 0.44;
    for (const linha of doc.splitTextToSize(texto, 176)) {
      if (y > 279) { doc.addPage(); y = 17; }
      doc.text(linha, 17, y);
      y += altura;
    }
    y += 2;
  }
  function secao(titulo, texto) {
    y += 3;
    if (y > 269) { doc.addPage(); y = 17; }
    bloco(titulo, 11, true);
    bloco(texto);
  }
  const titulo = adulto ? 'Declaração de Maioridade para Participação no Cívora RP' :
    'Termo de Autorização Parental para Participação no Cívora RP (Servidores MC-RP)';
  bloco(titulo, 16, true);
  if (adulto) bloco('RASCUNHO PARA REVISÃO', 10, true);
  bloco('Código da Solicitação: ' + codigo + '\nData de Emissão: ' + data +
    '\nPlataforma: MC-RP Verificação (https://civorarp.com.br)');
  const identidade = 'Nome completo: ' + dados.nome + '\nCPF: ' + dados.cpf;
  const contas = 'Nickname no Minecraft: ' + dados.minecraft + '\nID / Nome de usuário no Discord: ' + dados.discord;
  if (adulto) {
    secao('1. Identificação do declarante e contas vinculadas', identidade + '\n' + contas);
    secao('2. Declaração de maioridade', 'Declaro que tenho 18 anos ou mais na data de emissão deste documento e solicito a verificação das contas identificadas acima para participar do Cívora RP.');
    secao('3. Ciência das regras', 'Declaro estar ciente de que a participação está sujeita às regras do Cívora RP e das plataformas utilizadas. Os dados deste termo são destinados à análise da solicitação de verificação.');
  } else {
    secao('1. Identificação do Responsável Legal', identidade +
      '\nE-mail para contato e notificações: ' + dados.email + '\nRelação com o adolescente: ' + dados.relacao +
      '\nUF/Cidade: ' + dados.uf + ' - ' + dados.cidade);
    secao('2. Identificação do Adolescente e Contas Vinculadas', 'Nome completo do adolescente: ' + dados.adolescenteNome + '\n' + contas + (dados.uuid ? '\nUUID do Minecraft: ' + dados.uuid : ''));
    secao('3. Objeto e Alcance da Autorização', 'Eu, responsável legal identificado(a) na Seção 1, declaro sob as penas da lei ser legitimamente responsável pelo(a) adolescente identificado(a) na Seção 2 e AUTORIZO especificamente sua participação no servidor de Minecraft Roleplay Cívora RP e demais Servidores relacionados a MC-RP seguindo os mesmos termos, incluindo:\n- Acesso ao servidor de jogo e ao servidor oficial da MC-RP no Discord, observada a faixa etária de adolescentes (13 a 17 anos).\n- Utilização das funcionalidades de comunicação compatíveis com a faixa etária (chat de texto e voz), sujeitas às regras de moderação e segurança da plataforma.');
    secao('4. Limites Expressos da Autorização (Compras e Monetização)', '4.1. Esta autorização é estritamente limitada à participação no servidor e às funcionalidades descritas na Seção 3.\n4.2. Esta autorização NÃO autoriza compras futuras, assinatura do Programa de Apoiadores, aquisição de VIPs, tokens, moedas virtuais, itens ou quaisquer transações financeiras pelo(a) adolescente.\n4.3. Qualquer contratação onerosa dependerá de aprovação e participação específica do responsável legal, conforme as regras comerciais vigentes do Cívora RP.');
    secao('5. Ciência das Regras, Privacidade e Revogação', 'Declaro que li e tenho ciência:\n1. Dos Termos de Uso dos Servidores MC-RP.\n2. Da Política de Privacidade dos Servidores MC-RP, autorizando o tratamento dos dados pessoais estritamente necessários para a verificação etária, segurança e operação da conta do(a) adolescente, conforme a Lei nº 13.709/2018 (LGPD).\n3. Da Política de Proteção de Crianças e Adolescentes e da Política de Verificação de Idade e Documentos.\n4. De que posso revogar esta autorização a qualquer momento, mediante solicitação ao canal oficial suporte@laboria.com.br, com o título "BLOQUEIO DE CONTA", o que resultará no bloqueio do acesso da conta ao servidor o quanto antes.');
  }
  if (y > 233) { doc.addPage(); y = 17; }
  secao(adulto ? '4. Assinatura Eletrônica' : '6. Assinatura Eletrônica', adulto ?
    'Este documento deve ser assinado eletronicamente pelo próprio declarante via Gov.br.' :
    'Este documento deve ser assinado eletronicamente pelo(a) responsável legal, preferencialmente via Assinatura Eletrônica Gov.br (Lei nº 14.063/2020) ou certificado digital ICP-Brasil, e enviado exclusivamente pelo portal oficial em https://civorarp.com.br/verificacao.');
  bloco((adulto ? 'Data: ' : 'Local e data: ' + dados.cidade + ' - ' + dados.uf + ', ') + data);
  bloco('________________________________________________________');
  bloco(adulto ? 'Assinatura Eletrônica do Declarante — Gov.br' : 'Assinatura Eletrônica do Responsável Legal — Gov.br / ICP-Brasil', 10, true);
  bloco('Nome: ' + dados.nome + '\nCPF: ' + dados.cpf);
  return doc;
}

if (typeof module !== 'undefined') module.exports = { gerarTermo };
