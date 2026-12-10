# Controle de Equipamentos - Claro

App em HTML para o controle diário de equipamentos do técnico de telecom, com leitura dos dados da etiqueta do EMTA / ONT.

**Versão 3.0 — 09/12/2026 23:41**
Criado por: Fernando Sato

## Como usar

1. Extraia todos os arquivos deste ZIP para a mesma pasta.
2. Abra o arquivo `index.html` no navegador do celular ou do computador (recomendado: Chrome).
3. Não separe o `index.html` do `logo.png` — a logo ao lado do título é carregada desse arquivo.

Não precisa instalar nada nem ter servidor. Os registros ficam salvos no próprio navegador (localStorage), neste aparelho. Ao abrir a v3.0 pela primeira vez, os registros da v2.9 (ou anteriores) são trazidos automaticamente.

## Quantidades (junto com o Registro do dia)

Três cartões coloridos, atualizados a cada registro:

- **Total de equipamentos** — azul
- **Instalados (Cliente)** — verde
- **Reversas** — laranja

## Os 4 campos

1. **Número do contrato** (azul) — clique no campo para colar automaticamente o número que estiver na área de transferência.
2. **Movimentação** (verde) — dois botões: **Cliente** (verde quando ativo) e **Reversa** (vermelho quando ativo). Não há mais dropdown.
3. **Tipo de equipamento** (roxo) — EMTA (HFC), ONT (GPON), Decoder, Smartcard, Chip ou Mesh Wi-Fi.
4. **Código de barras** (vermelho) — digite o código. O tipo é reconhecido automaticamente ao digitar. **O código de barras é o mesmo código do CM MAC**: ao digitar um código de 12 caracteres hex, o campo CM MAC é preenchido sozinho; e ao ler a etiqueta, o CM MAC lido preenche o campo 4.

Cada campo tem uma cor diferente para diferenciar. Os campos da etiqueta e do acesso também têm cores próprias (ver seções abaixo).

## Acesso ao equipamento

Na seção **2. Acesso ao equipamento** (agora acima dos dados da etiqueta):

- **Password** (rosa) — campo fixo, em primeiro lugar na seção, sempre com `Claro_123456789` dentro. Não muda ao carregar registro nem ao ler a etiqueta. **Clicar em qualquer campo desta seção copia o valor dele** para a área de transferência (serve para colar a senha onde precisar).
- **Usuário — 192.168.0.1** e **Senha — 192.168.0.1** (índigo). As senhas da etiqueta são **alfanuméricas e o tamanho varia por modelo**: a do painel tem de 12 a 15 caracteres (ex.: `9877E7BA580F`, `89xRRKVK729ykwq`) e muitas vezes é igual ao CM MAC. Não há mais restrição de só números nem de tamanho fixo — o campo aceita letras e números e mostra a contagem de caracteres.
- **Usuário da rede Wi-Fi** e **Senha da rede Wi-Fi** (verde). A senha do Wi-Fi também é **alfanumérica, de 8 a 12 caracteres** (ex.: `E7BA580F`, `Y8UEC48gwf`, `vHURGZAZTX`). Se a etiqueta não trouxer um usuário de Wi-Fi separado, o app usa o SSID 2.4 GHz como usuário.
- **SSID 2.4 GHz e 5 GHz**: não aparecem mais como campos no formulário — continuam sendo lidos da etiqueta, salvos no registro, mostrados na lista e exportados. Ambos começam com `CLARO_` ou `NET_`.

## Dados da etiqueta (EMTA / ONT)

Na seção **Dados da etiqueta**, depois da seção de Acesso:

- **Fabricante** e **Modelo** (ciano/verde-água)
- **DOCSIS** e **Fabricação** (laranja)
- **S/N** — número de série (rosa)
- **Input** — alimentação, ex.: 12V — 1.5A (amarelo)
- **CM MAC** e **EMTA MAC** (azul-claro)

