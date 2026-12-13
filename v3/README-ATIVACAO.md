# Ativação única — O.S + Configuração + Galeria

Montado em 12/12/2026 para evitar ativar o script errado.
Atualizado em 12/12/2026 à tarde com a Configuração v2.1 e o
Code.gs v2.4 (Wi-Fi do cliente na planilha + link abre na aba gravada) e a Configuração v2.9 especial (GPS automático, tela limpa, Wi-Fi em campo único), O.S v1.6 e Galeria v1.1, com a URL fixada na implantação nova AKfycbzSc1... que ele criou em 12/12/2026 (conferida respondendo; a antiga AKfycbw9Zw... ficou para trás — atualização futura é nova versão na implantação nova, sem criar outra).

## Por que este pacote existe
O `Code.gs` **v2.3** é o script único: O.S + Configuração +
Galeria (`?acao=galeria`) + colunas do Wi-Fi do cliente na aba
Configuracao. Ele está idêntico nos três pacotes (Configuração,
Galeria e este).

**É o v2.3 que ativa, uma vez só. Ignore Code.gs de ZIP antigo.**

## Arquivos (sem mudança de versão em nenhum)
- `Code.gs` — v2.3 (o único script a ativar)
- `os-index.html` — O.S v1.4, só Nome e Contrato (subir como o
  index.html novo na pasta v1)
- `configuracao.html` — Configuração v2.9 (subir ao lado do
  index.html da O.S, substituindo o atual)
- `galeria.html` — Galeria v1.0 (opcional: a versão com servidor
  no chat já lê a pasta Equipamentos; esta é a versão pelo script)

## Ordem sugerida
1. **Testar antes de ativar**
   - Configuração v2.9 com a foto da Kaon de hoje (a do texto bruto
     com os valores partidos por espaço): tem que preencher 14 de 15
     campos da etiqueta — modelo CG3000, DOCSIS 3.1, CM MAC com 12
     dígitos, usuário e senha do painel presentes e Wi-Fi 2.4/5GHz
     completos. Só a alimentação pode ficar vazia (linha INPUT
     destruída na leitura). Fim do serial vem como lido — conferir
     à mão.
   - ATENÇÃO: a página de teste é a de verdade. Tocar em Enviar
     manda dados reais para a planilha.
   - Galeria com servidor: buscar a WO 424203261 — tem que filtrar
     as 6 fotos dela.
2. **Ativar o script (1 vez)**
   - script.google.com > projeto já implantado (URL AKfycbzSc1...)
     > apagar o Code.gs velho e colar o `Code.gs` v2.3 deste pacote
     > Salvar.
   - Executar a função "configurar" uma vez e autorizar (acrescenta
     as 4 colunas do Wi-Fi do cliente na aba Configuracao).
   - Implantar > Gerenciar implantações > lápis na implantação
     AKfycbzSc1... > Versão: "Nova versão" > Implantar.
   - NÃO criar implantação nova: geraria outra URL e as páginas
     continuariam chamando a velha.
3. **Subir as páginas**
   - `os-index.html` como o index.html novo na pasta v1.
   - `configuracao.html` ao lado dele, substituindo o atual.
4. **Conferir depois**
   - galeria.html > Atualizar: o status tem que dizer
     "Atualizada via Drive".
   - O.S: histórico carrega da planilha.
   - Configuração: só enviar quando for registro de verdade.

## Aviso que continua valendo
A pasta Equipamentos está compartilhada como editora para qualquer
pessoa com o link. Quem tiver o link pode mexer/apagar fotos de
clientes. Trocar para só visualização quando decidir — a versão com
servidor da galeria foi feita para continuar lendo a pasta mesmo
assim (esse caminho de emergência ainda não foi testado ao vivo).
