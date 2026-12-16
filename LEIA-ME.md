# VYLON STUDIO — Alpha 0.1
16 de dezembro de 2026 · PWA independente · Português (Brasil)

Central literária pessoal, criada para uso em Android, com os mesmos recursos no celular
e no tablet. Banco inicialmente vazio: nenhum personagem, lugar ou fato do cânone foi criado.

## Instalar: hospedagem gratuita pelo GitHub Pages

O aplicativo não exige Node.js, Android Studio, APK, servidor próprio ou banco remoto.
Ele é composto de arquivos estáticos. Os dados escritos ficam no navegador/dispositivo;
não são enviados ao GitHub pelo aplicativo.

1. Extraia o ZIP usando o gerenciador de arquivos do Android.
2. Acesse https://github.com pelo Chrome e entre na sua conta. Se necessário, use a opção
   "Versão para computador" do menu do Chrome, de preferência no tablet.
3. Crie um repositório público chamado, por exemplo, vylon-studio. No GitHub Free, Pages
   está disponível para repositórios públicos. Se desejar, inicialize com um README.
4. Abra o repositório e use Add file > Upload files. Envie **o conteúdo da pasta
   vylon-studio**, não o arquivo ZIP nem a pasta inteira como subpasta. Os arquivos
   index.html, app.js, model.js, style.css, manifest.webmanifest e sw.js devem ficar
   na raiz do repositório. A pasta icons deve manter seus três arquivos PNG.
   LEIA-ME.md e tests são opcionais para a hospedagem.
   Se o seletor Android não permitir enviar pastas preservando a estrutura, use
   Add file > Create new file para criar icons/.keep, confirme a criação, abra
   a pasta icons e envie os três PNG ali.
5. Confirme o envio (Commit changes) na branch main.
6. Em Settings > Pages, em Build and deployment, selecione Deploy from a branch,
   escolha main e /(root), e salve. Aguarde a conclusão.
7. Abra o endereço HTTPS apresentado pelo GitHub Pages. Em geral é
   https://SEU-USUARIO.github.io/vylon-studio/ (substitua pelo seu usuário real).
8. No Chrome do Android, aguarde o aplicativo carregar. No menu do navegador,
   selecione Adicionar à tela inicial ou Instalar aplicativo, conforme a opção disponível.
9. Abra VYLON Studio pelo ícone instalado. Em Backups, confira a preparação offline.
   Ative o modo avião e feche/reabra o aplicativo para validar antes de escrever conteúdo real.
10. Repita os passos 7 a 9 no tablet com o mesmo endereço.

Documentação oficial:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid

**Importante:** o repositório público contém apenas o código do aplicativo, nunca os
seus backups, textos inéditos ou imagens da obra. Não publique arquivos de backup.
Não há autenticação/criptografia no aplicativo ou nos backups. Use o bloqueio do
dispositivo e mantenha arquivos pessoais em local protegido.

## Usar

- Painel: contagem dos registros e atalhos para módulos.
- Nova ideia: escreva imediatamente sem classificá-la; fica na caixa de entrada.
- Universo, nações, personagens, cronologia, volumes, capítulos, roteiros e galeria:
  registros editáveis, com título, texto, etiquetas, status, data/ordem, vínculo e imagem.
  Na cronologia, a ordem é alfanumérica do campo data/era; use números com zeros à
  esquerda ou datas ISO para obter ordem previsível.
- Para organizar uma ideia, altere o módulo no editor. Para relacionar capítulos
  a volumes ou roteiros a capítulos, utilize o campo de vínculo.
- Cânone: lista registros aprovados por você. Escolha Canônico explicitamente;
  nenhum rascunho é aprovado sozinho.
- Modo escritor: oculta campos secundários e amplia a área de texto.
- Pesquisa: por texto, título, etiquetas e demais campos; não depende de conexão.
- Histórico: revisões autossalvas após breve pausa na digitação, com restauração.
  O histórico não é de cada tecla digitada. Aguarde "Salvo no dispositivo" antes de
  fechar ou trocar de dispositivo. O botão Salvar força a gravação.
- Lixeira: exclusões são reversíveis e propagam por backup, preservando históricos.
- Galeria: anexe uma imagem PNG, JPG, WEBP ou GIF de até 8 MB por registro.
  Para guardar várias imagens, crie vários registros. Imagens também são opcionais
  em todos os demais tipos de registros.

## Transferência bidirecional
1. Celular: Backups > Exportar JSON.
2. Envie o arquivo ao tablet por Quick Share, cabo ou armazenamento pessoal.
3. Tablet: Backups > Selecionar backup > confirme a importação.
4. Edite no tablet e exporte um novo JSON.
5. Celular: importe o JSON novo. Não será necessário zerar o acervo.
6. Se o mesmo registro foi alterado de forma independente nos dois aparelhos,
   visite Conflitos, compare as versões e adote a desejada. As alternativas
   permanecem no histórico; não são descartadas automaticamente.
7. Salve regularmente uma cópia em local separado. Importar o mesmo backup duas
   vezes não deve aumentar a quantidade de revisões.

O backup é completo, não uma sincronização automática. A importação é incremental:
identifica cada revisão por um ID único, preserva a ascendência e acrescenta apenas
revisões não existentes. Não depende do relógio do aparelho para decidir conflitos.

## Cuidados e atualizações
- IndexedDB é armazenamento local por endereço/origem. Não apague os dados
  do site, não use navegação anônima e não mude o endereço sem exportar backup.
- Mesmo com armazenamento persistente concedido, mantenha cópias externas.
  Não existe limite garantido de espaço: depende do navegador e do aparelho.
- Em futuras atualizações, mantenha o repositório e URL; exporte um backup ANTES
  de atualizar. Para publicar outra versão, substitua os arquivos e altere
  a constante CACHE em sw.js. Abra o app online e reabra após a atualização.
- O tamanho do backup pode crescer com imagens e histórico; prefira imagens
  otimizadas e faça exportações periódicas.
- O editor de páginas/quadrinhos, balões e exportação gráfica em PDF pertencem
  a uma fase posterior, não estão incluídos nesta Alpha literária.

## Checklist de aceitação no Android (use dados fictícios)
[ ] Instalar no celular e tablet pelo mesmo endereço HTTPS.
[ ] Criar ideia, editar texto e título, aguardar confirmação, fechar e reabrir.
[ ] Criar volume, capítulo vinculado e roteiro; localizar por pesquisa.
[ ] Anexar imagem e marcar um registro como Canônico.
[ ] Ativar modo avião e reabrir; editar e salvar offline.
[ ] Exportar backup do celular e importar no tablet.
[ ] Editar o mesmo registro nos dois aparelhos de forma independente.
[ ] Exportar do tablet e importar no celular; confirmar as duas versões no módulo Conflitos.
[ ] Adotar uma versão; confirmar a outra no histórico e exportar novamente.
[ ] Reimportar o mesmo arquivo; verificar que não foram criadas duplicidades.
[ ] Excluir um registro e recuperá-lo da lixeira.

## Validação técnica
Os arquivos JavaScript foram verificados com Node.js e a lógica de revisões foi testada
para importação incremental, conflito, resolução, reimportação e backup inconsistente.
Execute opcionalmente: node tests/model.test.cjs.
Não foi possível executar o teste de navegador neste ambiente; teste a instalação,
IndexedDB, interface e offline no Android antes de confiar conteúdo único ao aplicativo.
