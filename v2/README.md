# Registro de Fotos + GPS — Ultra Leve & Google Drive

Versão otimizada para máxima leveza tanto no carregamento da página quanto no tamanho das fotos enviadas e armazenadas no **Google Drive**.

## O que foi otimizado para ficar o mais leve possível

- **Compactação agressiva da foto no navegador:** redimensiona automaticamente para no máximo `800px` e converte para **WebP** (com fallback JPEG) na qualidade `0.58`, reduzindo fotos de 4 MB do celular para cerca de **30 KB a 65 KB** (envio quase instantâneo mesmo em sinal móvel fraco).
- **HTML e CSS enxutos:** código limpo e sem dependências externas (~14 KB total).
- **Pasta do Google Drive pré-configurada:** tanto o `index.html` quanto o `Code.gs` já apontam para a pasta `11vZh61d0DV-KzzYxwbyStyDgVkVWMiH4`.

## Como atualizar o Google Apps Script

1. Abra a sua planilha > **Extensões > Apps Script**.
2. Substitua o conteúdo pelo código de `Code.gs` e salve.
3. Clique em **Implantar > Gerenciar implantações > Editar (ícone de lápis) > Nova versão > Implantar** para atualizar a URL `/exec` e autorizar a gravação no Google Drive.

## Versão

- Versão 1.1 — Atualizado em 09/12/2026 21:03.
