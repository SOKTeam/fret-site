---
title: Desembalagem
description: Arquivos que se abrem sozinhos, palavras-passe, e o que fazer quando falha.
order: 6
---

Quando uma encomenda entregue é um arquivo, o Fret **desembala-o** na mesma pasta, assim que todos os volumes chegam. A encomenda passa então para a lista **Desembalada** do cais.

## Arquivos suportados

| Formato | Nomes reconhecidos | Com palavra-passe |
| --- | --- | --- |
| ZIP | `nome.zip` | Não: os ZIP cifrados são recusados |
| RAR, RAR5 | `nome.rar`, ou em volumes `nome.part1.rar`, `nome.part2.rar`… ou `nome.r00`, `nome.r01`… | Sim |
| 7z | `nome.7z`, ou em volumes `nome.7z.001`, `nome.7z.002`… | Sim |

Um arquivo em vários volumes é desembalado uma só vez, a partir do primeiro, quando **todos** os volumes estão entregues. Primeiro é aberto longe da vista, numa pasta oculta, e depois colocado de uma vez: nunca vê um ficheiro extraído a meio.

## Palavras-passe

O Fret tenta, por ordem:

1. a **palavra-passe do envio**, indicada no novo envio;
2. as suas **palavras-passe guardadas**, em **Definições › Recolha e desembalagem**, uma por linha;
3. nenhuma palavra-passe.

Ganha a primeira que abrir o arquivo.

## Opções

Em **Definições › Recolha e desembalagem**:

- **Desembalagem automática**, ativada por predefinição: desembalar assim que um arquivo fica completo. Desativada, os arquivos ficam como estão até pedir.
- **Deitar fora as caixas**, desativada por predefinição: eliminar o arquivo e os seus volumes após uma desembalagem **bem-sucedida**. Uma desembalagem falhada nunca elimina nada.

## Quando a desembalagem falha

A encomenda fica **Entregue**, e a sua página mostra **Desembalagem pendente** com o motivo:

| Motivo | O que fazer |
| --- | --- |
| Palavra-passe em falta ou errada | Escreva-a em **Palavra-passe do arquivo**, e depois **Desembalar**. |
| Volume em falta | Verifique que todos os volumes fazem parte do envio, e depois **Desembalar**. |
| ZIP cifrado | O Fret não o consegue abrir: desembale-o por si. |
| Arquivo danificado | A encomenda passa a **Encomenda danificada**: **Devolver ao cais** transfere-a de novo. |

A palavra-passe que escreve passa a ser a palavra-passe do envio. A mesma ação existe no armazém: **Desembalar de novo**.

<div class="more"><b>Para saber mais</b><p>A documentação técnica (em inglês), para os detalhes e as definições avançadas: <a href="https://sokteam.github.io/fret/use/unpacking/">Desembalagem</a></p></div>
