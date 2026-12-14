/**
 * Projeto Claro — Apps Script (Code.gs) — v2.5
 * Serve DUAS secoes do mesmo projeto, na mesma planilha "os2" e na
 * mesma pasta do Drive das fotos:
 *
 *   1) O.S (a secao que ja existe) -> aba "os2"
 *   2) Configuracao (secao nova)  -> aba "Configuracao"
 *
 * A pagina de cada secao manda um campo "tipo": "os" ou "configuracao".
 * NOVO NA v2.2: acao "galeria" no doGet — lista as fotos da pasta
 * Equipamentos e devolve JSON para a Galeria Equipamentos (galeria.html).
 * NOVO NA v2.5: coluna "Tipo de Equipamento" no fim da aba Configuracao
 * (EMTA (HFC), ONT (GPON), Decoder, Mesh Wi-Fi...), reconhecido pela
 * pagina a partir da etiqueta + catalogo de fabricantes da Claro.
 * NOVO NA v2.4: o link "Abrir planilha" da resposta abre direto na aba
 * gravada (#gid= da aba), nao na primeira aba "os" (vazia).
 * NOVO NA v2.3: Wi-Fi do cliente na aba "Configuracao" — 4 colunas novas
 * no fim (SSID/Senha Cliente 2.4GHz e 5GHz), com o nome e a senha que o
 * tecnico configurou para o cliente (nao os de fabrica da etiqueta).
 * A funcao "configurar" acrescenta os cabecalhos novos na aba que ja
 * existe, sem mexer nas colunas nem nas linhas atuais.
 * O script decide a aba pelos cabecalhos de cada tipo. A funcao da O.S
 * nao mudou: quem manda tipo "os" (ou sem tipo) cai na aba "os2" como
 * antes, com os mesmos 16 cabecalhos.
 *
 * COMO USAR (uma unica vez, para ativar a secao nova):
 * 1) script.google.com > abra o projeto que ja esta implantado (o da URL
 *    AKfycbzSc1...) > apague o Code.gs velho e cole este codigo > Salvar.
 *    Se voce ainda nao ativou as versoes anteriores, ative direto a
 *    v2.3 — e o mesmo passo, uma so implantacao, e ja entra
 *    O.S + Configuracao + Galeria + Wi-Fi do cliente.
 * 2) Execute a funcao "configurar" uma vez e autorize: ela cria a aba
 *    "Configuracao" na planilha "os2" (ou acrescenta as colunas novas
 *    do Wi-Fi do cliente se a aba ja existe; a aba "os2" continua como esta).
 * 3) Implantar > Gerenciar implantacoes > lapis na implantacao da URL
 *    AKfycbzSc1... > em "Versao" escolha "Nova versao" > Implantar.
 *    ATENCAO: tem que ser NOVA VERSAO na MESMA implantacao. Criar uma
 *    implantacao nova gera outra URL e as paginas continuam chamando a
 *    velha — ai a Configuracao nao entra (foi o que aconteceu com a O.S).
 * 4) A URL /exec continua a mesma nas duas paginas. Nada para colar.
 */

var NOME_PLANILHA = 'os2';
var NOME_PASTA = 'Fotos Atividades WO';
var ABA_OS = 'os2';
var ABA_CONFIG = 'Configuracao';
// Planilha "os2" — ID fixo, definido pelo usuario.
var PLANILHA_ID_PADRAO = '1K6A7RYI2KH46PuxPEYInhhi56GXwBVPM4LDaYVNgbhM';
// Pasta do Drive que recebe as fotos — ID fixo (a mesma do Print + GPS
// e da O.S). A foto da etiqueta vai para a MESMA pasta, junto com as
// fotos da O.S, com o nome CFG_modelo_cmMac.jpg.
var PASTA_ID_PADRAO = '11vZh61d0DV-KzzYxwbyStyDgVkVWMiH4';

var CABECALHOS_OS = ['Data do Envio','Nome','Contrato','Número da WO','ID da Atividade',
  'Código da Base','Tipo de Atividade','Status','Data da Atividade','Intervalo de Tempo',
  'Contador de Log','Validação Baixa','Duração','Início - Fim','Arquivo da Foto','Link da Foto no Drive'];