### Carregar foto da etiqueta

O botão **📷 Carregar foto da etiqueta** fica no **topo** do cadastro, antes dos 4 campos. Ao escolher a foto:

1. A foto aparece logo abaixo do botão, no topo do cadastro, e fica salva junto com o registro.
2. O app tenta ler a etiqueta sozinho (OCR, pela internet na primeira vez) e preencher: fabricante, modelo, DOCSIS, fabricação, S/N, Input, CM MAC, EMTA MAC, **usuário e senha do painel 192.168.0.1, usuário e senha do Wi-Fi e os SSIDs `CLARO_...` / `NET_...`**. Cada dado é procurado junto do rótulo dele na etiqueta. A senha do painel tem sempre MAIS DE 8 caracteres e fica sempre ABAIXO das linhas do IP 192.168.0.1 e do usuário — é essa a regra que decide qual "Senha:" é a do painel. A senha do Wi-Fi é o valor da linha "Senha Wi-Fi" (ou da "Senha" junto de um SSID). O "_" (underline) é respeitado: se o OCR ler "CLARO BA580F", o app junta para "CLARO_BA580F". O número da ANATEL nunca é usado como senha. Números com espaço no meio (ex.: `1234 5678 9012`) e senhas na linha de baixo do rótulo também são lidos. Se a etiqueta não trouxer um usuário de Wi-Fi separado, o app usa o SSID 2.4 GHz como usuário.
3. Depois da leitura o app diz o que encontrou e o que faltou (ex.: "Faltando: senha do Wi-Fi, SSID 5 GHz"). Se faltar algo, toque em **🔁 Tentar ler a etiqueta de novo** — a segunda leitura usa a foto original e costuma pegar o que a primeira não pegou.
4. O texto lido aparece em "Texto lido da etiqueta (OCR)" para conferência.
5. Se a leitura não conseguir identificar algum campo, preencha manualmente — a foto continua salva.

**Confira todos os campos antes de salvar.** A leitura automática pode trocar letras por números (ex.: O por 0) na etiqueta. Para a leitura funcionar melhor: fotografe a etiqueta de frente, bem iluminada, sem brilho e com a etiqueta ocupando boa parte da foto.

Botões da seção de Acesso (lado a lado, mesmo tamanho):

- **Entrega (Reversa)** — registra dia e hora da entrega no registro de Reversa selecionado.
- **↩ Desfazer** — volta a última alteração (salvar, excluir, entrega, duplicar ou importar).

Nesta seção **não há botão Carregar registro** — ele ficou só na seção de cadastro.

## Registro do dia

Na seção **3. Registro do dia**, cada registro mostra **somente**: contrato, Reversa (só aparece quando for Reversa), equipamento, código e data do registro. Os outros dados (etiqueta, S/N, MACs, Wi-Fi, usuário e senha) continuam salvos no registro e exportados, mas não aparecem na lista. Clicar no registro seleciona ele; os botões Carregar, Entrega (só quando Reversa), Desfazer, Duplicar e Excluir ficam dentro de cada registro.

Botões no topo da seção (para o registro selecionado na lista):

- **Entrega (Reversa)** — roxo
- **↩ Desfazer** — amarelo/ocre
- **⧉ Duplicar** — verde-água: copia o registro selecionado com nova data, sem a entrega
- **Excluir selecionado** — vermelho

Na linha de cada registro também há os botões **Carregar**, **Entrega**, **Desfazer** (desfaz a entrega daquele registro), **Duplicar** e **Excluir**.

Na seção de cadastro **não há botão Excluir** — a exclusão é feita na lista, pelo botão da linha ou por "Excluir selecionado".

**Desfazer:** o botão global desfaz a última alteração da lista inteira. O "Desfazer" da linha remove apenas a entrega daquele registro.

## Funções

