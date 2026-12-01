---
title: Acompanhar as encomendas no cais
description: As etapas de cada encomenda, as portas, a velocidade, o horário do cais.
order: 3
---

**O cais** é o ecrã principal do Fret: tudo o que espera, viaja ou acabou de chegar. Atualiza-se em direto, não há nada para recarregar.

## Ler o cais

O título diz o que importa neste momento: «4 encomendas em trânsito.», «2 encomendas no cais.»… Por baixo, uma linha indica a velocidade total, as portas livres e a hora prevista da última chegada.

A primeira secção da lista, **Nas portas**, mostra as portas do cais: cada porta leva uma encomenda de cada vez, com o progresso e o tempo restante. Uma porta livre fica na lista, esbatida, **à espera de uma encomenda**.

As outras encomendas são arrumadas por etapa:

| Lista | Encomendas |
| --- | --- |
| **No cais** | À espera de uma porta, retidas, ou à espera de uma nova tentativa. |
| **Em trânsito** | Recolhidas, retidas na alfândega, em inspeção ou a ser desembaladas. |
| **Entregue** | Chegaram ao armazém. |
| **Desembalada** | Arquivos entregues cujo conteúdo foi extraído. |
| **Devoluções** | Ligações mortas, encomendas danificadas e ficheiros que já estão no armazém. |

Clique numa porta ou numa encomenda: a sua **etiqueta** aparece à direita, com o número, o destino, o peso, a transportadora e um talão carimbado com as últimas etapas.

## O que significa cada etapa

| Etapa | O que acontece |
| --- | --- |
| **No cais** | A encomenda espera por uma porta livre. |
| **Recolhida** | O Fret procura a melhor rota para este ficheiro. |
| **Em trânsito** | O ficheiro está a ser transferido. |
| **Retida na alfândega** | O serviço de alojamento impõe uma espera: a encomenda volta a partir sozinha à hora indicada. |
| **Entrega falhada** | A rede ou o servidor falharam: o Fret tenta de novo sozinho, com intervalos cada vez maiores. |
| **Retida no cais** | A encomenda espera algo de si; o motivo diz o quê. |
| **Inspeção à chegada** | O Fret verifica o tamanho do ficheiro que chegou. |
| **Entregue** | O ficheiro está no armazém. |
| **Devolvida ao remetente** | A ligação está morta ou o acesso foi recusado. |
| **Encomenda danificada** | O tamanho não corresponde à chegada. |

O que fazer quando uma encomenda está retida está em [Perguntas e resolução de problemas](/pt/guide/faq).

## Agir sobre uma encomenda

**Abrir a encomenda** mostra a sua página: os pedaços a transferir lado a lado, o histórico da viagem e as ações.

| Botão | Efeito |
| --- | --- |
| **Reter no cais** | Põe a encomenda de lado; em trânsito, mantém o que já recebeu. |
| **Libertar** | Devolve-a ao cais: retoma onde parou. |
| **Devolver ao cais** | Dá-lhe uma nova oportunidade, de imediato. |
| **Retirar do cais** | Para uma encomenda entregue: sai do cais, o ficheiro fica no armazém. |

Para um envio inteiro, **Passar para a frente** fá-lo partir antes dos outros envios da mesma prioridade.

## Fechar o cais

**Fechar o cais**, por baixo das listas, para todas as partidas: as encomendas em trânsito voltam ao cais mantendo o que receberam, e retomam quando clicar em **Abrir o cais**. Um corte, um reinício ou uma atualização têm o mesmo efeito: nada se perde.

## Horário do cais

Em **Definições › Horário do cais**, pode planear faixas para cada semana. Cada faixa tem os seus dias, a hora de início e de fim, e uma ação:

| Ação | Durante a faixa |
| --- | --- |
| **Faixa noturna** | Os envios **Noturno** podem partir. |
| **Limitar o gabarito** | A velocidade do cais é limitada ao valor escolhido. |
| **Fechar o cais** | Nada parte. |

Uma faixa que termina antes de começar passa a meia-noite: `22:00 → 06:00` cobre a noite. As alterações aplicam-se depois de **Guardar o horário**.

> **Exemplo** Para manter a ligação livre durante o dia: de segunda a sexta, das 08:00 às 19:00, **Limitar o gabarito** a 2 MB/s.

<div class="more"><b>Para saber mais</b><p>A documentação técnica (em inglês), para os detalhes e as definições avançadas: <a href="https://opalehq.github.io/fret/use/dock/">O cais</a> · <a href="https://opalehq.github.io/fret/use/dock-hours/">Horário do cais</a> · <a href="https://opalehq.github.io/fret/reference/statuses/">Estados</a></p></div>
