---
title: Perguntas e resolução de problemas
description: Respostas às perguntas frequentes, e o que fazer quando uma encomenda não parte ou não chega.
order: 9
---

## Geral

### O Fret é gratuito?

Sim. O Fret é software livre, o seu código é aberto, sob a licença AGPL-3.0. Não há versão paga nem conta para criar.

### Preciso de um serviço debrid?

Não. Sem ele, o Fret passa pelas suas contas premium, pelo modo gratuito dos serviços de alojamento ou pela ligação direta. Com o AllDebrid ou o Real-Debrid, abre também todos os serviços de alojamento da sua subscrição.

### O Fret trata torrents ou captchas?

Não. O Fret dedica-se às transferências diretas: torrents e ligações magnet não estão previstos, e não resolve captchas. Um serviço que peça um, como o Rapidgator em modo gratuito, passa por uma conta ou um transitário.

### Várias pessoas podem usá-lo?

O Fret é feito para uma pessoa: uma única palavra-passe protege todo o cais. Vários dispositivos podem iniciar sessão com essa palavra-passe.

### O que acontece se o Fret reiniciar a meio de uma transferência?

Nada se perde. As encomendas em trânsito retomam exatamente onde estavam, desde que o servidor de origem aceite enviar o resto do ficheiro. Caso contrário, a encomenda recomeça do início, em vez de arriscar um ficheiro danificado.

### Como atualizo o Fret?

Com o Docker Compose, dois comandos: `docker compose pull`, depois `docker compose up -d`. As suas definições e os seus envios são mantidos, e as transferências em curso retomam.

## Uma encomenda não parte ou não chega

O Fret reconhece cada problema e age sozinho quando pode. Abra a encomenda: o seu **motivo** diz o que se passa.

| O que vê | Porquê | O que fazer |
| --- | --- | --- |
| **Entrega falhada** | Corte de rede ou servidor ocupado. | Nada: o Fret tenta de novo sozinho, com intervalos cada vez maiores. Após 5 tentativas, a encomenda fica retida; **Libertar** volta a pô-la a caminho. |
| **Retida na alfândega** | O serviço impõe uma espera em modo gratuito. | Nada: a encomenda volta a partir sozinha à hora indicada. |
| **Devolvida ao remetente** | A ligação está morta, ou o acesso foi recusado. | Verifique a ligação. Se voltar a funcionar, **Devolver ao cais**. |
| **Retida no cais**, palavra-passe | A ligação está protegida. | Elimine a encomenda e envie a ligação de novo com a palavra-passe certa. |
| **Retida no cais**, só para assinantes | O ficheiro precisa de uma conta premium. | Adicione uma conta ou um transitário, e depois **Libertar**. |
| **Retida no cais**, chave recusada ou quota | A sua conta foi recusada. | O Fret já tentou as outras rotas. Corrija a conta em **Transportadoras**, e depois **Libertar**. |
| **Encomenda danificada** | O tamanho não corresponde à chegada. | **Devolver ao cais** transfere-a de novo, desde o início. |
| **Já no armazém** | O ficheiro já existe. | Nada foi substituído. Para o transferir de novo, elimine o antigo ou mude-lhe o nome, e depois **Devolver ao cais**. |

## Outros problemas

### Nada sai do cais

Veja a linha por cima do título: **CAIS FECHADO** significa que o cais foi fechado à mão ou pelo **horário do cais**. Volte a abri-lo com **Abrir o cais**, ou verifique as suas faixas nas definições. Verifique também se os envios **Noturno** não estão simplesmente à espera da sua faixa.

### Está tudo lento

Veja o **gabarito** nas definições e no horário do cais: aplica-se o mais baixo dos limites. Em modo gratuito, um serviço de alojamento também pode limitar a velocidade ou aceitar só uma encomenda de cada vez.

### A interface mostra «Ligação perdida»

O Fret deixou de responder: está a reiniciar, ou a rede caiu. A interface volta a ligar-se sozinha assim que ele volta, e o cais recarrega.

### Esqueci-me da palavra-passe

A página [Troubleshooting](https://sokteam.github.io/fret/operate/troubleshooting/) da documentação explica como apagá-la do servidor. O Fret pede-lhe então uma nova, como na primeira utilização: os seus envios, as suas contas e os seus tokens são mantidos.

<div class="more"><b>Para saber mais</b><p>A documentação técnica (em inglês), para os detalhes e as definições avançadas: <a href="https://sokteam.github.io/fret/reference/statuses/">Estados</a> · <a href="https://sokteam.github.io/fret/operate/troubleshooting/">Resolução de problemas</a> · <a href="https://sokteam.github.io/fret/operate/upgrading/">Atualização</a></p></div>