- **Código de barras digitado** — digite o código no campo 4; o tipo de equipamento é reconhecido automaticamente ao digitar, quando o padrão é identificado.
- **Mira em + (novo na 1.4)** — ao abrir a câmera, um sinal de **+** vermelho aparece no centro da imagem, sobre uma área de mira destacada. **Só é lido o código de barras que estiver na mira**: o app verifica a posição do código detectado e só aceita aquele cujo centro estiver dentro da área central da mira (60% da largura × 38% da altura, centrada no +). Se houver outro código visível fora da mira, ele é ignorado e o app mostra "Codigo fora da mira: centralize o sinal + sobre o codigo de barras para ler." — basta centralizar o + no código desejado.
- **Reconhecimento automático do tipo** — ao digitar o código, o app tenta identificar o equipamento e já seleciona o tipo:
  - Começa com `8955` ou tem 19–20 dígitos (ICCID) → **Chip**
  - Contém `MESH` → **Mesh Wi-Fi**
  - Contém `GPON`/`ONT` ou começa com ALCL, HWTC, ZTEG → **ONT (GPON)**
  - Contém `EMTA`/`HFC`, ou código hexadecimal de 12 caracteres (MAC) → **EMTA (HFC)**
  - Contém `CARD` ou começa com `SC`, ou 11–12 dígitos → **Smartcard**
  - Contém `DEC`, ou 14–15 dígitos → **Decoder**
  - Se não reconhecer, escolha o tipo manualmente no campo 3.
- **Salvar registro** — grava contrato, movimentação, tipo, código, dados da etiqueta, acesso e foto, com dia e hora do registro.
- **Carregar registro** — selecione um registro na lista e clique em "Carregar registro", ou use o botão "Carregar" da própria linha, para trazer os dados de volta aos campos.
- **Buscar** — filtre a lista por contrato, código, S/N, MAC, modelo ou tipo.

## Importar e exportar

- **Exportar JSON** — baixa `equipamentos.json` com todos os registros (inclui etiqueta, acesso e Wi-Fi; a foto vai como texto, se houver).
- **Exportar CSV** — baixa `equipamentos.csv` (separador `;`, abre no Excel) com todas as colunas, incluindo fabricante, modelo, DOCSIS, fabricação, S/N, Input, CM MAC, EMTA MAC, usuário/senha do painel, usuário/senha do Wi-Fi e SSIDs.
- **Exportar PDF** — abre a impressão do navegador; escolha **"Salvar como PDF"**.
- **Importar JSON/CSV** — botão "Importar JSON/CSV": selecione um arquivo exportado anteriormente. Atenção: a importação substitui a lista atual de registros (pode ser desfeita com Desfazer).

## Tema

Tema escuro com vermelho Claro, logo ao lado do título "Controle de Equipamentos" e botões coloridos por função (verde salvar, azul carregar, rosa foto, roxo entrega, amarelo desfazer, verde-água duplicar, vermelho excluir, laranja exportar, azul-petróleo importar).

## Rodapé e versões

Rodapé fixo do app: "Criado por: Fernando Sato — Versão 3.0 — 09/12/2026 23:41"

A cada atualização, a versão sobe +0.1 e a data/hora do rodapé é atualizada.

