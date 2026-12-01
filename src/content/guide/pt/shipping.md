---
title: Enviar ficheiros
description: Colar ligações, verificar o envio antes da partida, escolher a pasta e a prioridade.
order: 2
---

Um **envio** agrupa ligações que viajam juntas: a mesma pasta, a mesma prioridade, a mesma palavra-passe. Cada ligação torna-se uma **encomenda**. Abra o ecrã com **Novo envio**, por baixo das listas do cais, ou prima <kbd>N</kbd> em qualquer ecrã.

## Colar as ligações

Cole as suas ligações em **Ligações a enviar**. O campo aceita qualquer texto:

- cada ligação `http` ou `https` torna-se uma encomenda, pela ordem do texto;
- uma ligação colada duas vezes só conta uma vez;
- o resto (palavras, outros tipos de ligações) é ignorado, e o Fret indica quantos fragmentos deixou de fora.

Um envio pode ter até 1000 ligações.

## A verificação antes da partida

Menos de um segundo depois de deixar de escrever, o Fret consulta a transportadora de cada ligação. Cada linha mostra o nome do ficheiro, a transportadora, o peso e a disponibilidade: **Disponível**, **Não encontrada** (a encomenda fica de fora) ou **À partida** (a ligação é verificada à partida).

Esta verificação é só uma pré-visualização: mesmo que falhe, pode enviar.

## Preparar o envio

Por baixo das ligações, quatro campos, todos opcionais:

| Campo | Para que serve |
| --- | --- |
| **Nome do envio** | Vazio: o nome do ficheiro para uma só ligação, caso contrário «Envio de 3 encomendas». |
| **Palavra-passe** | Para ligações protegidas (1fichier, MediaFire, WeTransfer, ou através de um transitário) e para arquivos a desembalar. |
| **Armazém** | Uma pasta dentro da sua pasta de transferências, como `series/doc`. Vazio: a raiz. |
| **Prioridade** | **Normal**, **Expresso** ou **Noturno**, ver abaixo. |

À direita, a **pré-visualização da etiqueta** mostra o envio tal como vai partir: a pasta, o peso total, as transportadoras e a prioridade. Clique em **Enviar 3 encomendas**, ou prima <kbd>Cmd</kbd> + <kbd>Enter</kbd> (<kbd>Ctrl</kbd> + <kbd>Enter</kbd>) no campo das ligações.

## Prioridades

| Prioridade | Quando partem as encomendas |
| --- | --- |
| **Normal** | Na sua vez, pela ordem dos envios. |
| **Expresso** | Antes de todas as outras, na próxima porta livre. |
| **Noturno** | Durante a faixa noturna do [horário do cais](/pt/guide/dock). Sem faixa noturna, depois de todas as outras. |

Uma transferência em curso nunca é parada para dar lugar: a prioridade só decide quem toma a **próxima** porta livre. Pode mudar a prioridade de um envio mais tarde, a partir da página de qualquer uma das suas encomendas.

## Ligações de pastas

Uma ligação de pasta do MEGA, Google Drive, MediaFire ou Pixeldrain é uma **consignação**: à partida, o Fret abre-a e substitui-a por uma encomenda por ficheiro, no mesmo envio. A árvore da pasta é reconstruída no armazém. Uma pasta pode ter até 1000 ficheiros.

## Uma ligação já conhecida

O Fret nunca transfere duas vezes a mesma coisa. Uma ligação já no cais ou já entregue, ou um ficheiro que já existe na pasta de destino, torna-se uma encomenda **Já no armazém**, na lista **Devoluções**. Nada é substituído.

Para a transferir de novo, elimine primeiro o ficheiro existente ou mude-lhe o nome, depois abra a encomenda e clique em **Devolver ao cais**.

<div class="more"><b>Para saber mais</b><p>A documentação técnica (em inglês), para os detalhes e as definições avançadas: <a href="https://opalehq.github.io/fret/use/new-shipment/">Novo envio</a> · <a href="https://opalehq.github.io/fret/use/command-line/">Linha de comandos</a></p></div>
