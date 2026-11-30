---
title: Transportadoras e contas
description: Adicionar um serviço debrid ou uma conta premium, e perceber como o Fret escolhe a rota.
order: 4
---

O Fret vai buscar os seus ficheiros a dois tipos de serviços:

- as **transportadoras** são os próprios serviços de alojamento: 1fichier, Rapidgator, MEGA, Google Drive, Dropbox, MediaFire, Pixeldrain, WeTransfer;
- os **transitários** são os serviços debrid, AllDebrid e Real-Debrid: com uma subscrição, desbloqueiam as ligações de muitos serviços de alojamento e entregam-nas à velocidade máxima.

Qualquer outra ligação `http` ou `https` é transferida tal como está, como **ligação direta**. O ecrã **Transportadoras** mostra-as todas, com o estado das suas contas.

## Como o Fret escolhe a rota

Quando uma encomenda parte, o Fret tenta por esta ordem:

1. **os seus transitários** que suportam o serviço de alojamento da ligação;
2. **a sua conta premium** nesse serviço;
3. **o modo gratuito** do serviço, quando existe;
4. **a própria ligação**, quando nenhuma transportadora a conhece.

Quando uma rota falha por causa da conta (chave recusada, quota esgotada), o Fret passa sozinho à seguinte. Quando o problema é o próprio ficheiro (ligação morta, palavra-passe errada), para: outra rota teria a mesma resposta.

## Adicionar uma conta

No ecrã **Transportadoras**, clique no serviço, introduza a chave ou os dados de acesso, e depois **Adicionar**. O Fret verifica-os de imediato junto do serviço, e depois a cada 12 horas.

| Serviço | O que precisa | Onde encontrar |
| --- | --- | --- |
| AllDebrid | Chave API | Em alldebrid.com, na secção «API keys» da sua conta. |
| Real-Debrid | Token API | Em real-debrid.com/apitoken. |
| 1fichier | Chave API | Nas definições da sua conta (assinantes). Sem chave: modo gratuito. |
| Rapidgator | Utilizador e palavra-passe | Os da sua conta Rapidgator. |
| Pixeldrain | Chave API, opcional | Em pixeldrain.com/user/api_keys. Sem chave: modo gratuito. |

O MEGA, o Google Drive, o Dropbox, o MediaFire e o WeTransfer não precisam de conta: o Fret transfere as suas ligações públicas.

As suas chaves são cifradas no servidor e nunca mais são mostradas por inteiro, só os quatro últimos caracteres. **Substituir** muda uma chave, **Remover** apaga-a, **Testar** verifica-a de imediato e **Desativar** guarda-a sem a usar.

## O estado das suas contas

| Carimbo | O que significa | Usada para transferir |
| --- | --- | --- |
| **Aprovada** | Conta premium válida. | Sim |
| **A verificar** | Guardada, ainda não verificada. | Sim |
| **Não premium** | Chave válida, mas sem subscrição. | Não |
| **Expirada** | A subscrição terminou. | Não |
| **Recusada** | O serviço rejeita a chave ou a palavra-passe. | Não |
| **Inacessível** | A verificação falhou (serviço em baixo, rede). | Se era premium na última verificação |
| **Desativada** | Posta de lado com **Desativar**. | Não |

Quando um serviço recusa a chave durante uma transferência, a conta passa de imediato a **Recusada**. Quando indica uma quota esgotada, a conta é posta de lado durante uma hora. Em ambos os casos, a encomenda passa à rota seguinte.

## Modo gratuito

Sem subscrição, alguns serviços de alojamento só aceitam poucas encomendas de cada vez: uma para o 1fichier, o MEGA e o Rapidgator, duas para o Pixeldrain. As outras encomendas esperam a sua vez sem bloquear o resto do cais. Um transitário aprovado ou uma conta premium levanta este limite.

Alguns serviços impõem também uma espera antes de cada transferência gratuita: a encomenda fica então **Retida na alfândega** até à hora indicada, e depois volta a partir sozinha.

> **Rapidgator** Em modo gratuito, o Rapidgator pede um captcha, que o Fret não resolve: as suas ligações esperam por uma conta ou por um transitário que o suporte.

<div class="more"><b>Para saber mais</b><p>A documentação técnica (em inglês), para os detalhes e as definições avançadas: <a href="https://sokteam.github.io/fret/use/carriers/">Transportadoras e transitários</a> · <a href="https://sokteam.github.io/fret/reference/services/">Serviços suportados</a></p></div>
