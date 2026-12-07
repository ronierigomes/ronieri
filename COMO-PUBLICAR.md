# Como visualizar, publicar no GitHub Pages e editar seu portfólio

Este guia reúne o passo a passo completo para testar o site no seu computador, publicá-lo gratuitamente no **GitHub Pages** (sem precisar instalar nenhum programa) e fazer futuras alterações.

---

## 1. Como testar o site agora no seu computador

1. Abra a pasta `C:\portfolio-design`.
2. Dê um **duplo clique** no arquivo `index.html`.
3. O portfólio abrirá direto no seu navegador padrão.
4. Para testar a versão de celular no computador:
   - No Chrome ou Edge, pressione **F12** (ou clique com o botão direito na página → **Inspecionar**).
   - Clique no ícone de **celular/tablet** no topo da barra que abriu (atalho `Ctrl + Shift + M`) e escolha um tamanho como iPhone ou Pixel.

---

## 2. Como publicar gratuitamente no GitHub Pages (pelo navegador)

Você não precisa instalar o Git no computador. Basta seguir estes passos:

### Passo A — Criar conta no GitHub (se ainda não tiver)
1. Acesse [github.com](https://github.com) e clique em **Sign up** para criar uma conta gratuita.
2. Confirme seu e-mail. *(Dica: o nome de usuário que você escolher aparecerá no endereço do site, ex.: `https://ronieri.github.io/portfolio/`.)*

### Passo B — Criar o repositório do portfólio
1. No GitHub, clique no botão **`+`** (no canto superior direito) → **New repository**.
2. Em **Repository name**, digite `portfolio` (ou, se quiser o endereço curto `https://seuusuario.github.io`, nomeie exatamente como `seuusuario.github.io`).
3. Deixe marcado como **Public** (necessário para GitHub Pages gratuito).
4. Clique em **Create repository**.

### Passo C — Enviar os arquivos do portfólio
1. Na tela do repositório recém-criado, clique no link **uploading an existing file**.
2. Abra a pasta `C:\portfolio-design` no Windows Explorer.
3. **Importante:** selecione **tudo o que está dentro** da pasta `C:\portfolio-design` (`index.html`, `projeto.html`, `sobre.html`, `contato.html`, `.nojekyll`, `COMO-PUBLICAR.md` e as pastas `assets`, `css`, `js`) e arraste para a área de upload no navegador.
   - *Atenção:* arraste os itens **de dentro** da pasta, e não a pasta `portfolio-design` fechada, para que o `index.html` fique na raiz do repositório.
4. Aguarde o envio de todos os arquivos e imagens terminar.
5. Lá embaixo, em **Commit changes**, clique no botão verde **Commit changes**.

### Passo D — Ativar o GitHub Pages
1. No menu superior do repositório, clique em **Settings**.
2. No menu lateral esquerdo, clique em **Pages**.
3. Em **Build and deployment → Source**, deixe **Deploy from a branch**.
4. Em **Branch**, selecione **main** e a pasta **`/ (root)`**, depois clique em **Save**.
5. Aguarde cerca de **1 a 3 minutos** e atualize a página **Settings → Pages**.
6. Vai aparecer no topo a mensagem **Your site is live at...** com o link pronto para você copiar e colocar no edital!

---

## 3. Checklist rápido antes de enviar o link no edital

- [ ] Abrir o link publicado no **celular** e conferir o menu, os cards e as galerias.
- [ ] Entrar em cada um dos **4 projetos** e testar a ampliação das fotos (lightbox).
- [ ] Conferir se os links externos (exposição digital, blog da ACT, Instagram e LinkedIn) abrem em nova aba.
- [ ] Testar as páginas **Sobre mim** (`sobre.html`), **Contato** (`contato.html`) e o botão **Copiar e-mail**.
- [ ] Se o edital pedir o link completo, enviar sempre com `https://` na frente.

---

## 4. Como editar textos ou adicionar novos projetos

Toda a sua bio, contatos e lista de projetos ficam em um único arquivo:
`C:\portfolio-design\js\dados.js`

- Você pode abri-lo com o **Bloco de Notas** ou **VS Code**.
- Para **atualizar a bio, e-mail ou links**: edite o bloco `perfil` no topo do arquivo.
- Para **adicionar um novo projeto**: copie um dos blocos dentro de `projetos: [ ... ]`, cole no início ou no fim da lista, coloque as imagens novas em uma nova pasta dentro de `assets\projetos\` e atualize os caminhos.
- **Dica:** quando o site tiver **5 ou mais projetos**, uma barra de filtro por categorias aparece automaticamente na página inicial.
- Depois de editar no computador, basta enviar o arquivo `js/dados.js` atualizado (e as novas imagens, se houver) pelo mesmo botão **Add file → Upload files** no GitHub.
