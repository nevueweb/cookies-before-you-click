# Cookies antes do clique: 33 sites brasileiros

Quantos cookies um site grava antes de você clicar em qualquer coisa? Em 29/12/2026 abrimos a página inicial de 33 sites muito conhecidos no Brasil, num navegador vazio, sem clicar em nada, e contamos depois de 25 segundos.

- O site do meio da tabela gravou 116 cookies. 17 dos 33 passaram de 100.
- O Metrópoles gravou 707. O PicPay, nenhum.
- Em 29 dos 33, parte dos cookies era de outros domínios, não do próprio site.
- Só quatro já mostravam, no primeiro aviso, um botão para recusar.

![Gráfico de barras com os cookies gravados pela página inicial de 33 sites brasileiros em 25 segundos, sem clique, em 29/12/2026.](chart-brasil.png)

[The study of well-known websites in the United States is here, in English.](README.md)

## A tabela

Vale a menor contagem de duas visitas, com 44 minutos entre elas.

| Site | Grupo | Cookies | Domínios de fora | Aviso de cookies |
| --- | --- | ---: | ---: | --- |
| Metrópoles | Notícias | 707 | 252 | aparece, sem botão de recusar |
| Terra | Notícias | 562 | 197 | aparece, sem botão de recusar |
| Folha | Notícias | 426 | 172 | aparece, sem botão de recusar |
| Estadão | Notícias | 418 | 169 | aparece, sem botão de recusar |
| Exame | Notícias | 393 | 159 | aparece, sem botão de recusar |
| CNN Brasil | Notícias | 392 | 153 | aparece, sem botão de recusar |
| O Globo | Notícias | 297 | 127 | aparece, sem botão de recusar |
| iG | Notícias | 257 | 109 | não vimos |
| UOL | Notícias | 168 | 90 | aparece, sem botão de recusar |
| g1 | Notícias | 166 | 78 | aparece, sem botão de recusar |
| Natura | Lojas | 161 | 84 | não vimos |
| Netshoes | Lojas | 155 | 88 | não vimos |
| KaBuM! | Lojas | 145 | 77 | aparece, sem botão de recusar |
| Renner | Lojas | 138 | 62 | não vimos |
| R7 | Notícias | 124 | 74 | aparece, sem botão de recusar |
| O Boticário | Lojas | 117 | 64 | aceitar ou recusar |
| Alura | Tecnologia | 116 | 62 | não vimos |
| Amazon | Lojas | 72 | 42 | não vimos |
| Hostinger | Tecnologia | 50 | 20 | aceitar ou recusar |
| Conta Azul | Tecnologia | 43 | 20 | aparece, sem botão de recusar |
| Centauro | Lojas | 42 | 20 | não vimos |
| Olist | Tecnologia | 42 | 21 | aparece, sem botão de recusar |
| Locaweb | Tecnologia | 39 | 22 | aparece, sem botão de recusar |
| Casas Bahia | Lojas | 35 | 23 | não vimos |
| Nubank | Tecnologia | 35 | 21 | não vimos |
| Veja | Notícias | 27 | 15 | não vimos |
| TOTVS | Tecnologia | 22 | 17 | não vimos |
| Mercado Livre | Lojas | 17 | 10 | aparece, sem botão de recusar |
| Americanas | Lojas | 14 | 10 | aparece, sem botão de recusar |
| Nuvemshop | Tecnologia | 11 | 4 | aparece, sem botão de recusar |
| Rocketseat | Tecnologia | 9 | 10 | aceitar ou recusar |
| RD Station | Tecnologia | 7 | 9 | aparece, sem botão de recusar |
| PicPay | Tecnologia | 0 | 2 | aceitar ou recusar |

À parte, porque não são da lista: o [TabNews](https://www.tabnews.com.br) gravou 1 cookie e o [nevue.io](https://nevue.io) gravou 0. O nevue.io é nosso: fazemos analytics que funciona sem cookies, e foi daí que veio a curiosidade.

"Aceitar ou recusar" quer dizer que o primeiro aviso já tinha um botão para recusar. "Aparece" são os outros avisos: só um botão, um link para preferências ou, em alguns sites, um texto em inglês feito para visitantes dos Estados Unidos. "Não vimos" quer dizer que não havia aviso de cookies na tela aos 25 segundos. A Renner, por exemplo, mostrava um aviso sobre a política de privacidade que não falava em cookies.

## Como contamos

- 12 portais de notícias, 12 lojas e 12 empresas de tecnologia. A lista foi fechada antes da primeira contagem e nada mudou depois que vimos os números. Empresas que vendem analytics como o nosso ficaram de fora.
- A cada visita, um Chrome for Testing 159 novo e vazio, sem extensões. Ele avisa que é controlado por um programa. Não escondemos nada.
- Só a página inicial. Nenhum clique, nenhuma rolagem, nenhuma resposta ao aviso.
- Contamos 25 segundos depois de abrir o endereço, com a página terminada ou não.
- Um domínio é "de fora" quando não é o domínio registrado do próprio site.
- Olhamos a foto de cada página para conferir os avisos.
- Três sites ficaram fora da tabela. O iFood pediu verificação humana e não tentamos passar por ela. A Shopee mostrou só a escolha de idioma. No Magalu recebemos uma página de erro.

## O que estes números não dizem

- **O computador estava nos Estados Unidos.** Quem abre os mesmos sites no Brasil pode receber outros anúncios e outros avisos. Conta Azul, Exame, KaBuM!, Metrópoles e Olist nos mostraram um aviso em inglês, feito para quem está lá.
- Eles não dizem para que serve cada cookie nem se um site faz algo errado. Há cookies que guardam o carrinho ou evitam fraude.
- Eles não dizem nada sobre cumprir ou não a LGPD.
- São de um dia só. Os anúncios mudam a cada visita.
- Um domínio de fora nem sempre é de outra empresa. O g1, por exemplo, usa domínios da própria Globo.

## Arquivos

- [`data/2026-12-29-brazil.csv`](data/2026-12-29-brazil.csv): uma linha por site, com as duas visitas.
- [`data/2026-12-29-brazil-outside-domains.csv`](data/2026-12-29-brazil-outside-domains.csv): os domínios de fora que responderam em cada página.
- [`count.mjs`](count.mjs): um programa curto para contar de novo, por exemplo `node count.mjs g1.globo.com picpay.com`.

Um dos sites é seu e o número parece errado? [Abra uma issue](https://github.com/nevueweb/cookies-before-you-click/issues), em português mesmo, e contamos de novo.

Os dados são [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): pode usar como quiser, com um link para esta página.