- Versão 1.0 — 28/11/2026 20:37
- Versão 1.1 — 06/12/2026 21:11
- Versão 1.2 — 06/12/2026 21:25 — versão HTML avulsa (arquivo único para navegador) com README, distribuída em ZIP.
- Versão 1.3 — 06/12/2026 21:28 — dados da etiqueta EMTA/ONT (fabricante, modelo, DOCSIS, fabricação, S/N, Input, CM MAC, EMTA MAC), acesso 192.168.0.1 (senha 12 dígitos) e Wi-Fi (senha 8 dígitos, SSID 2.4/5 GHz CLARO_/NET_), foto da etiqueta com leitura automática (OCR), contadores Total / Instalados / Reversas, botões Entrega, Desfazer e Duplicar no registro do dia, botões reorganizados por seção e campos coloridos.
- Versão 1.4 — 06/12/2026 21:38 — mira em sinal de + no centro da câmera: só lê o código de barras que estiver na mira.
- Versão 1.5 — 06/12/2026 21:46 — correção da leitura da etiqueta: usuários e senhas agora são procurados junto do rótulo deles (antes a senha pegava o primeiro número da etiqueta, que era o S/N ou o MAC, e os usuários nem eram procurados); números com espaço no meio e senhas na linha de baixo do rótulo; foto pré-processada (contraste) antes do OCR, segunda leitura automática na foto original quando falta algo, aviso dizendo o que foi encontrado e o que faltou, e botão "Tentar ler a etiqueta de novo".
- Versão 1.6 — 06/12/2026 22:10 — fim da restrição de dígitos: as senhas são alfanuméricas e com tamanho variável (painel 12–15, Wi-Fi 8–12 caracteres), sem travar em só números; corrigido o erro que colocava o número da ANATEL como senha do painel (o ANATEL nunca é usado como senha); cada "Senha:" é decidida pelo que vem antes dela na etiqueta; senha do painel e do Wi-Fi conferidas com o CM MAC (a do painel muitas vezes é o próprio CM MAC e a do Wi-Fi, os últimos 8 caracteres dele), o que também corrige erros do OCR como 0 lido como O e 5/8 lidos como S; usuário do painel lido da linha própria ("Usuario:"/"Login:"); fabricantes KAON e HUMAX e modelos CG3000, HGJ310 e F@ST3895/3896 reconhecidos; testado com as 6 etiquetas reais enviadas (KAON, HUMAX, Sagemcom e Arris) — todos os campos certos.

## Arquivos deste ZIP

