# Configuração — Etapa 2 do banco de dados Claro

A ideia do projeto é um banco de dados de clientes, equipamentos e
localização, feito por partes. Etapa 1 foi a O.S (atividade do cliente).
Esta é a Etapa 2: a configuração do equipamento (EMTA/ONT) daquele
cliente, com a localização onde ele está.

Seção nova, no mesmo padrão da O.S. Foto da etiqueta do EMTA/ONT, OCR
preenche os campos, conferência na tela, GPS do local e envio para o
Google.

**Versão 1.6 - 11/12/2026 09:08.** Só correção de rótulo: o
README e a página citavam a versão errada do Code.gs em dois
lugares, e o certo é v2.1 (o arquivo do pacote). Nenhuma mudança de
funcionamento.

**Versão atual: 3.4 - 14/12/2026 18:05 (especial).** Catálogo de fabricantes da Claro (configuraraparelhos.claro.com.br/fabricantes) conectado à leitura da etiqueta: 91 aparelhos (37 de TV + 54 de internet fixa) embutidos na página com foto e tipo. Ao carregar a foto da etiqueta da galeria, fabricante+modelo lidos pelo OCR são conferidos no catálogo (inclusive confusões do OCR, ex. CG3O00 vira CG3000, e modelo citado no texto bruto), a grafia oficial substitui a lida e o tipo sai automático — EMTA (HFC) se DOCSIS/CM MAC, ONT (GPON) se PON/GPON/fibra ou modelo ONT conhecido, Decoder, Mesh Wi-Fi, Controle remoto; sem sinal claro fica "Modem Wi-Fi", sem chutar. Cartão "Equipamento reconhecido" abaixo do status da leitura, com foto, tipo e link dos tutoriais oficiais do aparelho; resumo Foto 1/Foto 2 e histórico mostram o tipo. Tipo vai no envio, CSV/JSON e histórico; na planilha é a coluna nova "Tipo de Equipamento" no fim da aba Configuracao (31 colunas) via Code.gs **v2.5** — com o script antigo o envio continua igual, só a coluna nova fica de fora até colar o v2.5, rodar "configurar" e implantar como nova versão na mesma implantação AKfycbzSc1... Testado fora do aparelho em 11 casos (CG3000, CG3O00, S4KW1 Decoder, H3601P Mesh, G-2425G-A ONT, F@ST 3896 EMTA, HP610 com/sem PON, modelo só no texto bruto, Voz, modelo fora do catálogo). Falta subir e testar no celular com etiqueta de verdade.

**Versão 3.3 - 13/12/2026 00:31 (especial).** Na mensagem de envio, cada linha (Configuração e O.S) ganhou o link "Abrir foto" ao lado do "Abrir planilha", a pedido dele. A v3.2 foi testada e aprovada no celular dele em 13/12/2026 00:30, já publicada no GitHub Pages: as 2 fotos selecionadas juntas, O.S reconhecida (WO 88412|128171418, nome/contrato + 10 informações), etiqueta Kaon CG3000 reconhecida (13 de 23 campos, acesso completo) e as duas enviadas, cada uma para sua aba, com foto no Drive.

**Versão 3.2 - 13/12/2026 00:25 (especial).** As 2 fotos de uma vez (pedido dele): o botão virou "📷 Fotos da O.S e da etiqueta" com seleção múltipla — seleciona a da O.S e a da etiqueta juntas na galeria e as duas leituras começam ao mesmo tempo, cada uma reconhecida e guardada no seu lugar, com resumo "Foto 1 / Foto 2" no fim (na ordem selecionada, mesmo se uma terminar antes). Uma foto só continua funcionando igual. Texto bruto junta as duas leituras com cabeçalho e o "Reaproveitar texto" reaproveita cada parte; "Ler as fotos de novo" relê as duas. Se selecionar duas do mesmo tipo, avisa e fica a última. Câmera continua uma foto por vez (limite do aparelho). Testado simulando as duas leituras em paralelo. Falta subir e testar no celular.