var CABECALHOS_CONFIG = ['Data do Envio','Nome','Contrato','Fabricante','Modelo','DOCSIS',
  'Serial (S/N)','CM MAC','EMTA MAC','WiFi 2G MAC','WiFi 5G MAC','IP','Usuário Painel',
  'Senha Painel','SSID 2.4GHz','Senha Wi-Fi 2.4GHz','SSID 5GHz','Senha Wi-Fi 5GHz',
  'Fabricação','Alimentação','Latitude','Longitude','Precisão GPS (m)','GPS Manual','Arquivo da Foto','Link da Foto no Drive',
  'SSID Cliente 2.4GHz','Senha Cliente 2.4GHz','SSID Cliente 5GHz','Senha Cliente 5GHz','Tipo de Equipamento'];

function obterPlanilha(idOpcional) {
  var ss = null;
  if (idOpcional) { try { ss = SpreadsheetApp.openById(idOpcional); } catch (e) { ss = null; } }
  if (!ss && PLANILHA_ID_PADRAO) { try { ss = SpreadsheetApp.openById(PLANILHA_ID_PADRAO); } catch (e) { ss = null; } }
  if (!ss) {
    var arquivos = DriveApp.getFilesByName(NOME_PLANILHA);
    while (arquivos.hasNext()) {
      var arq = arquivos.next();
      if (arq.getMimeType() === MimeType.GOOGLE_SHEETS) { ss = SpreadsheetApp.open(arq); break; }
    }
    if (!ss) { ss = SpreadsheetApp.create(NOME_PLANILHA); }
  }
  return ss;
}

function obterAba(ss, nomeAba, cabecalhos) {
  var aba = ss.getSheetByName(nomeAba) || ss.insertSheet(nomeAba);
  if (aba.getLastRow() === 0) {
    aba.appendRow(cabecalhos);
    aba.getRange(1, 1, 1, cabecalhos.length).setFontWeight('bold');
    aba.setFrozenRows(1);
  } else {
    // Aba que ja existe: completa cabecalhos novos (colunas acrescentadas
    // em versao nova do script) sem sobrescrever o que ja esta la.
    var atuais = aba.getRange(1, 1, 1, cabecalhos.length).getValues()[0];
    for (var c = 0; c < cabecalhos.length; c++) {
      if (!atuais[c]) {
        aba.getRange(1, c + 1).setValue(cabecalhos[c]).setFontWeight('bold');
      }
    }
  }
  return aba;
}

function obterPasta(idOpcional) {
  var id = idOpcional || PASTA_ID_PADRAO;
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  var pastas = DriveApp.getFoldersByName(NOME_PASTA);
  if (pastas.hasNext()) return pastas.next();
  return DriveApp.createFolder(NOME_PASTA);
}

function configurar() {
  var ss = obterPlanilha('');
  obterAba(ss, ABA_OS, CABECALHOS_OS);
  obterAba(ss, ABA_CONFIG, CABECALHOS_CONFIG);
  var pasta = obterPasta('');
  Logger.log('Planilha: ' + ss.getUrl());
  Logger.log('Pasta: ' + pasta.getUrl());
  return { planilha: ss.getUrl(), pasta: pasta.getUrl() };
}

function linhasDaAba(aba, cabecalhos) {
  var valores = aba.getDataRange().getValues();
  var linhas = [];
  for (var i = 1; i < valores.length; i++) {
    var o = {};
    for (var c = 0; c < cabecalhos.length; c++) {
      var v = valores[i][c];
      o[cabecalhos[c]] = (v instanceof Date) ? v.toISOString() : String(v == null ? '' : v);
    }
    linhas.push(o);
  }
  return linhas;
}

