# Site institucional MC-RP — GitHub Pages

Site estático pronto para publicar em `https://git-mc-rp.github.io/mc-rp/`.

## Arquivos

- `index.html`: página principal.
- `contato.html`: contato com o responsável e acesso ao Discord de tickets.
- `privacidade.html`: Política de Privacidade abrangendo servidores MC-RP e integração etária Epic/KWS.
- `styles.css`: identidade visual responsiva compartilhada.
- `assets/`: pena oficial da MC-RP®, logotipo, brasão e banner de Cívora.

A página descreve o fluxo previsto entre Epic KWS, Discord e Minecraft. O bot e a integração de permissões do servidor são serviços externos a este site estático.

## Como publicar

1. Crie (ou abra) o repositório `git-mc-rp/mc-rp`.
2. Envie **todos os arquivos na raiz** da branch `main` (ou na branch escolhida).
3. Em **Settings > Pages > Build and deployment**, selecione **Deploy from a branch** e `main` / `(root)`; salve.
4. Após o GitHub concluir a publicação, confira:
   - https://git-mc-rp.github.io/mc-rp/
   - https://git-mc-rp.github.io/mc-rp/contato.html
   - https://git-mc-rp.github.io/mc-rp/privacidade.html
5. No cadastro de marca do Kids Web Services, utilize a **URL completa da política** `https://git-mc-rp.github.io/mc-rp/privacidade.html`.

## Checklist operacional e jurídico antes de divulgar

- [ ] Verificar se o funcionamento efetivo dos plugins, backups, Pterodactyl, proxy, Discord e serviços terceirizados corresponde ao que está escrito na política.
- [ ] Definir e documentar revisão periódica da necessidade de manter IPs associados a contas, inclusive inativas; a política não estabelece exclusão automática após 12 meses.
- [ ] Eliminar ou anonimizar IPs e históricos que deixarem de ser necessários para segurança das contas ou identificação de duplicidades; a existência da conta não autoriza retenção indefinida.
- [ ] Restringir o acesso aos IPs e manter registro das justificativas para conservação em casos excepcionais.
- [ ] Determinar prazos concretos para logs técnicos e de chat, evitando retenção desnecessária.
- [ ] Avaliar a incidência do artigo 15 do Marco Civil (se aplicável: 6 meses de registros de acesso a aplicações).
- [ ] Avaliar e documentar a base legal e o teste de balanceamento para uso de IP na segurança/duplicidade, especialmente no caso de adolescentes.
- [ ] Confirmar requisitos aplicáveis do ECA Digital, proteção de menores e o consentimento parental quando necessário.
- [ ] Confirmar quais módulos do KWS foram de fato habilitados. Verificação de adultos ≠ comprovação automática de idade de adolescentes.
- [ ] Validar que não há gravação sistemática de chat de voz (ou detalhar a prática se for implementada).
- [ ] Definir rotinas de exercício de direitos, inclusive revisão e exclusão de IP e tratamento de denúncias.
- [ ] Revisar juridicamente o texto antes de tratá-lo como política final.

A página foi produzida sem JavaScript, formulários, bibliotecas externas, fontes remotas ou ferramentas de analytics.

**Responsável pela privacidade:** Gabriel Araujo (@Lufano). Contato: mine.mcrp@gmail.com.
Site institucional MC-RP

## Aba Verificação

Publique a pasta `verificacao` inteira junto com as páginas da raiz. Os termos são gerados no navegador e o fluxo KWS descrito na página inicial continua disponível. Revise a declaração de maioridade, marcada como rascunho, antes do uso oficial. O botão de envio depende de um serviço HTTPS com armazenamento privado e acesso autenticado na VPS. Enquanto esse serviço não estiver configurado, a página oferece apenas geração e download do termo e o link para assinatura pelo Gov.br.