**Versão 3.1 - 13/12/2026 00:18 (especial).** Um botão só, "📷 Foto da O.S ou da etiqueta" (pedido dele logo depois da v3.0): a página reconhece pelo texto lido se é O.S (Contrato/WO/atividade) ou etiqueta (CM MAC/DOCSIS/192.168.0.1) e guarda cada foto no seu lugar, em qualquer ordem. E o resto da O.S vai para a planilha também (ele confirmou): os 13 campos da atividade vão para a aba "os2" com a foto da O.S (WO_contrato_data.jpg), e a Configuração para a aba "Configuracao" com a foto da etiqueta — um toque em Enviar manda as duas; se faltar campo crucial, manda só a O.S e avisa; se uma parte falhar ou já foi enviada sem mudar nada, o próximo envio manda só a que faltou, sem duplicar linha. GPS captura ao reconhecer a etiqueta. Limpar formulário/histórico limpa a O.S guardada. Code.gs não muda (já gravava os dois tipos). Conferido: parseOS completo idêntico ao parseWO original nos 13 campos, detecção O.S×etiqueta em 7 casos, payload/chave anti-duplicado. Falta subir e testar no celular com O.S e etiqueta de verdade.

**Versão 3.0 - 13/12/2026 00:14 (especial).** Leitura da O.S incorporada: botão "📷 Foto da O.S (nome e contrato)" acima do "📷 Foto da etiqueta", com a mesma leitura da seção O.S (nome = linha logo acima do "Contrato", contrato só com os números). A foto da O.S só preenche Nome e Contrato — não vai no envio, não substitui a foto da etiqueta (em qualquer ordem) e não captura GPS; quem vai para planilha/Drive continua sendo a foto da etiqueta, e ler a etiqueta não apaga nome/contrato. "Ler a foto de novo" e "Reaproveitar texto" respeitam a última foto/texto (O.S ou etiqueta). Conferido contra o parser original da O.S em 7 casos (incl. o caso real leticia/424203261) — mesmo nome/contrato. Falta o teste no celular dele com uma O.S de verdade.

**Versão 2.9 - 12/12/2026 23:43 (especial).** Botão "Abrir painel 192.168.0.1" acima do "Capturar GPS" (saiu do meio do formulário, junto com o rótulo "Acesso rápido") e fora o texto "Preencha a rede e a senha do cliente para gerar o QR.".

**Versão 2.8 - 12/12/2026 23:34 (especial).** Mais limpeza de tela a pedido dele: um campo só "Rede Wi-Fi" e um "Senha do Wi-Fi" (o 5GHz saiu da tela; editar o campo único mantém o 5GHz coerente por baixo, trocando 2G por 5G no nome); Latitude, Longitude, Precisão GPS e GPS manual fora da tela (GPS automático continua capturando e enviando); mapa sem texto de explicação; seção "Enviar para o Google" removida — o envio é pelo botão do topo e o "Baixar esta linha em CSV" foi para a seção Histórico geral. Na tela ficam: Nome, Contrato, Senha fixa, acesso ao painel, usuário/senha do painel, Rede Wi-Fi e Senha do Wi-Fi.

**Versão 2.7 - 12/12/2026 23:17 (especial).** Pedido dele: sem o título "Localização" e sem o texto abaixo; botão "Capturar GPS" no fim da seção, ao lado de "Limpar formulário"; sem o texto de explicação da seção Wi-Fi do cliente; fora da tela os campos Fabricante, Modelo, DOCSIS, Serial (S/N), CM MAC, EMTA MAC, WiFi 2G MAC, WiFi 5G MAC, Fabricação e Alimentação. Os campos saíram só da tela: o OCR continua lendo, e os valores continuam indo para a planilha, histórico e mapa como antes. Na tela ficam Nome, Contrato, Senha fixa, acesso ao painel, usuário/senha do painel, rede/senha Wi-Fi 2.4 e 5GHz e os campos de GPS.

**Versão 2.6 - 12/12/2026 19:16.** GPS automático: ao carregar a foto da etiqueta, a localização é capturada sozinha, sem apertar o botão (pedido dele em 12/12/2026 19:14). O botão "Capturar GPS" continua para tentar de novo; se o GPS falhar, os valores que já estavam não são apagados e as coordenadas manuais seguem valendo.

