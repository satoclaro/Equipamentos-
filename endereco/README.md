# Endereço no Mapa

Página de campo do Fernando: carrega a foto (print da O.S) da galeria, lê o
endereço, o Node e as coordenadas com OCR em português (Tesseract.js, no
próprio navegador) e mostra o Google Maps embaixo, no pino exato das
coordenadas. Botões Como chegar (Google Maps), Waze e Copiar endereço.

Ao reconhecer o endereço, salva sozinha no Google Drive (via Apps Script
Code.gs v2.6, mesma implantação do Projeto Claro): foto na pasta
"Endereços" e linha na planilha "Endereços" (aba Enderecos), sem duplicar.
Embaixo, Histórico com os registros do aparelho + da planilha, busca,
Carregar, Foto, excluir, exportar PDF/XLS/JSON e importar JSON/CSV.

- Publicada em: https://satoclaro.github.io/Equipamentos-/endereco/
- Versão 1.2 — 15/12/2026 09:53 (versão limpa, campos vazios, sem dado de cliente)
- Arquivo único: `index.html` (precisa de internet para OCR, mapa e Drive)
- `Code.gs` — v2.6, o script que recebe o salvamento (colar no projeto já
  implantado AKfycbzSc1..., rodar "configurar", nova versão na mesma
  implantação; sem isso a página avisa e não envia nada)
