# Captura Atividade WO

App em HTML que lê a foto/print da tela de uma atividade (WO), extrai os campos
com OCR, permite conferir e corrigir, e envia:

- os dados para uma planilha no Google Sheets ("Atividades WO");
- a foto para uma pasta no Google Drive — a pasta indicada por você: https://drive.google.com/drive/folders/11vZh61d0DV-KzzYxwbyStyDgVkVWMiH4 (ID 11vZh61d0DV-KzzYxwbyStyDgVkVWMiH4, a mesma do Print + GPS).

## Arquivos do pacote

- `index.html` — o app (abra no navegador do celular ou do PC).
- `planilha-atividades-wo.csv` — modelo da planilha: só os cabeçalhos.
  Pode ser importado no Google Sheets (Arquivo > Importar), mas o
  normal é deixar o Apps Script criar a planilha sozinho (ver abaixo).
- `Code.gs` — código do Google Apps Script que recebe os envios, cria a
  planilha e a pasta e grava a foto.
- `README.md` — este arquivo.

## Campos capturados

Nome, Contrato, Número da WO, ID da Atividade, Código da Base,
Tipo de Atividade, Status da Atividade, Data, Intervalo de Tempo,
Contador de Log, Validação Baixa, Duração e Início - Fim.
A planilha ganha ainda: Data do Envio, Arquivo da Foto e Link da Foto no Drive.
O nome do cliente é a linha logo acima do "Contrato" na foto (não a primeira
linha, que pode ser cabeçalho); se vier um "Nome:" escrito, vale ele.

## Configuração (uma única vez)

1. Baixe/descompacte o ZIP e abra o `Code.gs`.
2. Em script.google.com, crie um Novo projeto, cole o código e salve.
3. Execute a função `configurar` e autorize: ela cria a planilha
   "Atividades WO" no seu Drive; as fotos vão para a pasta fixa
   11vZh61d0DV-KzzYxwbyStyDgVkVWMiH4 (não cria outra pasta).
4. Implantar > Nova implantação > App da Web, com acesso
   "Qualquer pessoa". Copie a URL gerada (termina em `/exec`).
5. Abra o `index.html`, entre em "Configuração do Google", cole a URL
   e toque em "Testar conexão".

IDs próprios (opcional): se você já tiver uma planilha ou pasta, cole o ID
dela nos campos opcionais da configuração — o ID é o trecho da URL entre
`/d/` e `/edit` (planilha) ou após `/folders/` (pasta).

## Uso no dia a dia

1. Toque em "Tirar foto ou escolher da galeria" e selecione a foto da atividade.
2. Aguarde o OCR e confira os 13 campos; corrija o que a leitura trocou.
   Se algum campo vier errado, o texto bruto lido fica visível na página:
   corrija ali e toque em "Reaproveitar texto".
3. Toque em "Enviar dados + foto". A linha entra na planilha e a foto
   (comprimida até 1280 px) vai para a pasta, com nome
   `WO_contrato_data.jpg`.

## Observações

- O OCR roda no próprio aparelho (Tesseract.js, português). Foto reta,
  com a tela inteira e boa luz, lê melhor.
- A configuração (URL do Web App) fica só na sessão aberta da página;
  fechou, cole de novo. Nada é enviado antes de você tocar em Enviar.
- Mudou o Code.gs depois de implantado? Faça Implantar > Gerenciar
  implantações > Editar > Nova versão, senão a URL roda o código antigo.