**Versão 2.5 - 12/12/2026 18:54.** O link "Abrir planilha" agora abre direto na aba gravada (Configuracao na página da Configuração, os2 na O.S) — antes abria na primeira aba "os", vazia, e parecia que o envio tinha sumido (ele achou isso no celular em 12/12/2026 18:50; os dados estavam na aba Configuracao). Code.gs v2.4 devolve a URL já com o #gid da aba; as páginas completam o gid se o script antigo responder sem ele. Para o Code.gs v2.4 entrar: colar na implantação AKfycbzSc1... e implantar como nova versão nela mesma.

**Versão 2.4 - 12/12/2026 18:27.** URL do Web App fixada na implantação nova que ele criou e mandou em 12/12/2026 (AKfycbzSc1...), conferida respondendo "Projeto Claro — O.S + Configuracao + Galeria". A implantação antiga (AKfycbw9Zw...) ficou para trás: O.S (v1.5), Configuração (v2.4) e Galeria (v1.1) chamam a nova. Atualização futura do script é nova versão NESSA implantação, sem criar outra.

**Versão 2.3 - 12/12/2026 15:22.** Wi-Fi inteligente (band steering) é o modo padrão da seção do cliente: um nome e uma senha únicos, um QR personalizado só. Botão "2.4 e 5 separados" volta aos 4 campos e 2 QRs. O gerador de QR agora é próprio, embutido na página — antes dependia de biblioteca de CDN e, quando ela não carregava (internet fraca no campo), o QR simplesmente não aparecia, sem aviso. Encoder conferido decodificando a matriz de volta (formato, máscara, ECC e conteúdo) em 7 casos, incluindo acentos e nome/senha longos. Na planilha, o modo inteligente grava o mesmo nome/senha nas colunas 2.4 e 5 do cliente.

**Versão 2.2 - 12/12/2026 15:18.** Histórico geral persistente: os registros ficam salvos no aparelho e aparecem ao voltar para a página (antes o histórico era só da sessão e voltava vazio); ao abrir, a página também busca os arquivados na planilha em segundo plano e junta sem duplicar. Sem internet, mostra os salvos no aparelho e avisa. O botão "Carregar histórico da planilha" continua para atualizar na mão. Correção junto: cabeçalhos do CSV exportado agora têm as 30 colunas e o Code.gs embutido na página (template) foi sincronizado com o v2.3.

**Versão 2.1 - 12/12/2026 15:14.** O Wi-Fi do cliente agora também salva na planilha: 4 colunas novas no fim da aba Configuracao (SSID/Senha Cliente 2.4GHz e 5GHz), via Code.gs **v2.3** (o mesmo script da O.S + Configuração + Galeria, idêntico nos três pacotes). Rodar "configurar" uma vez acrescenta os cabeçalhos na aba que já existe, sem mexer nas linhas atuais. Histórico carregado da planilha restaura o Wi-Fi do cliente. Excel/CSV com as 30 colunas.

**Versão 2.0 - 12/12/2026 15:12.** Seção "Wi-Fi do cliente" refeita: campos próprios editáveis (rede e senha do cliente, 2.4GHz e 5GHz) para preencher depois de configurar o equipamento — o QR, o baixar PNG e o WhatsApp usam esses valores, nunca os de fábrica da etiqueta. Botão "5GHz igual ao 2.4GHz" copia nome e senha. Os campos de fábrica continuam indo para a planilha; o Wi-Fi do cliente fica no registro do histórico local (JSON/PDF levam junto) e não bloqueia o envio. Ler a etiqueta de novo não apaga o que foi digitado do cliente; limpar o formulário ou carregar outro registro limpa.

**Versão 1.9 - 12/12/2026 13:04.** Correção do texto bruto real de outra Kaon CG3000 (S/N F200010353E3C30, testada no celular em 12/12/2026 12:59): espaço no meio do CM MAC e da senha do painel, SENHA sem dois pontos, SSID sem os dois pontos da banda. O parser saiu de 7 para 14 campos preenchidos nesse texto (só a alimentação ficou vazia — a linha INPUT foi destruída). Teste: 251/251 campos. A etiqueta nova entrou no Excel/CSV (11 etiquetas).

**Versão 1.8 - 11/12/2026 21:14.** Correção das confusões do OCR no texto bruto real do celular do Fernando (Kaon nova nº 2, 11/12/2026 20:59): S confundido com 5, T com 7, "/" no lugar do 7, "7TC" juntado no MAC, modelo sem "Model" e "DOCSIS 231". O parser agora recupera todos os 15 campos da etiqueta desse texto (antes eram 9 de 23 no app). Teste: 222/222 campos.

