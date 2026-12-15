# sudo academy

Academia e guia de carreira em TI: trilhas de estudo, cursos com vídeo-aulas animadas, arena de código com testes automáticos, quiz, flashcards, hackathons, radar do que as vagas pedem, currículo com nota de triagem automática, acompanhamento de candidaturas e um início em formato de feed.

Tudo roda no navegador, sem servidor e sem build. Os dados do usuário ficam no `localStorage`.

## Como rodar

Abra o `index.html` no navegador. Se preferir um servidor local:

```bash
npx serve .
```

## O que tem

- **Início em feed:** stories, publicações, aulas curtas, perguntas de quiz respondidas no próprio feed, flashcards, vagas compatíveis, comunidade, abas Para você / Seguindo / Salvos.
- **Meu painel:** prontidão para a vaga-alvo, meta semanal, conquistas, candidaturas e evolução.
- **Aprender:** trilhas de carreira, cursos com aulas, checkpoints e certificados com código de verificação, catálogo de linguagens e ferramentas, áreas de atuação, orientador de carreira.
- **Praticar:** arena de código (JavaScript rodando em Web Worker com testes), quiz cronometrado, flashcards com repetição espaçada, hackathons.
- **Mercado e carreira:** radar de vagas, análise de uma vaga real colada pelo usuário, empresas e stacks, plano de estudo, currículo com preenchimento automático, quadro de candidaturas, guias e simulador de entrevista.

## Estrutura

```
index.html          app principal
shared/             dados (cursos, vagas, problemas...) e páginas
app/                tema "pro" (o visual atual)
terminal/, blueprint/  versões de tema anteriores
assets/logos/       logos de tecnologias (Devicon)
assets/img/         fotos (Unsplash)
```

## Créditos

- Logos de tecnologias: [Devicon](https://devicon.dev) (licença MIT). As marcas pertencem aos seus donos.
- Fotos: [Unsplash](https://unsplash.com) (licença Unsplash).
- Fontes: Geist e Geist Mono (Google Fonts).

Vagas, empresas, pessoas e publicações da comunidade são exemplos fictícios para demonstrar a plataforma.
