# Portfólio de automação industrial

Site de Isabelle Oliveira Santos, programadora de CLP e supervisório, em português e inglês.

**No ar:** https://oliveiraisabelle.github.io/portifolio/

## Onde fica cada coisa

| Quero mudar | Arquivo |
| --- | --- |
| Cores do modo claro e do modo escuro | `css/cores.css` |
| Tamanhos, espaços e posições | `css/estilo.css` |
| Textos em português e inglês | `index.html` |
| Troca de página, idioma e prints | `js/site.js` |
| Botão de modo claro e escuro | `js/tema.js` |
| Prints dos projetos | pasta `img` |
| Ícones das ferramentas | pasta `img/ferramentas` |

## Como editar pelo GitHub

1. Abra o arquivo e clique no lápis (**Edit this file**).
2. Faça a mudança.
3. Clique em **Commit changes**, escreva em poucas palavras o que mudou e confirme.
4. Espere alguns minutos e atualize o site com **Ctrl+F5**.

Tudo o que é salvo na branch `main` vai ao ar.

## Mudar uma cor

Em `css/cores.css`, troque só o código da cor:

```css
--cor-destaque: #1f5f9e;
```

O arquivo tem um bloco para o modo claro e outro para o escuro. Confira os dois.

## Mudar um texto

O português fica dentro da tag e o inglês fica no `data-en`. Mude os dois:

```html
<h1 data-en="Projects">Projetos</h1>
```

No inglês, não use aspas duplas (`"`), porque elas fecham o `data-en`.

Os cartões dos projetos ficam na página Projetos. A página inicial copia de lá.

## Trocar um desenho por um print

Salve o print na pasta `img`, em `.png`, com um destes nomes:

- `hvac-farmaceutica-1.png`
- `celula-automotiva-1.png`
- `cabine-pintura-1.png`
- `padrao-oleo-gas-1.png`

O site encontra o print sozinho. Para mais imagens do mesmo projeto, use `-2` e `-3`.

**Antes de enviar, confira se o print não mostra cliente, planta, tag real nem IP.** O repositório é público e guarda o histórico, mesmo depois de apagar o arquivo.

## Colocar ou trocar o ícone de uma ferramenta

1. Salve a imagem em `img/ferramentas`, de preferência `.png` ou `.svg` com fundo transparente.
2. No `index.html`, procure a ferramenta na parte **4. FERRAMENTAS**.
3. Troque o nome do arquivo em `src="img/ferramentas/..."` pelo da sua imagem.
4. O nome completo, que aparece ao passar o mouse ou tocar no ícone, fica no `aria-label`.

Os logos são marcas dos fabricantes e aparecem só para identificar as ferramentas.

## Desfazer uma mudança

Abra o arquivo, clique em **History** e escolha a versão anterior. Copie o conteúdo antigo e salve de novo pelo lápis.

## Outros

- Para enviar o site já em inglês, use `?lang=en` no final do endereço.
- Fonte: Barlow, licença OFL, na pasta `fonts`.