**Versão 1.7 - 11/12/2026 20:46.** Correção do erro que o
Fernando achou no celular: a senha do painel sumia numa etiqueta Kaon
e o envio ficava bloqueado.

O que estava errado: numa etiqueta de duas colunas o OCR mistura as
colunas na mesma linha ("Senha: 9877E7C0CBE5 SSID 5GHz: ..."), e o
classificador jogava a senha do painel (12 dígitos) no campo da senha
do Wi-Fi 5GHz, deixando o painel vazio. O resgate pelo CM MAC também
falhava quando o OCR lia o 0 como O, porque o `hex12` apagava o O em
vez de trocar por 0 — o CM MAC ficava com 11 dígitos e todas as
correções pelo CM MAC morriam. E o usuário "CLARO C0CBE5" (o "_" lido
como espaço) era cortado em "CLARO_".

O que mudou no parser (v1.9):

- Valor partido por espaço: CM MAC e senha lidos como `9877E 7065469` agora são juntados (MAC captura 2 pedaços; senha junta se o primeiro pedaço tem menos de 8 caracteres — não junta senha + número da ANATEL).
- `SENHA E 7065469` (sem dois pontos, valor partido) agora rende `E7065469`, não só `E`.
- SSID é o token CLARO_/NET_ da linha, não o que vem depois do último ":" — `SSID 2 4GHr CLARO 2G065469` (dois pontos da banda perdidos) rende `CLARO_2G065469`, não `19216801SSID`.
- SSID com 1 caractere a mais (`CLARO_S5GO6S469`) é reparado tirando o caractere inserido e fechando com o derivado do CM MAC.
- Serial com lixo entre S/N e o valor (`S/N “ F2000...`) agora é capturado; o fallback do modelo Kaon alargou de F200011 para F20001 (essa etiqueta é F200010...); CG3000 sem linha de DOCSIS legível restaura 3.1.
- Fabricação: data MM/AAAA solta na etiqueta é aproveitada quando o FABR foi destruído.
- EMTA com H confundido (`9877Ht106546D`) normaliza H→E e repara; se a linha do EMTA existe mas o valor veio ilegível, deriva do CM MAC pelo padrão da marca (+4 Kaon/Humax, +1 resto).
- Senha do painel normalizada só é usada se fechar com o sufixo dos últimos 6 do CM MAC (protege senha aleatória que por acaso só tem caracteres hex).

O que mudou no parser (v1.8):

- S com 5, T com 7, O com 0, I/L com 1, Z com 2, G com 6 e "/" com 7 agora são tratados como confusões do OCR: em valores hex (MACs e senhas que são o CM MAC) esses caracteres não existem, então o parser normaliza (`hexNorm`) e confere com as outras fontes da etiqueta. Senha aleatória (Technicolor/Sagemcom) tem outras letras e não passa no portão — fica como lida, sem risco de corromper.
- "7TC" juntado no MAC: quando o OCR insere um caractere a mais (ex.: `9877E7TCOCBES` com 13 caracteres), o parser tira 1 caractere em cada posição e fica com o candidato que bate com a senha do painel (que é o próprio CM MAC) ou com o sufixo dos últimos 6 do CM MAC; se vários baterem no sufixo, tira o caractere duplicado mais à direita (o "T" vira "7" do lado de outro "7").
- Modelo sem "Model": o modelo agora é o token na frente do DOCSIS (`CG3000 DOCSIS 3.1`). Se o OCR destruir o modelo (`coxo`), o serial entrega: os CG3000 da Kaon que já passaram aqui têm serial começando com F200011.
- DOCSIS lido como "231" agora vira 3.1 (o 3 lido como 2 e o ponto lido como 3); "230" vira 3.0.
- IP lido como "1P:192168.01" (sem pontos) agora é reconhecido — a âncora do IP volta a achar a senha do painel.
- SSID 5GHz na mesma linha da senha do painel (`Senha: ... SSID 5GHz: ...`) agora é lido; antes a linha era pulada por ter SENHA. E o lixo no fim da linha (`” mA`) não entra mais no SSID.
- EMTA MAC: se o OCR ler CM e EMTA com o mesmo texto, o valor se perdeu — deriva do CM MAC pelo padrão da marca (+4 Kaon/Humax, +1 resto).
- `snapClose` agora aceita até 3 diferenças e inclui S e T nas trocas confundíveis.

