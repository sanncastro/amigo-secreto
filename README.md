# Amigo Secreto do Alex

Site estático com sugestões de Natal de 2026 e orçamento de R$ 50 a R$ 80. HTML, CSS e JavaScript puro, sem dependências.

## Prévia local

Na raiz do projeto, execute `python3 -m http.server 3000` e acesse `http://localhost:3000/`.

## Atualizar os presentes

Edite a lista `presentes` em `assets/presentes.js`. Use o campo opcional `referencia` para adicionar um link da Shopee a um cartão. O campo `imagem` corresponde ao nome do arquivo WebP em `assets/images/`, sem a extensão. As imagens são ilustrações geradas para o projeto e estão armazenadas localmente.

Ao atualizar uma referência, confira o anúncio, o preço, a disponibilidade e a variante selecionada. No caso do hub, confira se o anúncio declara suporte a Samsung DeX pela saída HDMI para o Galaxy S25 Ultra.

## GitHub Pages

Após a aprovação, publique os arquivos na raiz do repositório público `amigo-secreto`. Em **Settings → Pages**, configure **Deploy from a branch**, selecione a branch `main` e a pasta `/ (root)`. O endereço seguirá o padrão `https://usuario.github.io/amigo-secreto/`.