function listarFotosGaleria() {
  var pasta = obterPasta('');
  var it = pasta.getFiles();
  var fotos = [];
  while (it.hasNext()) {
    var f = it.next();
    var tipo = f.getMimeType() || '';
    if (tipo.indexOf('image/') !== 0) continue;
    var id = f.getId();
    fotos.push({
      id: id,
      nome: f.getName(),
      tipo: tipo,
      criado: f.getDateCreated().toISOString(),
      modificado: f.getLastUpdated().toISOString(),
      thumb: 'https://drive.google.com/thumbnail?id=' + id + '&sz=w800',
      foto: 'https://drive.google.com/thumbnail?id=' + id + '&sz=w1600',
      drive: 'https://drive.google.com/file/d/' + id + '/view'
    });
  }
  fotos.sort(function(a, b) { return b.criado.localeCompare(a.criado); });
  return fotos;
}

function doGet(e) {
  var acao = e && e.parameter && e.parameter.acao;
  var tipo = e && e.parameter && e.parameter.tipo;
  if (acao === 'galeria') {
    try {
      var fotos = listarFotosGaleria();
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, total: fotos.length, fotos: fotos }))
        .setMimeType(ContentService.MimeType.JSON);
    } catch (err) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: false, erro: String(err) }))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }
  if (acao === 'historico') {
    try {
      var ss = obterPlanilha('');
      var ehConfig = (tipo === 'configuracao');
      var aba = obterAba(ss, ehConfig ? ABA_CONFIG : ABA_OS, ehConfig ? CABECALHOS_CONFIG : CABECALHOS_OS);
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true, registros: linhasDaAba(aba, ehConfig ? CABECALHOS_CONFIG : CABECALHOS_OS) }))
        .setMimeType(ContentService.MimeType.JSON);
    } catch (err) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: false, erro: String(err) }))
        .setMimeType(ContentService.MimeType.JSON);
    }
  }
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, servico: 'Projeto Claro — O.S + Configuracao + Galeria' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var ss = obterPlanilha(d.planilhaId || '');
    var pasta = obterPasta(d.pastaId || '');

    var linkFoto = '', nomeFoto = '';
    if (d.fotoBase64) {
      nomeFoto = d.fotoNome || ((d.tipo === 'configuracao' ? 'CFG_' : 'WO_') + new Date().getTime() + '.jpg');
      var bytes = Utilities.base64Decode(d.fotoBase64);
      var blob = Utilities.newBlob(bytes, d.fotoTipo || 'image/jpeg', nomeFoto);
      var arquivo = pasta.createFile(blob);
      linkFoto = arquivo.getUrl();
    }

    var abaUsada;
    if (d.tipo === 'configuracao') {
      var abaCfg = obterAba(ss, ABA_CONFIG, CABECALHOS_CONFIG);
      abaUsada = abaCfg;
      abaCfg.appendRow([
        new Date(),
        d.nome || '', d.contrato || '', d.fabricante || '', d.modelo || '', d.docsis || '',
        d.serial || '', d.cmMac || '', d.emtaMac || '', d.wifi2gMac || '', d.wifi5gMac || '',
        d.ip || '', d.usuarioPainel || '', d.senhaPainel || '',
        d.ssid24 || '', d.senhaWifi24 || '', d.ssid5 || '', d.senhaWifi5 || '',
        d.fabricacao || '', d.alimentacao || '',
        d.latitude || '', d.longitude || '', d.precisaoGps || '', d.gpsManual || '',
        nomeFoto, linkFoto,
        d.clienteSsid24 || '', d.clienteSenha24 || '', d.clienteSsid5 || '', d.clienteSenha5 || '', d.tipoEquipamento || ''
      ]);
    } else {
      // O.S — exatamente como antes, aba "os2".
      var abaOs = obterAba(ss, ABA_OS, CABECALHOS_OS);
      abaUsada = abaOs;
      abaOs.appendRow([
        new Date(),
        d.nome || '', d.contrato || '', d.numeroWO || '', d.idAtividade || '',
        d.codigoBase || '', d.tipoAtividade || '', d.statusAtividade || '',
        d.data || '', d.intervaloTempo || '', d.contadorLog || '',
        d.validacaoBaixa || '', d.duracao || '', d.inicioFim || '',
        nomeFoto, linkFoto
      ]);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, planilhaUrl: ss.getUrl() + '#gid=' + abaUsada.getSheetId(), pastaUrl: pasta.getUrl(), fotoUrl: linkFoto }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, erro: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