O que mudou no parser (v1.7):
- A senha do painel agora é ancorada no IP: é a primeira "Senha:" com
  mais de 8 caracteres nas 5 linhas abaixo do 192.168.0.1. O usuário e
  a senha ficam sempre abaixo e perto do IP — é a regra da etiqueta.
  Essa linha não vai mais para o Wi-Fi.
- `hex12` agora troca O por 0 antes de tirar o resto — CM MAC lido
  com O volta a ter 12 dígitos e as correções funcionam.
- O usuário aceita espaço no lugar do "_": "CLARO C0CBE5" vira
  "CLARO_C0CBE5". E usuário só com o prefixo ("CLARO_") conta como
  vazio e é refeito pelo CM MAC.
- Duas etiquetas Kaon novas do Fernando entram no Excel e no CSV
  (linhas 10 e 11 da planilha): CG3000 S/N F200011181B4FD3 (CM MAC 9877E7C0CBE5) e
  CG3000 S/N F200011316B0FB3 (CM MAC 84011281343E). As fotos do Arris
  TG1692A e do Technicolor TC3106 que ele mandou conferem com os
  registros que já estavam no Excel.
- Teste do parser agora com 175/175 campos (eram 123/123), incluindo
  as 2 Kaon novas na leitura misturada e com 0 lido como O.

## O que a O.S continua fazendo — sem mudar nada

A função da O.S continua igual. A página da O.S (`os-index.html`, cópia
da v1.4, sem nenhuma mudança) continua mandando para a aba **"os2"** da
planilha "os2", com a foto para a mesma pasta do Drive. Não precisa
subir a O.S de novo.

A Configuração é uma seção à parte, no mesmo projeto: ela manda
`tipo: "configuracao"` e cai na aba nova **"Configuracao"** da MESMA
planilha "os2" (ID 1K6A7RYI2KH46PuxPEYInhhi56GXwBVPM4LDaYVNgbhM), e a
foto da etiqueta vai para a MESMA pasta do Drive da O.S
(11vZh61d0DV-KzzYxwbyStyDgVkVWMiH4), junto com as outras fotos, com o
nome `CFG_modelo_cmMac.jpg` (ex.: `CFG_CH8568_B4F2673430B5.jpg`).

## Arquivos do pacote

- `configuracao.html` — a seção Configuração (suba na pasta v1, ao lado
  do `index.html` da O.S; o botão "← Seção O.S" volta para a O.S).
- `os-index.html` — cópia da O.S v1.4, sem mudança. Só referência, não
  precisa subir de novo.
- `Code.gs` — v2.1, combinado (sem mudança nesta versão — os campos são os mesmos): atende a O.S (aba "os2") e a
  Configuração (aba "Configuracao"). Substitui o Code.gs velho.
- `configuracao.xlsx` — versão Excel, já com as 8 etiquetas que você
  mandou preenchidas (aba "Configuracao"), mais 10 linhas em branco e
  a aba "Como usar". Nome, Contrato e localização ficam em branco
  porque não estão na etiqueta — Nome/Contrato são do cliente (para
  amarrar com a O.S) e a localização é capturada no local, pelo GPS.
- `configuracao.csv` — os mesmos cabeçalhos e as 8 linhas, em CSV.
- `README.md` — este arquivo.

## Campos — Nome e Contrato mantidos

Nome e Contrato continuam no topo do formulário, como você pediu, e
vão para a planilha junto com os dados da etiqueta. Eles não vêm do
OCR (não estão na etiqueta) — preencha à mão para amarrar a
configuração com a O.S daquele cliente.

Depois deles, o OCR preenche: Fabricante, Modelo, DOCSIS, Serial
(S/N), CM MAC, EMTA MAC, WiFi 2G MAC, WiFi 5G MAC, IP, Usuário do
painel, Senha do painel, SSID 2.4GHz, Senha Wi-Fi 2.4GHz, SSID 5GHz,
Senha Wi-Fi 5GHz, Fabricação e Alimentação.

## Prioridade vital — usuário e senha do painel e do Wi-Fi (v1.2)

