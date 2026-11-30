---
title: Primeiros passos
description: Da instalação ao primeiro ficheiro entregue, em cerca de dez minutos.
order: 1
---

## O que precisa

- **Uma máquina que fique ligada** enquanto transfere: um servidor, um NAS, um Raspberry Pi ou o seu computador.
- **O Docker** nessa máquina. Em Linux, também funciona só o programa.
- **As ligações** dos ficheiros que quer transferir.

## Instalar o Fret

Na máquina escolhida, abra um terminal e execute este comando:

```
docker run -d --name fret --restart unless-stopped \
  -p 8080:8080 -p 9666:9666 \
  -v fret-data:/data -v fret-downloads:/downloads \
  ghcr.io/sokteam/fret:latest
```

O Fret arranca, e volta a arrancar sozinho com a máquina. Se o seu NAS tiver uma interface para o Docker, pode criar o contentor aí, sem terminal, com as mesmas definições: a imagem `ghcr.io/sokteam/fret:latest`, a porta `8080` e as duas pastas `/data` e `/downloads`.

> **Bom saber** Os seus ficheiros chegam à pasta montada em `/downloads`. Para os encontrar diretamente na sua máquina, monte aí uma das suas pastas: a página [Installation](https://sokteam.github.io/fret/guide/installation/) da documentação mostra como.

## Abrir o cais

No navegador, abra `http://localhost:8080`, ou o endereço da máquina seguido de `:8080` se o Fret funcionar noutro lado, por exemplo `http://192.168.1.20:8080`.

Na primeira visita, o Fret mostra o ecrã **Primeira utilização**. Escolha uma palavra-passe com pelo menos 8 caracteres, confirme-a e clique em **Abrir o cais**. Esta palavra-passe é pedida em cada novo dispositivo.

Chega a **O cais**: está vazio e pronto.

## Adicionar as suas contas

Este passo é opcional. Se tiver um serviço debrid (AllDebrid, Real-Debrid) ou uma conta premium num serviço de alojamento (1fichier, Rapidgator, Pixeldrain), abra **Transportadoras** na barra superior e adicione a chave. O Fret verifica-a de imediato:

| Carimbo | O que significa |
| --- | --- |
| **Aprovada** | A chave é válida, o Fret vai usá-la. |
| **Recusada** | A chave não foi aceite: verifique-a e cole-a de novo. |

Mesmo sem conta, o Fret já transfere as ligações diretas e o modo gratuito dos serviços de alojamento que o permitem.

## Enviar as primeiras ligações

Clique em **Novo envio**, ou prima <kbd>N</kbd>, e cole as suas ligações em **Ligações a enviar**. Pode colar um bloco de texto inteiro, uma mensagem por exemplo: o Fret fica com as ligações e ignora o resto.

Um momento depois, cada ligação foi verificada junto da sua transportadora:

| Estado | O que significa |
| --- | --- |
| **Disponível** | O ficheiro está online. |
| **Não encontrada** | A ligação está morta: fica fora do envio. |
| **À partida** | O serviço não disse nada antecipadamente; a ligação será verificada à partida. |

Por baixo das ligações, tudo é opcional: o nome do envio, uma palavra-passe para ligações ou arquivos protegidos, uma pasta do armazém (por exemplo `series/doc`) e a prioridade. Por fim, clique em **Enviar 3 encomendas**: o botão conta as encomendas do seu envio.

## Acompanhar a viagem

Volta ao cais. As suas encomendas esperam em **No cais**, e depois tomam uma porta assim que uma fica livre: passam a **Recolhida**, depois a **Em trânsito**, com a velocidade e o tempo restante.

Clique numa encomenda: aparece a sua etiqueta, carimbada em cada etapa. **Abrir a encomenda** mostra os detalhes, pedaço a pedaço, e o histórico da viagem.

À chegada, o Fret verifica o ficheiro (**Inspeção à chegada**) e marca-o como **Entregue**. Se for um arquivo, é desembalado assim que todos os volumes chegam.

## Encontrar o ficheiro

O ficheiro está na sua pasta de transferências, na raiz ou na pasta escolhida para o envio.

Quando todas as encomendas de um envio estão entregues, o envio deixa o cais e vai para o **Armazém**: 24 horas depois da última encomenda, ou de imediato se clicar em **Arrumar**. Pode encontrá-lo aí a qualquer momento com a pesquisa.

## E a seguir?

- [Enviar ficheiros](/pt/guide/shipping): tudo o que um novo envio permite, incluindo prioridades e ligações de pastas.
- [Transportadoras e contas](/pt/guide/carriers): como o Fret escolhe a melhor rota para cada ficheiro.
- [Enviar a partir do navegador](/pt/guide/browser): enviar com um clique a partir de um site.

<div class="more"><b>Para saber mais</b><p>A documentação técnica (em inglês), para os detalhes e as definições avançadas: <a href="https://sokteam.github.io/fret/guide/installation/">Instalação detalhada</a> · <a href="https://sokteam.github.io/fret/operate/configuration/">Configuração</a> · <a href="https://sokteam.github.io/fret/guide/installation/#as-a-systemd-service">Serviço systemd</a></p></div>
