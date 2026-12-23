# PetVet Bauru — Novo Site Institucional

Redesign institucional completo da **PetVet Bauru**, desenvolvido com HTML5 semântico, CSS3 modular e JavaScript moderno, pronto para publicação estática na **Vercel** e uso com domínio próprio.

## Estrutura do projeto

```text
petvet-bauru/
├── index.html                  # Página principal completa
├── dermatologia.html           # Página dedicada à Dermatologia Veterinária
├── 404.html                    # Página de erro personalizada
├── vercel.json                 # Configuração de URLs limpas, cache e headers de segurança
├── manifest.webmanifest        # Manifesto básico da aplicação web
├── robots.txt                  # Instruções para mecanismos de busca
├── sitemap.xml                 # Mapa do site (atualize o domínio após publicar)
└── assets/
    ├── css/styles.css          # Sistema visual (verde-escuro, verde-sálvia, bege claro e branco)
    ├── js/site-config.js       # Arquivo central de dados editáveis ("A confirmar")
    ├── js/main.js              # Hidratação dinâmica, menu mobile, modal, formulário e animações
    └── images/                 # Imagens licenciadas (Pexels) e favicon SVG
```

## Política de transparência ("A confirmar")

Nenhuma informação não confirmada foi inventada. Todos os campos pendentes estão centralizados em **`assets/js/site-config.js`** e exibidos como **A confirmar**:

- WhatsApp, telefone fixo, e-mail e Instagram
- Endereço completo, CEP e mapa do Google Maps
- Horários de atendimento e plantão/emergências
- História, data de fundação e CRMV da clínica
- Equipe veterinária (nomes, formações e CRMV-SP)
- Serviços adicionais além do destaque em dermatologia veterinária
- Avaliações reais de clientes (nenhum depoimento fictício)

## Como atualizar os dados da clínica

Abra `assets/js/site-config.js` e preencha os valores confirmados:

1. **WhatsApp:** em `contact.whatsappNumber`, informe somente dígitos com DDI (ex.: `"5514999999999"`). Em `contact.whatsappDisplay`, informe o texto formatado (ex.: `"(14) 99999-9999"`).
2. **Telefone / E-mail / Instagram:** preencha `phoneHref`, `phoneDisplay`, `email`, `emailDisplay`, `instagramUrl` e `instagramDisplay`. Os links clicáveis aparecem automaticamente.
3. **Endereço e Google Maps:** atualize `address.street`, `neighborhood`, `cep`, `mapsEmbedUrl` (URL do `iframe` de compartilhamento) e `mapsDirectionsUrl`.
4. **Horários:** edite os itens do array `hours`.
5. **Equipe:** adicione objetos reais no array `team` (nome, função, CRMV, formação e foto).
6. **Serviços:** altere `confirmed: true` e `status: "Confirmado"` (ou remova/adicione itens) em `services`.
7. **Avaliações:** adicione apenas depoimentos reais autorizados em `reviews` e, se desejar, `googleReviewsUrl`.

## Publicação na Vercel

O projeto não exige etapa de build (`Framework Preset: Other`).

1. Suba esta pasta para um repositório no GitHub, GitLab ou Bitbucket (ou use a Vercel CLI: `vercel`).
2. Na Vercel, importe o projeto mantendo o diretório raiz como `petvet-bauru/`.
3. Após conectar o domínio próprio:
   - Atualize a URL em `robots.txt` e `sitemap.xml`.
   - Atualize `og:image` e `twitter:image` em `index.html` e `dermatologia.html` para URLs absolutas com `https://`.
   - Atualize `domainPlaceholder` em `assets/js/site-config.js`.

## Créditos de imagem

As fotografias de apoio utilizadas neste projeto foram obtidas no **Pexels** (licença Pexels para uso comercial/institucional sem atribuição obrigatória):

- `assets/images/hero-atendimento.jpg` — Pexels Photo 6235233
- `assets/images/dermatologia-destaque.jpg` — Pexels Photo 18708973
- `assets/images/consulta-editorial.jpg` — Pexels Photo 6235020
- `assets/images/consulta-shiba.jpg` — Pexels Photo 39550290
- `assets/images/cuidado-filhote.jpg` — Pexels Photo 28644464

> Recomendação: quando a clínica tiver fotos próprias autorizadas da equipe e da estrutura, basta substituir os arquivos em `assets/images/` mantendo os mesmos nomes.