Esses 4 nunca podem faltar, porque são o que configura o EMTA/ONT do
cliente: usuário e senha do painel 192.168.0.1, e rede (SSID) e senha
do Wi-Fi. Na página eles ficam logo depois de Nome e Contrato, com ★
e borda vermelha, e o envio fica bloqueado enquanto algum deles
estiver vazio — ou com a senha do painel curta (8 dígitos ou menos,
que quase sempre é a senha do Wi-Fi lida no lugar errado).

Regras do OCR para esses campos (validadas nas 8 fotos + 4 fotos com
erros simulados — 123 de 123 campos):
- Usuário do painel e SSID começam sempre com "CLARO_" ou "NET_".
  O OCR lê "_" como espaço, "-" ou ":", então "CLARO-3430B5",
  "CLARO:3430B5" e "CLARO 3430B5" viram "CLARO_3430B5".
- Usuário, SSID e senha do Wi-Fi derivam do CM MAC: usuário = prefixo
  + últimos 6 do CM MAC, SSID 2G/5G = prefixo + 2G/5G + últimos 6,
  senha Wi-Fi de 8 dígitos = últimos 8 do CM MAC, e a senha do painel
  é o próprio CM MAC em vários modelos. Isso corrige 6 trocado por 8,
  5 por 8 e B por 8 (e 0 por O): se o valor lido difere do derivado do
  CM MAC em 1 ou 2 posições e só nessas trocas, vale o derivado.
- Senha do painel tem sempre mais de 8 dígitos (nas 8 etiquetas:
  12 ou 14). Senha do Wi-Fi tem 8 ou 10.

## Mapa dos equipamentos e QR do Wi-Fi (v1.5)

**Mapa:** na seção "Mapa dos equipamentos", toque em "Carregar mapa
dos equipamentos". Cada equipamento com GPS aparece como um marcador,
com modelo, contrato, CM MAC e Wi-Fi ao tocar nele. O mapa usa o
histórico da aba "Configuracao" (os já enviados) mais o equipamento
que está no formulário agora. Sem GPS no registro, ele não aparece
no mapa — capture o GPS antes de enviar.

**QR do Wi-Fi:** na seção "Wi-Fi do cliente", o QR gera sozinho
quando a rede e a senha estão preenchidas (um para 2.4GHz e outro
para 5GHz, se forem diferentes). O celular do cliente lê o QR com a
câmera e conecta sem digitar a senha. Botões: "Baixar QR (PNG)"
para imprimir ou mandar o arquivo, e "Enviar Wi-Fi no WhatsApp"
que abre o WhatsApp com rede e senha escritas.

## Acesso rápido acima do usuário do painel (v1.4)

Logo acima do campo "Usuário do painel 192.168.0.1" ficam:
- **🌐 Abrir painel 192.168.0.1** — botão que abre o painel
  http://192.168.0.1 (não copia mais).
- **Claro_123456789** — campo fixo embaixo do botão, só leitura,
  com esse conteúdo sempre. Toca nele (ou no "📋 Copiar") e copia
  para a área de transferência.

O campo IP saiu da tela (v1.4). O IP continua indo para a planilha
e para o CSV como valor fixo 192.168.0.1 — não precisa digitar.

Correção v1.5: o campo "Usuário do painel" nunca vem preenchido com
"Claro_123456789" — essa é a senha fixa, que tem campo próprio. O
usuário fica vazio para completar como os outros. O campo fixo
"Claro_123456789" agora é um campo normal, igual aos outros (rótulo
"Senha fixa", só leitura, com botão Copiar). E o vermelho dos campos
foi removido — os campos de acesso voltaram ao visual normal, sem
borda vermelha nem ★. A validação continua: o envio segue bloqueado
se faltar usuário ou senha do painel ou do Wi-Fi.

## Copiar com um toque (v1.2)

Nos campos de acesso (IP, usuário e senha do painel, rede e senha do
Wi-Fi 2.4GHz e 5GHz), tocar no próprio campo ou no botão "📋 Copiar"
copia o valor para a área de transferência, pronto para colar no
painel 192.168.0.1 ou na configuração do Wi-Fi. A confirmação diz só
qual campo foi copiado, sem mostrar a senha na tela.

