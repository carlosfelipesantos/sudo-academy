/* sudo academy — radar do mercado (vagas de exemplo) e guias de carreira */
window.SA = window.SA || {};

/* Vagas de exemplo, empresas fictícias. d = publicada há N dias. sal em mil R$/mês. */
SA.JOBS = [
  ['v01','Orbitra Pagamentos','Desenvolvedor(a) Frontend Júnior','frontend','Júnior','Remoto','Brasil',[4,5.5],['html','js','react','git'],['ts','testing','figma'],2,
   'Time de checkout procura pessoa para construir telas de pagamento acessíveis e rápidas. Você vai trabalhar com design system próprio e revisão de código diária.'],
  ['v02','Nuvelo Saúde','Frontend Pleno — React + TypeScript','frontend','Pleno','Híbrido','São Paulo, SP',[8,11],['react','ts','testing','git'],['next','cicd','figma'],5,
   'Plataforma de telemedicina. Responsável por fluxos de agendamento e prontuário, com foco em acessibilidade e performance.'],
  ['v03','Kairo Commerce','Desenvolvedor(a) Frontend Sênior','frontend','Sênior','Remoto','Brasil',[13,17],['react','next','ts','testing'],['node','aws','observ'],9,
   'E-commerce com picos de 50 mil acessos simultâneos. Lidere decisões de arquitetura de frontend e performance (Core Web Vitals).'],
  ['v04','Vetor Educação','Estágio em Desenvolvimento Web','frontend','Estágio','Presencial','Recife, PE',[1.8,2.2],['html','js','git'],['react','sql'],1,
   'Estágio de 6h em edtech. Mentoria semanal, trilha de aprendizado e participação em todas as cerimônias do time.'],
  ['v05','Quasar Bank','Desenvolvedor(a) Backend Java Pleno','backend','Pleno','Híbrido','São Paulo, SP',[9,12],['java','spring','sql','git','docker'],['kafka','aws','k8s'],3,
   'Banco digital. Microsserviços de conta corrente com Spring Boot, eventos em Kafka e alta disponibilidade.'],
  ['v06','Bravia Seguros','Desenvolvedor(a) Backend Júnior .NET','backend','Júnior','Híbrido','Curitiba, PR',[4.5,6],['csharp','dotnet','sql','git'],['azure','docker'],6,
   'Sistemas de emissão de apólices. Ambiente com pareamento frequente e plano de carreira claro.'],
  ['v07','Tucano Delivery','Backend Engineer Go — Pleno/Sênior','backend','Sênior','Remoto','Brasil',[13,18],['go','sql','docker','k8s','kafka'],['aws','observ','redis'],4,
   'Plataforma de pedidos com milhões de eventos por dia. Responsável por serviços de roteamento e despacho.'],
  ['v08','Mandacaru Tech','Desenvolvedor(a) Node.js Pleno','backend','Pleno','Remoto','Brasil',[8,10],['node','ts','postgres','git','docker'],['aws','redis','testing'],7,
   'Software house atendendo varejo e agro. APIs REST e integrações com ERPs.'],
  ['v09','Ferrovia Labs','Desenvolvedor(a) Python Júnior','backend','Júnior','Remoto','Brasil',[4,5.5],['python','django','sql','git'],['docker','aws'],2,
   'Startup de logística ferroviária. APIs com FastAPI e rotinas de integração.'],
  ['v10','Polar Sistemas','Desenvolvedor(a) Fullstack Pleno','fullstack','Pleno','Híbrido','Belo Horizonte, MG',[8,10.5],['react','node','ts','sql','git'],['docker','cicd','aws'],8,
   'SaaS de gestão para clínicas. Você vai entregar features de ponta a ponta com autonomia.'],
  ['v11','Kairo Commerce','Fullstack Júnior (PHP + Vue)','fullstack','Júnior','Presencial','Campinas, SP',[3.8,5],['php','vue','sql','git'],['docker','html'],10,
   'Manutenção e evolução da loja virtual e do painel administrativo.'],
  ['v12','Trilho Mobilidade','Desenvolvedor(a) Mobile Flutter Pleno','mobile','Pleno','Remoto','Brasil',[8.5,11],['flutter','dart','git','postman'],['kotlin','swift','testing'],3,
   'App de mobilidade urbana com 2 milhões de usuários. Offline first, mapas e pagamentos.'],
  ['v13','Synapse Health','Desenvolvedor(a) Android Júnior','mobile','Júnior','Híbrido','Porto Alegre, RS',[4.5,6],['kotlin','git'],['testing','postman'],12,
   'App de acompanhamento de pacientes com Jetpack Compose.'],
  ['v14','Cobalto Varejo','Analista de Dados Júnior','dados','Júnior','Híbrido','São Paulo, SP',[4,5],['sql','excel','powerbi'],['python','pandas'],1,
   'Time de inteligência comercial. Dashboards de vendas, estoque e campanhas.'],
  ['v15','Aurora Agro Analytics','Analista de BI Pleno','dados','Pleno','Remoto','Brasil',[7,9],['sql','powerbi','excel'],['python','gcp'],6,
   'Indicadores de safra, logística e financeiro para cooperativas.'],
  ['v16','Quasar Bank','Analista de Dados Pleno — Produto','dados','Pleno','Remoto','Brasil',[8,10],['sql','python','pandas'],['powerbi','gcp','jira'],4,
   'Análises de funil, experimentos A/B e métricas de produto do app.'],
  ['v17','Maré Energia','Engenheiro(a) de Dados Pleno','engdados','Pleno','Remoto','Brasil',[10,13],['python','sql','spark','aws'],['kafka','terraform','docker'],5,
   'Pipelines de dados de medidores inteligentes em tempo quase real.'],
  ['v18','Orbitra Pagamentos','Engenheiro(a) de Dados Sênior','engdados','Sênior','Híbrido','São Paulo, SP',[15,19],['spark','python','sql','kafka','aws'],['terraform','k8s'],11,
   'Plataforma de dados para prevenção a fraude e conciliação.'],
  ['v19','Synapse Health','Cientista de Dados Pleno','ia','Pleno','Remoto','Brasil',[10,13],['python','pandas','sql','pytorch'],['docker','aws','llm'],7,
   'Modelos de risco clínico e previsão de demanda hospitalar.'],
  ['v20','Lince Digital','Engenheiro(a) de IA — LLMs','ia','Sênior','Remoto','Brasil',[16,22],['python','llm','django','docker'],['aws','k8s','postgres'],2,
   'Produtos com agentes e RAG para atendimento. Avaliação, observabilidade e segurança de LLMs.'],
  ['v21','Vetor Educação','Desenvolvedor(a) de IA Júnior','ia','Júnior','Remoto','Brasil',[5,6.5],['python','llm','sql'],['pandas','docker'],3,
   'Assistentes de estudo e correção automática de redações.'],
  ['v22','Ipê Cloud','Analista DevOps Júnior','devops','Júnior','Remoto','Brasil',[5,6.5],['linux','git','docker','cicd'],['aws','terraform','k8s'],4,
   'Provedora de cloud gerenciada. Pipelines, automações e suporte a clientes.'],
  ['v23','Tucano Delivery','SRE Pleno','devops','Pleno','Remoto','Brasil',[11,14],['k8s','aws','terraform','observ','linux'],['go','python'],6,
   'Confiabilidade da plataforma: SLOs, on-call, automação e post-mortems sem culpa.'],
  ['v24','Bravia Seguros','Analista de Cloud Azure Pleno','cloud','Pleno','Híbrido','Curitiba, PR',[9,12],['azure','terraform','redes'],['k8s','cicd'],9,
   'Migração de datacenter para Azure e governança de custos.'],
  ['v25','Lince Digital','Analista de Segurança — SOC N1','seguranca','Júnior','Presencial','Brasília, DF',[4.5,6],['redes','linux','security'],['python','aws'],2,
   'Monitoramento 24x7 em escala, triagem de alertas no SIEM e resposta inicial a incidentes.'],
  ['v26','Orbitra Pagamentos','Pentester Pleno','seguranca','Pleno','Remoto','Brasil',[10,13],['security','redes','linux','python'],['aws','k8s'],8,
   'Testes de invasão em aplicações web, mobile e APIs de pagamento. Certificações são diferencial.'],
  ['v27','Nuvelo Saúde','QA Analyst Júnior','qa','Júnior','Remoto','Brasil',[4,5],['testing','postman','sql','jira'],['js','cicd'],1,
   'Testes manuais e primeiros passos em automação com Playwright.'],
  ['v28','Polar Sistemas','QA Automation Pleno','qa','Pleno','Híbrido','Belo Horizonte, MG',[7,9],['testing','js','postman','cicd','git'],['ts','docker'],5,
   'Estratégia de automação E2E e de API para todo o produto.'],
  ['v29','Cobalto Varejo','Analista de Suporte N1','suporte','Júnior','Presencial','São Paulo, SP',[2.4,3],['ad','redes','excel'],['linux','jira'],1,
   'Atendimento a lojas e escritório: contas, impressoras, rede e Microsoft 365.'],
  ['v30','Maré Energia','Analista de Infraestrutura N2','suporte','Pleno','Híbrido','Salvador, BA',[5,6.5],['ad','redes','linux'],['azure','aws'],7,
   'Servidores Windows e Linux, backup, VPN e firewall.'],
  ['v31','Pixelaria Games','Programador(a) de Jogos Júnior','gamedev','Júnior','Remoto','Brasil',[4,5.5],['unity','csharp','git'],['cpp'],13,
   'Estúdio indie de jogos mobile. Mecânicas, UI de jogo e integração de anúncios.'],
  ['v32','Mandacaru Tech','Product Owner','produto','Pleno','Remoto','Brasil',[9,12],['jira','sql','figma'],['powerbi'],6,
   'Produto de gestão agrícola. Discovery com produtores, backlog e métricas.'],
  ['v33','Nuvelo Saúde','UX/UI Designer Pleno','ux','Pleno','Remoto','Brasil',[7,9],['figma'],['html','jira'],4,
   'Design de jornadas de pacientes e profissionais, pesquisa e design system.'],
  ['v34','Ipê Cloud','Desenvolvedor(a) Backend Go Júnior','backend','Júnior','Remoto','Brasil',[5,6.5],['go','linux','git','docker'],['k8s','postgres'],3,
   'Ferramentas internas de provisionamento e APIs de clientes.'],
  ['v35','Aurora Agro Analytics','Engenheiro(a) de Machine Learning','ia','Pleno','Híbrido','Goiânia, GO',[10,13],['python','pytorch','docker','sql'],['aws','spark'],10,
   'Visão computacional para monitoramento de lavouras com imagens de drone.'],
  ['v36','Trilho Mobilidade','Desenvolvedor(a) React Native Júnior','mobile','Júnior','Remoto','Brasil',[4.5,6],['rn','js','git'],['ts','testing'],2,
   'App do motorista parceiro: telas, mapas e notificações.']
].map(([id,co,role,area,level,mode,city,sal,must,nice,d,desc])=>({id,co,role,area,level,mode,city,sal,must,nice,d,desc}));
SA.job = id => SA.JOBS.find(j=>j.id===id);

