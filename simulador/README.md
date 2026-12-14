# Simulador de Ganho — Nova Escala 5x2 (Técnico CSR)

**Fernando Sato · Versão 1.5 - 14/12/2026 14:17**

Simulador do prêmio mensal do técnico CSR na nova escala 5x2, montado a partir das fotos da apresentação da nova escala (12/12/2026). Compara o prêmio da nova escala com o total do modelo atual, mostra os pontos de virada e o efeito de trabalhar menos dias com o dia mais longo.

## Como usar

Abra o `index.html` no navegador do celular ou do computador. É um arquivo único, sem dependências externas — funciona offline depois de baixado. Para publicar (ex.: GitHub Pages), suba o `index.html` do jeito que está.

1. Ajuste os **pontos no mês** no slider, nos botões −/+ ou digitando (aceita decimal, ex.: 119,99).
2. Toque nos chips das faixas **G até A** para ir direto à meta de cada faixa.
3. Ligue/desligue **Com assiduidade / Sem assiduidade**.
4. Veja o prêmio novo em destaque, o total de hoje com o detalhe, a diferença por mês e por ano, e quantos pontos faltam para a próxima faixa.
5. Use os botões **Copiar texto pro WhatsApp** para compartilhar os resumos.

## Regras usadas no cálculo

### Nova escala — prêmio = pontos × valor do ponto da faixa

| Faixa | Pontos | Com assiduidade | Sem assiduidade |
|-------|--------|-----------------|-----------------|
| A | 120 ou mais | R$ 22/ponto | R$ 11/ponto |
| B | 110 a 119,99 | R$ 20/ponto | R$ 10/ponto |
| C | 100 a 109,99 | R$ 18/ponto | R$ 9/ponto |
| D | 95 a 99,99 | R$ 17/ponto | R$ 8,50/ponto |
| E | 90 a 94,99 | R$ 15/ponto | R$ 7,50/ponto |
| F | 80 a 89,99 | R$ 12/ponto | R$ 6/ponto |
| G (nova) | 70 a 79,99 | R$ 10/ponto | R$ 5/ponto |

Abaixo de 70 pontos não tem premiação.

### Modelo atual (comparação "hoje")

| Faixa | Pontos | Com assiduidade | Sem assiduidade |
|-------|--------|-----------------|-----------------|
| A | acima de 130 | R$ 13/ponto | R$ 6,50/ponto |
| B | 120,01 a 130 | R$ 11/ponto | R$ 5,50/ponto |
| C | 110,01 a 120 | R$ 8/ponto | R$ 4/ponto |
| D | 101,01 a 110 | R$ 6/ponto | R$ 3/ponto |
| E | 90,01 a 100 | R$ 1/ponto | R$ 0,50/ponto |
| F | até 90 | R$ 0 | R$ 0 |

Total de hoje = prêmio atual + hora extra R$ 250 + ticket R$ 135,72 + incentivo de presença R$ 500 (só com assiduidade).

Exemplos conferidos com a apresentação: 150 pontos com assiduidade = R$ 3.300 na nova escala × R$ 2.835,72 hoje; 120 com assiduidade = R$ 2.640 × R$ 1.845,72; 70 com assiduidade = R$ 700 × R$ 885,72.

## Seções da página

- **Simulador** — pontos, faixa, assiduidade, prêmio novo × hoje, meta da próxima faixa, gráfico das faixas e tabela "como era × como fica".
- **Pontos de virada** — com assiduidade, a nova escala só paga mais que hoje a partir de 80 pontos (sem assiduidade, 77,15); saltos de faixa (o maior é 89,99 → 90: +R$ 270,12 com assiduidade); perder a assiduidade corta o prêmio pela metade.
- **Mesmo ritmo, menos dias** — dias trabalhados hoje/nova escala ajustáveis (padrão 26 → 22). Cenário por dia: manter o total exige +18,2% de pontos/dia. Cenário por hora: o dia alonga de 7h20 para 8h24, então o total cai só ~3,1%. A 120 pontos com assiduidade, o resultado vai de −R$ 18,03/mês (por dia) a +R$ 480,43/mês (por hora).
- **A nova escala 5x2** — folgas 1 → 2 por semana, dias de trabalho 6 → 5, horas 44h → 42h por semana (40h a partir de 16/12/2027), folgas no mês 4–5 → 8–10, uma folga fixa por semana, domingo com 12 técnicos conforme a demanda, até 5 dias seguidos, chamado na folga ganha outra folga na semana e trabalho na folga paga +100%.

## Ressalvas

- Valores do modelo atual abaixo de 90 pontos vêm dos exemplos da apresentação.
- Os dias trabalhados variam por mês (folgas de 8 a 10; em fevereiro, 8 folgas em 28 dias = 20 dias trabalhados).
- Trabalho em folga (+100%) e o rodízio de domingo podem mudar os dias efetivos.
- O resultado real entre os cenários por dia e por hora depende de a agenda encher as 8h24 com mais serviços e de os pontos por serviço serem ou não reajustados.

## Histórico de versões

- **v1.0** (12/12/2026) — simulador com faixas, assiduidade, comparação com hoje, gráfico e tabela.
- **v1.1** (12/12/2026) — seção "A nova escala 5x2" com a estrutura da escala.
- **v1.2** (12/12/2026) — seção "Pontos de virada".
- **v1.3** (13/12/2026) — seção interativa "Mesmo ritmo, menos dias". Testada no celular em 14/12/2026.
- **v1.4** (14/12/2026) — nome "Fernando Sato" no rodapé, antes da versão. Sem mudança de cálculo.
- **v1.5** (14/12/2026) — símbolo CSR no topo superior esquerdo do cabeçalho. Sem mudança de cálculo.
