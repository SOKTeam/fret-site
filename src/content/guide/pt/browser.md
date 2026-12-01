---
title: Enviar a partir do navegador
description: Enviar ligações com um clique a partir de um site, com o Click’n’Load, mesmo quando o Fret funciona num NAS.
order: 5
---

A **Recolha** permite que sites e extensões do navegador enviem as suas ligações ao Fret com um clique. Fala **Click’n’Load**, a mesma língua do JDownloader e do pyLoad: tudo o que lhes consegue enviar ligações consegue enviá-las ao Fret.

## Como funciona

Um botão Click’n’Load numa página, ou uma extensão, envia as ligações para o endereço `127.0.0.1:9666`, ou seja, **para o computador onde o navegador funciona**. O Fret escuta nesta porta e transforma-as num envio, com o nome e a palavra-passe indicados pelo site.

Por segurança, o envio chega **em espera**: aparece um painel **Recolha** no topo do cais. **Enviar** põe-no a caminho, **Recusar** elimina-o.

> **Porquê esta confirmação?** Qualquer página que visite pode enviar ligações para esta porta. Sem confirmação, essas ligações partiriam de imediato e encheriam o seu cais. Pode desativá-la nas definições, mas só se aceitar esse risco.

## Se o Fret funcionar no mesmo computador

É o caso mais simples: não há nada a fazer. Com o Docker, basta verificar que a porta `9666` está aberta, como no comando dos [Primeiros passos](/pt/guide/getting-started).

## Se o Fret funcionar num NAS ou num servidor

O navegador envia as ligações para o **seu** computador, não para o NAS. Esse endereço tem portanto de levar ao Fret. Duas formas:

- **uma extensão que permita escolher o endereço** para onde envia: introduza o endereço do seu NAS e a porta `9666`;
- **um reencaminhamento de porta** do seu computador para o NAS. A página [Collection](https://opalehq.github.io/fret/use/collection/) da documentação dá o comando.

## Se nada chegar

- Verifique que **Recolha (Click'n'Load)** está ativada em **Definições › Recolha e desembalagem**: o endereço de escuta é mostrado aí.
- Se o JDownloader ou o pyLoad funcionarem na mesma máquina, já usam a porta `9666`, e o Fret arranca sem recolha. Feche-os e reinicie o Fret.

<div class="more"><b>Para saber mais</b><p>A documentação técnica (em inglês), para os detalhes e as definições avançadas: <a href="https://opalehq.github.io/fret/use/collection/">Recolha</a> · <a href="https://opalehq.github.io/fret/operate/configuration/">Configuração</a></p></div>