Regras do OCR (as mesmas do app da etiqueta, validadas nas 8 fotos):
- Senha do painel é a "Senha:" abaixo do IP e do usuário, com mais de
  8 caracteres. Em vários modelos ela é igual ao CM MAC.
- Senha do Wi-Fi é a que vem abaixo do SSID/rede. Quando há uma só
  senha Wi-Fi para as duas bandas, ela é repetida nas duas colunas.
- "_" lido como espaço é rejuntado: `CLARO_ 2G3430B5` vira
  `CLARO_2G3430B5`.
- Senhas diferenciam maiúsculas de minúsculas — confira antes de
  enviar (ex.: `yaXJZKnvJ8`, `R9U4VpNxCLpquvj`, `29TNKXwRJrnJ7yJ`,
  `vHURGZAZTX`).

## Ativar a seção nova (uma única vez)

1. Em script.google.com, abra o projeto já implantado (o da URL
   AKfycbzSc1...) — o MESMO da O.S.
2. Apague o Code.gs velho, cole o `Code.gs` v2.1 deste pacote e salve.
3. Execute a função `configurar` uma vez e autorize: ela cria a aba
   "Configuracao" na planilha "os2". A aba "os2" continua como está.
4. Implantar > Gerenciar implantações > lápis na implantação da URL
   AKfycbzSc1... > em "Versão" escolha **"Nova versão"** > Implantar.
   Tem que ser NOVA VERSÃO na MESMA implantação — criar uma
   implantação nova gera outra URL e as páginas continuam chamando a
   velha (foi o que aconteceu com a O.S). A URL /exec continua a
   mesma nas duas páginas.
5. Suba o `configuracao.html` na pasta v1, ao lado do `index.html`
   da O.S. Pronto: foto da etiqueta, conferência e Enviar.

## Uso no dia a dia

1. Toque em "Tirar foto ou escolher da galeria" e selecione a foto
   da etiqueta (reta, com a etiqueta inteira e boa luz).
2. Aguarde o OCR e confira os campos; preencha Nome e Contrato e
   toque em "Capturar GPS" (se o navegador bloquear o GPS, o botão não
   trava — preencha latitude e longitude à mão).
   Se algum campo vier errado, o texto bruto lido fica visível na
   página: corrija ali e toque em "Reaproveitar texto".
3. Toque em "Enviar dados + foto". A linha entra na aba
   "Configuracao" (com latitude/longitude, quando houver GPS) e a foto
   vai para a pasta do Drive, junto com as da O.S. O histórico da
   página também carrega os arquivados ("Carregar histórico da
   planilha") e exporta JSON, CSV e PDF.

## As 8 etiquetas já lidas (no Excel)

| Fabricante | Modelo | S/N | CM MAC | EMTA MAC |
|---|---|---|---|---|
| CBN | CH8568 | 722213128059 | B4F2673430B5 | B4F2673430B6 |
| Technicolor | TC3106 | CP225133376 | F8D2ACF7A163 | F8D2ACF7A164 |
| Arris | TG1692A | 510017065157* | A8F5DDEB8956 | A8F5DDEB8957 |
| Kaon | CG3000 | F200011134B13A4 | 9877E7BA580F | 9877E7BA5813 |
| Humax | HGJ310 | 1410576585C091409666 | C85D38D6DFCE | — |
| Sagemcom | F@ST3896 | 929240951989 | 64FA2B662DAC | 64FA2B662DAF |
| Arris | TG3442 | 532164014554 | A8705D8334AB | — |
| Humax | HGB10R-02 | 11721985850042713604 | 942CB3DD3782 | 942CB3DD3786 |

\* TG1692A: o S/N da etiqueta é o "BOX S/N". Não há outro S/N impresso.

Campos em branco no Excel não são erro do OCR — a etiqueta não traz
o dado impresso: HGJ310 e TG3442 não trazem EMTA MAC; TC3106 e TG3442
não trazem a versão DOCSIS; TC3106 e F@ST3896 têm rede Wi-Fi única
(um SSID e uma senha), então o 5GHz fica em branco.

Teste do OCR: o leitor foi rodado contra a transcrição das 8 fotos e
acertou 105 de 105 campos conferidos. Na prática, a foto no celular
pode ler um dígito trocado (5 com 8, 0 com O) — confira os MACs e as
senhas antes de enviar, como no app da etiqueta.