- `index.html` — o app completo
- `logo.png` — logo da Claro exibida no cabeçalho
- `README.md` — este arquivo
- Versão 1.8 — 06/12/2026 22:53 — campo fixo **Password** com `Claro_123456789` em primeiro lugar na seção Acesso ao equipamento.
- Versão 1.9 — 06/12/2026 23:18 — leitura do CM MAC corrigida na raiz: o OCR lia o CM MAC com letras trocadas (0 como O, 5/8 como S, 7 como T) e, sem o CM MAC, todas as correções que dependem dele falhavam (usuário virava CLARO_BASSOF, senha do painel virava ETBASBOF, senha do Wi-Fi virava E7BA550F). Agora o CM MAC é buscado pela palavra "CM MAC" dentro do retângulo e aceito mesmo com letras confusas, conferido com o EMTA MAC (os 10 primeiros caracteres são iguais) e com a senha do painel (que muitas vezes é o próprio CM MAC). Campo 2 agora são dois botões Cliente/Reversa, sem dropdown. Clicar num campo do Acesso copia o valor dele. Registros do dia em lista com quebra de linha (um dado por linha). O código de barras do campo 4 é o mesmo código do CM MAC: ao digitar, preenche o CM MAC; ao ler a etiqueta, o CM MAC preenche o campo 4.
- Versão 2.0 — 06/12/2026 23:59 — confusão 5 com 8: testado o OCR de verdade na foto da etiqueta — o pré-processamento atual (escala + contraste) já é o melhor (binarizar, dar nitidez ou ampliar 3x pioram a leitura), então ele não mudou; o que mudou foi a correção: o OCR também lê 5 como G e 6, e 8 como S/B — essas trocas agora entram no acerto pelo CM MAC (G vale 5 ou 6); CM e EMTA MACs agora são conferidos digito a digito nos 10 primeiros caracteres, e quando discordam em 5/6/8 a senha do painel desempata (sem ela, vale o CM MAC) — no teste, o EMTA lido como ...6813 voltou a ...5813; e se CM e EMTA continuarem sem bater, o app avisa na leitura para conferir antes de salvar. Registros do dia mostram somente contrato, Reversa (quando for), equipamento, código e data do registro.
- Versão 2.1 — 07/12/2026 00:08 — visual copiado do app simples (fotos): cabeçalho com a quantidade de equipamentos do dia no canto superior direito ("N hoje"), três cartões de contadores — Cliente (azul), Reversa (amarelo) e Entregas pendentes (vermelho); campo 3 Tipo de equipamento agora são botões (EMTA HFC, ONT GPON, Decoder, Smartcard, Chip, Mesh Wi-Fi) em vez de dropdown — tocar num botão escolhe o tipo, e o tipo continua sendo reconhecido sozinho ao ler/digitar o código ou ler a etiqueta; campo 1 com botão azul de colar o contrato; botão vermelho grande "Ler código de barras com a câmera" (abre a câmera com a mira em + e lê o código sozinho); seção Importar e exportar com Importar (laranja), JSON (roxo), CSV (verde) e PDF (vermelho); seção Registros com busca e filtros Todos / Cliente / Reversa / Entregas pendentes, e cada registro em cartão com os tipos e a data ("Registrado em ... • hoje às ..."), botões Carregar, Entrega (verde, só quando Reversa), Desfazer (só quando já tem entrega), Duplicar e Excluir. Botões Cliente/Reversa agora azuis/amarelos como nas fotos. Os registros continuam mostrando somente contrato, Reversa (quando for), equipamento, código e data do registro; o resto continua salvo e exportado.
- Versão 2.2 — 07/12/2026 00:20 — limpeza do formulário: removido o botão azul de colar ao lado do contrato (tocar no campo já cola sozinho); removidos os textos de instrução abaixo dos campos 1 e 4; removidos o botão e a função "Ler código de barras com a câmera" — a leitura passa a ser só pela foto da etiqueta (botão Carregar foto), que também preenche o código de barras pelo CM MAC. Correção do botão Carregar foto: ele era um rótulo em volta de um campo escondido, que em alguns celulares não abria a escolha da foto — agora é um botão de verdade que abre a câmera/galeria direto.
- Versão 2.3 — 07/12/2026 00:37 — botão Carregar foto refeito de novo: agora o campo de arquivo fica invisível POR CIMA do botão, então o toque cai direto nele e o celular abre a câmera/galeria sozinho, sem depender de JavaScript. ATENÇÃO: o endereço satoclaro.github.io/Claro não existe mais (o repositório "Claro" não existe no GitHub) — o app está publicado em satoclaro.github.io/Claro-Estoque2/, que ainda estava na versão 1.9. Subir os arquivos deste ZIP na raiz do repositório Claro-Estoque2 e abrir esse endereço; o rodapé tem que mostrar Versão 2.3.
- Versão 2.4 — 07/12/2026 00:55 — foto escolhida aparece NA HORA (pré-visualização imediata com URL.createObjectURL, antes da leitura do arquivo) e mensagem 'Foto escolhida — lendo a etiqueta, aguarde...' aparece logo ao escolher; erro de leitura do arquivo agora mostra mensagem na tela em vez de não acontecer nada. Feito porque na 2.3, no celular, depois de escolher a foto nada aparecia.
- Versão 2.5 — 07/12/2026 01:09 — CORREÇÃO: ao carregar uma segunda foto, os campos agora são limpos antes da leitura nova — antes o leitor só preenchia campos vazios, então a segunda etiqueta não atualizava nada e o contador dizia '14 campos preenchidos' mesmo sem trocar nenhum valor. Removidos os 3 cartões de quantidades acima de 'Novo registro'. Os contadores de Registros (Total, Instalados, Reversas) viraram botões de filtro, com um 4º botão Pendentes; os botões de filtro antigos (Todos/Cliente/Reversa/Entregas pendentes) foram removidos.
- Versão 2.6 — 07/12/2026 01:28 — novo botão '📸 Tirar foto da etiqueta' que abre a câmera direto, sem passar pela galeria (caminho alternativo quando a escolha da galeria não entrega a foto ao app). Diagnóstico na tela: ao tocar num botão de foto aparece 'Abrindo a câmera/galeria...'; ao escolher, aparece 'Foto escolhida: <nome> — lendo a etiqueta, aguarde...'; se a foto não chegar ao app, aparece mensagem avisando. Feito porque na 2.5, no celular, a foto escolhida na galeria não carregava — mas testado no navegador em 07/12 01:29 o fluxo da 2.5 FUNCIONOU de ponta a ponta no endereço .../Claro-Estoque2/v3/ (pré-visualização imediata, OCR leu 13 campos, sem erros), então o problema está no celular/navegador dele.
- Versão 2.7 — 07/12/2026 02:00 — senha com caractere impossível (ex.: '/' lido pelo OCR) é descartada em vez de ser salva errada — vira 'Faltando' e a leitura tenta de novo sozinha; Salvar registro agora salva mesmo com campos vazios ou código duplicado (sem o alerta que bloqueava); botão 'Tirar foto da etiqueta' removido; novo filtro Entregues (roxo) com selo verde '✓ Entregue' no cartão; ao marcar uma Entrega o filtro muda sozinho para Entregues para o registro aparecer como entregue (antes ele sumia da lista de Pendentes e parecia que o botão não funcionava); botão 'Entrega (Reversa)' da seção Acesso agora acha o registro pelo código de barras do formulário quando nenhum cartão está selecionado; botão '🌐 Acessar 192.168.0.1' acima do campo Password na seção Acesso.
- Versão 2.8 — 07/12/2026 02:16 — CORREÇÃO DO SALVAMENTO: o registro guardava a foto original inteira (vários MB) e, com 9 registros, o armazenamento do navegador encheu — o Salvar falhava em silêncio, sem mensagem e sem gravar nada. Agora o registro guarda só uma miniatura da foto (máx. 1000px) e, se o armazenamento ainda estiver cheio, o app salva o registro sem a foto e avisa na tela em vez de falhar em silêncio; se nem sem foto couber, mostra 'Não consegui salvar: armazenamento cheio. Exporte e apague registros antigos.' O Salvar só confirma ('Registro salvo.') quando a gravação realmente aconteceu.
- Versão 2.9 — 07/12/2026 02:21 — o registro NÃO guarda mais a foto (a foto continua aparecendo na tela e sendo lida pelo OCR, mas não é mais salva junto com o registro, para não sobrecarregar o armazenamento). Registros antigos que já têm foto continuam mostrando a foto ao carregar; ao salvar de novo, a foto não é mais guardada.
- Versão 3.0 — 09/12/2026 23:41 — FUNÇÕES DO PRINT + GPS INCORPORADAS: cada registro agora guarda GPS (latitude, longitude, precisão e se foi manual). O GPS é capturado sozinho quando a foto da etiqueta é escolhida (junto com o OCR) e pode ser capturado de novo com o botão 'Capturar GPS'; se o GPS estiver bloqueado, há coordenadas manuais (colar '-23.4865, -46.7254' ou digitar latitude/longitude). O cartão do registro mostra o link 'Ver no Maps'. Botão 'Enviar p/ Drive' no formulário e em cada cartão: envia a foto da etiqueta compactada (máx. 800px, igual ao Print + GPS, leve para o 4G) com o GPS para a pasta do Google Drive e registra na aba Registros_GPS da planilha, com o contrato como nome do lugar; se não houver foto, envia só o GPS. A URL do Web App e a pasta do Drive já vêm preenchidas (as mesmas do Print + GPS v1.5) e podem ser alteradas na seção 'Google Drive & Planilha', que também tem 'Testar envio'. Registros enviados ganham o selo 'Enviado ao Drive' e o link do arquivo. O CSV exportado agora inclui lat, lng, accuracy, gpsManual e driveUrl.