/* Guias: "Como conseguir vagas" */
SA.GUIDES = [
  {id:'processo',t:'Como funciona um processo seletivo em TI',min:6,sum:'As etapas, o que cada uma avalia e onde a maioria das pessoas cai.',
   body:`Um processo típico tem cinco etapas. Cada uma elimina por um motivo diferente:

- **Triagem (ATS + recrutador):** palavras-chave, cargo, localização, senioridade. Cai quem não adapta o currículo à vaga.
- **Conversa com RH:** comunicação, motivação, expectativa salarial, disponibilidade.
- **Avaliação técnica:** teste para casa, live coding ou perguntas técnicas.
- **Entrevista técnica/gestão:** profundidade, raciocínio, trabalho em equipe.
- **Proposta:** negociação.

> Registre cada candidatura em **Candidaturas**. Depois de 10, a plataforma mostra em qual etapa você mais perde — e esse é o ponto a atacar.`,
   check:['Sei qual etapa mais me elimina','Tenho currículo adaptado por vaga','Tenho uma pretensão salarial pesquisada']},
  {id:'curriculo',t:'Currículo que passa no ATS e convence pessoas',min:7,sum:'Formato, palavras-chave, resultados mensuráveis e erros que eliminam.',
   body:`- **Uma página** para júnior/pleno; duas no máximo para sênior
- **Uma coluna** e títulos padrão (Experiência, Formação, Habilidades) para o ATS ler corretamente
- Use as **mesmas palavras** da vaga: se ela diz "PostgreSQL", não escreva só "banco de dados"
- Cada experiência: **verbo de ação + o que fez + resultado com número**
  "Reduzi o tempo de carregamento da página de produto em 40% com lazy loading"
- Links: LinkedIn, GitHub e portfólio clicáveis
- Sem foto, idade, estado civil ou documentos

Use o **Construtor de currículo** com o **Analisador ATS** apontando para a vaga-alvo.`,
   check:['Currículo com 1 página','Pelo menos 3 resultados com números','Palavras-chave da vaga presentes']},
  {id:'linkedin',t:'LinkedIn que atrai recrutadores',min:5,sum:'Título, sobre, projetos e a rotina de 15 minutos por dia.',
   body:`- **Título:** cargo-alvo + stack. "Desenvolvedora Frontend | React · TypeScript · Acessibilidade"
- **Sobre:** quem você é, o que já construiu, o que procura. Três parágrafos curtos
- **Em destaque:** 2 ou 3 projetos com link e imagem
- Ative "Open to work" visível só para recrutadores, se estiver empregado
- **Rotina:** comente com substância em 3 posts da sua área por dia; publique 1 aprendizado por semana

Recrutadores buscam por palavras-chave, então as tecnologias precisam estar escritas no perfil, não só nos certificados.`,
   check:['Título com cargo e stack','Seção Sobre escrita','Projetos em destaque']},
  {id:'portfolio',t:'Portfólio que gera entrevistas',min:6,sum:'Que projetos fazer, como documentar e como apresentar.',
   body:`Um bom projeto de portfólio:
- Resolve um **problema real** (de um comércio local, de uma ONG, seu)
- Tem **README** com: problema, solução, stack, prints/GIF, como rodar, decisões técnicas e próximos passos
- Está **publicado** com link de demo
- Tem **testes** e histórico de commits real
- Mostra a stack da vaga-alvo

Evite clones de tutorial sem mudança. Se fizer um, adicione funcionalidades próprias e explique.

Use os **Hackathons** da plataforma para criar projetos com prazo e banca.`,
   check:['2 projetos completos publicados','README com prints e decisões','Stack alinhada às vagas-alvo']},
  {id:'onde',t:'Onde procurar vagas',min:4,sum:'Canais que funcionam além dos grandes portais.',
   body:`- **LinkedIn Vagas** e alertas por palavra-chave
- **Portais de recrutamento** usados por empresas de tecnologia (Gupy, Programathor, Trampos, Glassdoor, Indeed)
- **Página de carreiras** das empresas-alvo (muitas vagas nunca vão para portais)
- **Comunidades** no Discord, Telegram e grupos de tecnologia da sua cidade
- **Programas de estágio e trainee** (abrem em ciclos; anote as datas)
- **Indicação:** a taxa de conversão de indicações costuma ser bem maior do que a de candidaturas frias

Cole a descrição de qualquer vaga real no **Analisador de vagas** para gerar o plano de estudo dela.`,
   check:['Alertas ativos em 2 portais','Lista de 15 empresas-alvo','Participação em 1 comunidade']},
  {id:'tecnica',t:'Entrevista técnica e live coding',min:7,sum:'Como pensar em voz alta e se recuperar quando trava.',
   body:`1. **Entenda:** repita o problema com suas palavras e pergunte sobre entradas, limites e casos estranhos
2. **Exemplos:** resolva um exemplo à mão
3. **Força bruta:** diga a solução simples e sua complexidade
4. **Otimize:** procure o padrão (hash map, dois ponteiros, BFS...)
5. **Codifique** falando o que está fazendo
6. **Teste** com os exemplos e casos-limite

Travou? Diga o que está pensando. Quem entrevista avalia o raciocínio, não só a resposta. Treine na **Arena** com o cronômetro ligado.`,
   check:['Resolvi 10 problemas na Arena','Sei explicar Big O','Treinei falando em voz alta']},
  {id:'comportamental',t:'Entrevista comportamental com STAR',min:5,sum:'Monte seu banco de histórias antes da entrevista.',
   body:`**STAR:** Situação (contexto curto), Tarefa (sua responsabilidade), Ação (o que **você** fez), Resultado (com número, se possível).

Prepare 6 histórias que cubram: conflito, erro, liderança, prazo apertado, aprendizado rápido, conquista. Sem experiência formal? Use projetos da faculdade, freelas, voluntariado e hackathons.

Treine no **Simulador de entrevista**: escreva suas respostas e avalie com o checklist STAR.`,
   check:['6 histórias STAR escritas','Respostas com resultado concreto','2 perguntas para fazer à empresa']},
  {id:'salario',t:'Pretensão salarial e negociação',min:6,sum:'Pesquise faixa, responda sem se sabotar e compare propostas.',
   body:`- Pesquise a faixa do cargo (a página de cada **Área de atuação** traz referências) e de empresas parecidas
- Quando perguntarem, dê uma **faixa** cujo piso já seja aceitável para você
- Negocie depois da proposta, com base em dados e no valor que você entrega
- Compare o **pacote anual**: salário × 13,33 (CLT, com férias e 1/3) + FGTS + benefícios

**CLT x PJ:** como PJ você deixa de ter 13º, férias pagas, FGTS e normalmente benefícios, e paga impostos e contador. Uma regra prática usada no mercado é que o valor PJ precise ser bem maior que o CLT equivalente para compensar; faça a conta com os seus números.`,
   check:['Faixa salarial pesquisada','Sei meu piso','Comparei propostas pelo pacote anual']},
  {id:'primeiro',t:'Primeiro emprego e estágio',min:6,sum:'Estratégia para quem ainda não tem experiência.',
   body:`- Escolha **uma área** e uma stack e mantenha o foco por 6 meses (use o **Orientador**)
- Siga uma **trilha completa** e termine com projetos
- Vagas de **estágio, trainee e júnior** pedem fundamentos sólidos mais do que muitas tecnologias
- Contribua com **open source** (issues "good first issue")
- **Suporte, QA e dados** costumam ser portas de entrada com menos concorrência
- Aplique de forma consistente: 5 a 10 candidaturas por semana, adaptadas`,
   check:['Área escolhida','Trilha em andamento','Rotina semanal de candidaturas']},
  {id:'transicao',t:'Transição de carreira para TI',min:6,sum:'Aproveite sua experiência anterior em vez de começar do zero.',
   body:`Sua área anterior é vantagem: quem veio da saúde entende healthtechs; do direito, legaltechs; do varejo, e-commerce; da contabilidade, fintechs e dados.

- Escolha uma área de TI que **conecta** com seu histórico (dados e produto conectam com quase tudo)
- Mostre projetos que resolvem problemas do seu setor de origem
- No currículo, traduza conquistas antigas para resultados mensuráveis
- Considere vagas internas na sua empresa atual

O teste do **Orientador** leva sua experiência em conta.`,
   check:['Área-alvo conectada com meu histórico','Projeto no meu setor de origem','Currículo traduzido']}
];
