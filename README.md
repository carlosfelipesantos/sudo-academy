# Sudo Academy

Plataforma de estudos e carreira em tecnologia. Abra `index.html` no navegador para usar a versão principal. Não é preciso instalar dependências, configurar um servidor ou fazer build. Também funciona em um servidor de arquivos estáticos.

## Comece por aqui

- **Campus** é um mapa interativo. Os prédios abrem Cursos, Biblioteca, Arena, Comunidade e Carreira. Clique no título da aula na barra inferior para ver seu curso ou no botão de reprodução para continuar a aula. O tema escuro acende as luzes das ilhas.
- **Explorar** abre o índice de todas as áreas. Em telas pequenas, procure o ícone de quatro quadrados.
- **Meus estudos** reúne a próxima aula, a trilha, a agenda e a prática do dia. Cada coluna do gráfico mostra o número de atividades daquele dia. Selecione a coluna para ver a data na agenda. O lápis edita a meta de horas.
- **Biblioteca** reúne cursos salvos, em andamento e concluídos, o histórico das últimas 40 aulas abertas e as anotações. O caderno permite baixar as notas como Markdown. Em **Nova coleção**, agrupe cursos de diferentes trilhas. Excluir uma coleção preserva os cursos e as notas.
- **Aprender → Cursos** permite buscar por nome e tecnologia, combinar nível e progresso e ordenar por nome ou carga horária. O marcador guarda o curso na biblioteca. Alterne entre **Capas** e **Lista** para ver os cursos com descrições. As aulas têm material escrito, animações, narração do navegador quando disponível, exercícios e certificados locais. Ative **Só leitura** dentro de uma aula para pausar o vídeo e ocultar o player. A preferência vale para as próximas aulas.
- **Praticar** inclui a arena JavaScript com testes em Web Worker, quizzes com revisão dos erros, flashcards com repetição espaçada e hackathons.
- **Comunidade** inclui o feed, stories, perguntas, comentários, perfis, publicações e salvos. São interações locais. As pessoas, empresas, vagas e faixas salariais são exemplos fictícios.
- **Carreira** reúne o radar, a análise de descrições de vaga, o currículo, o plano de estudo, o acompanhamento de candidaturas e o simulador de entrevistas.
- **Meu progresso** detalha a evolução, as conquistas e o progresso para a área escolhida.

## Atalhos e foco

No mapa, arraste para mover e use a roda do mouse, dois dedos ou os botões para alterar o zoom. Com o mapa em foco, use as setas para mover, + e − para ampliar e reduzir, 0 para centralizar, Tab para percorrer as ilhas e Enter para abrir.

Use Ctrl+K, Cmd+K ou / para buscar aulas, cursos, anotações e vagas. Use as setas e Enter para navegar. Esc fecha janelas. Na arena, Ctrl+Enter executa os testes.

O relógio permite sessões de 15, 25, 45 ou 60 minutos. A contagem continua durante a navegação. É possível pausar e retomar. A meta considera os últimos sete dias. Para evitar somar duas vezes o mesmo estudo, cada dia usa o maior valor entre os minutos de foco concluídos e a duração estimada das aulas concluídas com prática (três vezes a leitura).

## Dados e privacidade

A primeira visita usa um perfil de demonstração. O botão **Criar meu perfil** começa do zero. Antes de substituir o perfil, use **Baixar backup** no menu do avatar se quiser conservar o progresso da demonstração.

Os dados ficam no armazenamento local do navegador, na chave `sudoacademy.v1`. A interface principal usa também preferências locais de tema, leitura, visualização de cursos e foco. Não há sincronização com servidor. Se mudar de navegador, endereço ou pasta, leve um backup JSON. Para importar, entre em **Meu perfil → Restaurar backup**, escolha seu arquivo ou cole o JSON e clique em **Restaurar**. A restauração substitui os dados locais. Guarde os backups em local privado, pois podem conter dados do currículo.

## Estrutura

- `index.html` e `app/index.html` abrem a versão principal.
- `app/study.js` e `app/theme.css` implementam a navegação, os estudos, a biblioteca, o foco e os temas.
- `app/campus.js` e `app/campus.css` implementam o mapa e a identidade visual das áreas. O campus usa quatro renderizações locais com coordenadas ortográficas. O navegador carrega apenas a imagem do enquadramento e tema ativos.
- `art/campus.py` é o projeto procedural das ilhas para Blender 5.3. Os comandos opcionais para gerar a arte estão no começo do arquivo.
- `shared/` contém o conteúdo, os componentes e as telas compartilhadas.
- `terminal/` e `blueprint/` mantêm os temas anteriores.
- `assets/` contém as peças 3D renderizadas em WebP, a fonte Inter com sua licença, os logos de tecnologias e as fotos.

Logos de tecnologias do [Devicon](https://devicon.dev) sob licença MIT. As marcas pertencem aos seus donos. Fotos do [Unsplash](https://unsplash.com) sob licença Unsplash. A versão principal carrega a fonte Inter localmente. A licença SIL Open Font License 1.1 está em `assets/Inter-OFL.txt`.
