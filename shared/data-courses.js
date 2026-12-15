/* sudo academy — cursos, aulas e quizzes
   Marcação das aulas: parágrafos separados por linha em branco; "- " lista; "## " subtítulo;
   «x» código inline; **x** negrito; ~~~lang ... ~~~ bloco de código; "> " dica. */
window.SA = window.SA || {};

const C = (id,title,tech,level,area,desc,out,lessons,quiz,project) =>
  ({id,title,tech,level,area,desc,out,project,
    lessons:lessons.map(([t,min,body],i)=>({id:id+'-'+(i+1),n:i+1,course:id,t,min,body})),
    quiz:quiz.map(([q,o,a,e],i)=>({id:id+'-q'+(i+1),course:id,q,o,a,e}))});

SA.COURSES = [

C('git','Git & GitHub na prática','git','Iniciante','todas',
 'Versione código como um time profissional: commits bem feitos, branches, pull requests e resolução de conflitos.',
 ['Criar e clonar repositórios','Trabalhar com branches e PRs','Resolver conflitos sem medo','Escrever um histórico legível'],
 [
  ['Por que controle de versão',8,`Git guarda **fotografias** (commits) do seu projeto ao longo do tempo. Com ele você volta no tempo, compara versões e trabalha em paralelo com outras pessoas sem sobrescrever o trabalho de ninguém.

GitHub, GitLab e Bitbucket são **serviços que hospedam repositórios Git** e adicionam colaboração: pull requests, issues, CI.

- Repositório: a pasta do projeto + o histórico («.git»)
- Commit: uma fotografia com autor, data e mensagem
- Branch: uma linha do tempo paralela

> Em entrevistas, saber explicar a diferença entre Git e GitHub já elimina muita gente.`],
  ['Primeiros commits',12,`O ciclo básico tem três áreas: **working directory** (seus arquivos), **staging** (o que vai no próximo commit) e o **histórico**.

~~~bash
git init
git add index.html        # coloca no staging
git commit -m "feat: cria página inicial"
git log --oneline         # vê o histórico
git status                # o que mudou?
~~~

Boas mensagens seguem o padrão **Conventional Commits**: «feat:», «fix:», «docs:», «refactor:», «test:». Escreva no imperativo e diga *o que* e *por quê*.`],
  ['Branches e merge',14,`Uma branch é só um ponteiro para um commit. Criar uma é barato, então crie uma por tarefa.

~~~bash
git switch -c feat/login     # cria e entra na branch
# ... trabalha e comita ...
git switch main
git merge feat/login
~~~

Quando duas branches mudam a mesma linha, o Git pede ajuda: é o **conflito**. Ele marca o arquivo com «<<<<<<<», «=======» e «>>>>>>>». Você escolhe o resultado final, apaga os marcadores, faz «git add» e conclui o merge.`],
  ['Remotos, push e pull requests',14,`Um **remoto** é uma cópia do repositório em outro lugar, normalmente o GitHub.

~~~bash
git clone https://github.com/org/projeto.git
git push -u origin feat/login
git pull --rebase origin main
~~~

O **pull request** é onde o time revisa o código antes de entrar na main. Um bom PR é pequeno, tem descrição clara (o que, por quê, como testar) e prints quando muda a interface.

> Revisar PRs de outras pessoas é uma das formas mais rápidas de aprender num emprego novo.`],
  ['Rebase, stash e desfazer coisas',15,`Comandos que salvam o dia:

- «git stash» guarda alterações temporariamente; «git stash pop» devolve
- «git restore arquivo» descarta mudanças locais
- «git commit --amend» corrige o último commit (antes do push)
- «git revert <hash>» cria um commit que desfaz outro, seguro para a main
- «git rebase main» reaplica seus commits em cima da main, deixando o histórico linear

**Regra de ouro:** nunca reescreva (rebase, amend, push --force) histórico que outras pessoas já baixaram. Se precisar, use «--force-with-lease».`]
 ],
 [
  ['Qual comando coloca alterações na área de staging?',['git commit','git add','git push','git stage-all'],1,'«git add» move mudanças para o staging; «git commit» grava o que está lá.'],
  ['Qual a forma segura de desfazer um commit que já está na main compartilhada?',['git reset --hard','git commit --amend','git revert','apagar a pasta .git'],2,'«git revert» cria um novo commit inverso, sem reescrever o histórico.'],
  ['O que é um pull request?',['Um comando do Git','Uma proposta de mudança para revisão antes do merge','Um backup automático','Uma branch protegida'],1,'PR é um recurso das plataformas (GitHub, GitLab) para revisão e discussão.'],
  ['Qual mensagem segue Conventional Commits?',['arrumei coisas','fix: corrige cálculo de frete','FINAL v2','update'],1,'Tipo + dois-pontos + descrição no imperativo.']
 ],'Publique no GitHub um repositório com README, três branches mescladas por PR e um conflito resolvido.'),

C('linux','Terminal Linux para devs','linux','Iniciante','devops',
 'Domine o terminal: navegação, permissões, processos, redes e scripts. A base de servidores, DevOps e segurança.',
 ['Navegar e manipular arquivos','Entender permissões','Gerenciar processos e serviços','Automatizar com shell script'],
 [
  ['O terminal e o sistema de arquivos',10,`No Linux tudo começa em «/» (raiz). Pastas importantes: «/home» (usuários), «/etc» (configurações), «/var/log» (logs), «/usr/bin» (programas).

~~~bash
pwd            # onde estou?
ls -la         # lista tudo, com ocultos e detalhes
cd /var/log    # entra na pasta
cd ~           # volta para home
~~~

Caminho **absoluto** começa com «/»; **relativo** parte de onde você está.`],
  ['Arquivos, textos e pipes',14,`~~~bash
mkdir -p projetos/api && cd projetos/api
touch app.log
cp app.log backup.log ; mv backup.log old.log ; rm old.log
cat app.log | grep ERROR | wc -l    # conta linhas com ERROR
tail -f /var/log/syslog              # acompanha log ao vivo
~~~

O **pipe** «|» liga a saída de um comando à entrada do próximo. «>» grava em arquivo, «>>» acrescenta. Combinar «grep», «sort», «uniq», «awk» e «cut» resolve 80% das análises de log.`],
  ['Permissões e usuários',12,`Cada arquivo tem dono, grupo e permissões de leitura (r=4), escrita (w=2) e execução (x=1) para **dono, grupo e outros**.

~~~bash
ls -l deploy.sh      # -rwxr-x--- 1 ana devs ...
chmod 750 deploy.sh  # dono rwx, grupo r-x, outros nada
chown ana:devs deploy.sh
sudo apt update      # executa como root
~~~

> «chmod 777» resolve o erro e cria um problema de segurança. Dê só a permissão necessária.`],
  ['Processos, serviços e redes',14,`~~~bash
ps aux | grep node      # processos
top                     # uso de CPU/memória ao vivo
kill -15 4821           # pede para encerrar
systemctl status nginx  # estado de um serviço
journalctl -u nginx -n 50
ss -tulpn               # portas abertas
curl -I https://exemplo.com
~~~

Quando algo "não sobe", a sequência é: o processo está rodando? a porta está aberta? o log diz o quê?`],
  ['Shell script do zero',16,`Scripts automatizam tarefas repetidas.

~~~bash
#!/usr/bin/env bash
set -euo pipefail
DESTINO="/backup/$(date +%F)"
mkdir -p "$DESTINO"
for arq in /var/www/*.conf; do
  cp "$arq" "$DESTINO/"
done
echo "Backup em $DESTINO"
~~~

«set -euo pipefail» faz o script parar no primeiro erro, variável indefinida ou falha no pipe. Torne executável com «chmod +x backup.sh» e agende com «cron».`]
 ],
 [
  ['O que «chmod 640 arquivo» concede?',['Dono rw, grupo r, outros nada','Todos leem e escrevem','Dono rwx, grupo rw','Somente execução'],0,'6 = r+w, 4 = r, 0 = nada.'],
  ['Qual comando acompanha um log ao vivo?',['cat -live','tail -f','less -r','grep -w'],1,'«tail -f» segue o arquivo enquanto ele cresce.'],
  ['Para que serve o pipe «|»?',['Redirecionar para arquivo','Ligar a saída de um comando à entrada de outro','Executar em segundo plano','Comentar linha'],1,'Ex.: «cat log | grep ERROR».'],
  ['Qual comando mostra as portas abertas?',['ss -tulpn','ls -ports','chmod -l','pwd -n'],0,'«ss» (ou o antigo «netstat») lista sockets.']
 ],'Escreva um script que faz backup diário de uma pasta, mantém só os 7 últimos e registra em log.'),

C('html-css','HTML & CSS modernos','html','Iniciante','frontend',
 'Páginas semânticas, acessíveis e responsivas com Flexbox e Grid — do jeito que times de produto escrevem hoje.',
 ['Estruturar páginas semânticas','Dominar Flexbox e Grid','Fazer layouts responsivos','Aplicar acessibilidade'],
 [
  ['HTML semântico',10,`Use a tag pelo **significado**, não pela aparência: «header», «nav», «main», «article», «section», «footer», «button».

~~~html
<main>
  <article>
    <h1>Título do post</h1>
    <p>Conteúdo...</p>
    <button type="button">Curtir</button>
  </article>
</main>
~~~

Leitores de tela, buscadores e sua equipe agradecem. Um «div» clicável no lugar de «button» quebra teclado e acessibilidade.`],
  ['Box model e unidades',10,`Todo elemento é uma caixa: **content → padding → border → margin**. Use sempre:

~~~css
*, *::before, *::after { box-sizing: border-box; }
~~~

Unidades: «px» fixo; «rem» relativo à fonte raiz (bom para tipografia e espaçamento); «%» relativo ao pai; «vw/vh» à janela; «clamp(min, ideal, max)» para tamanhos fluidos.`],
  ['Flexbox',14,`Flexbox organiza itens em **uma direção**.

~~~css
.barra { display: flex; gap: 16px; align-items: center; justify-content: space-between; flex-wrap: wrap; }
.barra .busca { flex: 1; }
~~~

- «justify-content»: eixo principal
- «align-items»: eixo cruzado
- «flex: 1»: ocupa o espaço que sobrar`],
  ['Grid',14,`Grid organiza em **duas dimensões**.

~~~css
.cards {
  display: grid;
  gap: 24px;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
}
~~~

Essa linha cria um layout de cards responsivo sem nenhuma media query. Para layouts de página, nomeie áreas com «grid-template-areas».`],
  ['Responsividade e acessibilidade',16,`Comece pelo celular (**mobile first**) e adicione regras para telas maiores:

~~~css
.layout { display: grid; gap: 16px; }
@media (min-width: 900px) { .layout { grid-template-columns: 260px 1fr; } }
~~~

Checklist de acessibilidade:
- Todo «img» tem «alt»
- Contraste de texto de pelo menos 4,5:1
- Foco visível («:focus-visible»)
- Formulários com «label» ligado ao campo
- Navegação completa pelo teclado`]
 ],
 [
  ['Qual tag é mais adequada para a navegação principal?',['<div class="nav">','<nav>','<menu-bar>','<section>'],1,'«nav» comunica o papel do bloco.'],
  ['O que «box-sizing: border-box» faz?',['Remove bordas','Inclui padding e borda na largura declarada','Centraliza o elemento','Ativa o grid'],1,'Assim «width: 200px» é realmente 200px.'],
  ['Flexbox é ideal para...',['layouts em uma dimensão','tabelas de dados','animações','fontes'],0,'Para duas dimensões, Grid.'],
  ['Contraste mínimo recomendado (WCAG AA) para texto normal?',['2:1','3:1','4,5:1','10:1'],2,'4,5:1 para texto normal, 3:1 para texto grande.']
 ],'Recrie uma landing page a partir de um layout do Figma, responsiva e com nota 100 em acessibilidade no Lighthouse.'),

C('js','JavaScript essencial','js','Iniciante','frontend',
 'Fundamentos sólidos de JavaScript moderno: tipos, funções, arrays, objetos, DOM e programação assíncrona.',
 ['Escrever JS moderno (ES2015+)','Manipular arrays e objetos','Trabalhar com o DOM','Usar Promises e async/await'],
 [
  ['Variáveis, tipos e comparação',12,`Use «const» por padrão e «let» quando precisar reatribuir. Esqueça «var».

Tipos primitivos: «string», «number», «boolean», «null», «undefined», «bigint», «symbol». Todo o resto é objeto.

~~~js
const nome = "Ana";
let tentativas = 0;
console.log(typeof nome);   // "string"
console.log(0 == "0");      // true  (coerção!)
console.log(0 === "0");     // false
~~~

> Use sempre «===». Coerção implícita é fonte clássica de bugs e de pegadinhas de entrevista.`],
  ['Funções e closures',14,`~~~js
function soma(a, b) { return a + b; }
const dobro = n => n * 2;

function contador() {
  let total = 0;
  return () => ++total;   // closure: lembra de "total"
}
const c = contador();
c(); c();  // 2
~~~

**Closure** é uma função que lembra das variáveis do escopo onde foi criada. É a base de hooks no React, de módulos e de muitos padrões.`],
  ['Arrays e objetos como um profissional',16,`~~~js
const vagas = [
  { cargo: "Front Jr", salario: 4000, remoto: true },
  { cargo: "Back Pl",  salario: 9000, remoto: false },
];
const remotas = vagas.filter(v => v.remoto);
const cargos  = vagas.map(v => v.cargo);
const total   = vagas.reduce((s, v) => s + v.salario, 0);
const { cargo, ...resto } = vagas[0];       // desestruturação
const copia = { ...vagas[0], salario: 4500 }; // spread
~~~

«map», «filter», «reduce», «find», «some» e «every» substituem a maioria dos «for».`],
  ['DOM e eventos',14,`O DOM é a árvore de objetos que representa a página.

~~~js
const btn = document.querySelector("#salvar");
const lista = document.querySelector("#lista");
btn.addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = "Item novo";   // textContent evita injeção de HTML
  lista.append(li);
});
~~~

**Delegação de eventos:** ouça no elemento pai e use «event.target.closest()» para descobrir quem foi clicado. Menos listeners, funciona para itens criados depois.`],
  ['Assíncrono: Promises e async/await',18,`JavaScript roda numa única thread com um **event loop**. Operações lentas (rede, timers) devolvem Promises.

~~~js
async function carregarVagas() {
  try {
    const resp = await fetch("/api/vagas");
    if (!resp.ok) throw new Error("HTTP " + resp.status);
    return await resp.json();
  } catch (erro) {
    console.error("Falhou:", erro);
    return [];
  }
}
const [user, vagas] = await Promise.all([getUser(), carregarVagas()]);
~~~

«Promise.all» roda em paralelo; dois «await» seguidos rodam em sequência.`]
 ],
 [
  ['Qual o resultado de «0 === "0"»?',['true','false','undefined','erro'],1,'Igualdade estrita compara tipo e valor.'],
  ['Qual método transforma cada item de um array e devolve um array do mesmo tamanho?',['filter','reduce','map','forEach'],2,'«map» devolve um novo array transformado.'],
  ['O que é uma closure?',['Um loop fechado','Uma função que lembra o escopo onde foi criada','Um erro de sintaxe','Um tipo de objeto'],1,'Base de muitos padrões em JS.'],
  ['Para executar duas Promises em paralelo e esperar ambas:',['await a; await b','Promise.all([a, b])','setTimeout','Promise.race'],1,'«Promise.all» espera todas.']
 ],'Construa um app de lista de tarefas com filtros, persistência em localStorage e consumo de uma API pública.'),

C('ts','TypeScript do básico aos generics','ts','Intermediário','frontend',
 'Tipagem que previne bugs: inferência, interfaces, unions, narrowing, generics e utility types.',
 ['Tipar funções e objetos','Usar unions e narrowing','Escrever generics','Configurar strict mode'],
 [
  ['Por que TypeScript',8,`TypeScript é JavaScript + tipos que somem na compilação. O ganho: o editor avisa do erro **antes** de rodar.

~~~ts
function preco(valor: number, desconto = 0): number {
  return valor * (1 - desconto);
}
preco("10");  // erro: string não é number
~~~

Deixe a **inferência** trabalhar: tipe parâmetros e retornos públicos, não cada variável.`],
  ['Interfaces e types',12,`~~~ts
interface Vaga {
  id: string;
  cargo: string;
  salario?: number;          // opcional
  readonly empresa: string;
}
type Nivel = "junior" | "pleno" | "senior";   // union de literais
type VagaComNivel = Vaga & { nivel: Nivel };   // interseção
~~~

Use «interface» para formatos de objetos que podem ser estendidos; «type» para unions, interseções e tipos utilitários.`],
  ['Unions e narrowing',14,`~~~ts
type Resultado =
  | { ok: true; dados: string[] }
  | { ok: false; erro: string };

function mostrar(r: Resultado) {
  if (r.ok) {
    r.dados.forEach(d => console.log(d)); // aqui TS sabe que existe "dados"
  } else {
    console.error(r.erro);
  }
}
~~~

Esse padrão (**discriminated union**) modela estados de forma que estados impossíveis não compilam.`],
  ['Generics',14,`Generics são parâmetros de tipo.

~~~ts
function primeiro<T>(lista: T[]): T | undefined {
  return lista[0];
}
const n = primeiro([1, 2, 3]);       // number | undefined

interface Pagina<T> { itens: T[]; total: number; }
async function listar<T>(url: string): Promise<Pagina<T>> {
  const r = await fetch(url);
  return r.json();
}
~~~`],
  ['Utility types e strict mode',12,`Tipos prontos que derivam outros: «Partial<T>», «Required<T>», «Pick<T, K>», «Omit<T, K>», «Record<K, V>», «ReturnType<F>».

~~~ts
type VagaEditavel = Partial<Omit<Vaga, "id">>;
~~~

No «tsconfig.json», ligue «"strict": true». Sem ele, «null» e «any» implícito passam despercebidos e você perde metade do valor do TypeScript.`]
 ],
 [
  ['O que acontece com os tipos do TypeScript em tempo de execução?',['Viram validações','São removidos na compilação','Ficam no bundle','Viram comentários JSDoc'],1,'Para validar em runtime use bibliotecas como Zod.'],
  ['«type Nivel = "jr" | "pl"» é um exemplo de:',['interface','union de literais','generic','enum numérico'],1,'Só aceita os valores listados.'],
  ['Qual utility type torna todas as propriedades opcionais?',['Required','Pick','Partial','Readonly'],2,'«Partial<T>».'],
  ['Para que serve «<T>» em «function f<T>(x: T)»?',['Declara um tipo genérico','Cria uma tag HTML','Define template string','Marca opcional'],0,'Generics parametrizam tipos.']
 ],'Migre um projeto JavaScript para TypeScript com strict mode e zero «any».'),

C('react','React moderno','react','Intermediário','frontend',
 'Componentes, estado, efeitos, formulários, roteamento e testes — o necessário para trabalhar em um produto React.',
 ['Pensar em componentes','Gerenciar estado e efeitos','Consumir APIs','Testar componentes'],
 [
  ['Componentes e JSX',12,`Um componente é uma função que recebe **props** e devolve interface.

~~~jsx
function CardVaga({ cargo, empresa, remoto }) {
  return (
    <article className="card">
      <h3>{cargo}</h3>
      <p>{empresa}{remoto && " · Remoto"}</p>
    </article>
  );
}
~~~

Componentes pequenos, com uma responsabilidade, são fáceis de testar e reutilizar.`],
  ['Estado com useState',14,`Estado é o dado que, quando muda, faz o componente renderizar de novo.

~~~jsx
function Filtro() {
  const [busca, setBusca] = useState("");
  return <input value={busca} onChange={e => setBusca(e.target.value)} />;
}
~~~

Regras: nunca altere o estado diretamente (use o setter com um **novo** objeto/array); levante o estado para o ancestral comum quando dois componentes precisam dele.`],
  ['Efeitos e dados de API',16,`~~~jsx
function ListaVagas() {
  const [vagas, setVagas] = useState([]);
  const [erro, setErro] = useState(null);
  useEffect(() => {
    let ativo = true;
    fetch("/api/vagas")
      .then(r => r.json())
      .then(d => { if (ativo) setVagas(d); })
      .catch(setErro);
    return () => { ativo = false; };   // limpeza
  }, []);
  if (erro) return <p>Erro ao carregar</p>;
  return vagas.map(v => <CardVaga key={v.id} {...v} />);
}
~~~

Em produção, bibliotecas como **TanStack Query** cuidam de cache, loading e revalidação.`],
  ['Listas, keys e formulários',12,`Toda lista precisa de «key» estável (o id, nunca o índice quando a lista muda de ordem).

Formulários **controlados** guardam o valor no estado. Para formulários grandes, **React Hook Form** + **Zod** é a combinação mais comum no mercado.

> Pergunta frequente de entrevista: "por que não usar o índice como key?" — porque o React reaproveita o componente errado ao reordenar.`],
  ['Testes com Testing Library',14,`Teste o comportamento como a pessoa usuária vê.

~~~jsx
test("filtra vagas pela busca", async () => {
  render(<Vagas />);
  await userEvent.type(screen.getByRole("textbox"), "react");
  expect(screen.getByText("Front Jr")).toBeInTheDocument();
});
~~~

Prefira «getByRole» e «getByLabelText»: se o teste acha o elemento, leitores de tela também acham.`]
 ],
 [
  ['O que dispara uma nova renderização?',['Mudança de estado ou props','Qualquer variável local','console.log','CSS'],0,'Variáveis locais não causam render.'],
  ['Por que evitar o índice como key em listas reordenáveis?',['É lento','O React pode reaproveitar o componente errado','Gera erro de sintaxe','Não funciona com map'],1,'Keys identificam itens entre renders.'],
  ['O array vazio em «useEffect(fn, [])» significa:',['roda em todo render','roda só na montagem','nunca roda','roda ao desmontar'],1,'Sem dependências, roda uma vez após montar.'],
  ['Qual consulta da Testing Library é preferível?',['getByTestId','getByRole','querySelector','getByClassName'],1,'Reflete acessibilidade.']
 ],'Crie um buscador de vagas em React consumindo uma API, com filtros, paginação, testes e deploy.'),

C('node','Node.js e APIs REST','node','Intermediário','backend',
 'Construa APIs REST de verdade: rotas, validação, banco de dados, autenticação JWT e testes.',
 ['Entender o event loop','Criar APIs REST com Express','Validar e autenticar','Testar endpoints'],
 [
  ['HTTP e REST em 10 minutos',10,`REST organiza a API em **recursos** e usa os verbos HTTP:

- «GET /vagas» lista · «GET /vagas/42» detalha
- «POST /vagas» cria · «PUT/PATCH /vagas/42» altera · «DELETE /vagas/42» remove

Status codes importam: «200» ok, «201» criado, «204» sem conteúdo, «400» requisição inválida, «401» não autenticado, «403» sem permissão, «404» não encontrado, «409» conflito, «422» validação, «500» erro do servidor.`],
  ['Primeira API com Express',14,`~~~js
import express from "express";
const app = express();
app.use(express.json());
const vagas = [];

app.get("/vagas", (req, res) => res.json(vagas));
app.post("/vagas", (req, res) => {
  const vaga = { id: crypto.randomUUID(), ...req.body };
  vagas.push(vaga);
  res.status(201).json(vaga);
});
app.listen(3000, () => console.log("API na porta 3000"));
~~~`],
  ['Validação e tratamento de erros',14,`Nunca confie no que chega do cliente.

~~~js
import { z } from "zod";
const VagaSchema = z.object({
  cargo: z.string().min(3),
  salario: z.number().positive().optional(),
});
app.post("/vagas", (req, res) => {
  const r = VagaSchema.safeParse(req.body);
  if (!r.success) return res.status(422).json(r.error.flatten());
  // ...
});
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ erro: "Erro interno" });
});
~~~`],
  ['Banco de dados e camadas',16,`Separe responsabilidades: **rota → controller → serviço → repositório**. A rota não deve saber SQL.

~~~js
// repositorio.js
export const listar = () => db.query("SELECT * FROM vagas ORDER BY criada_em DESC");
// servico.js
export async function listarVagas() { return (await listar()).rows; }
~~~

ORMs como **Prisma** e **Drizzle** geram tipos e migrações. Use **consultas parametrizadas** sempre — concatenar strings em SQL abre SQL injection.`],
  ['Autenticação JWT e testes',16,`Fluxo comum: login devolve um **JWT** assinado; o cliente envia «Authorization: Bearer <token>»; um middleware valida.

~~~js
function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  try { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }
  catch { res.status(401).json({ erro: "Token inválido" }); }
}
~~~

Teste a API com **Supertest** + Jest/Vitest, cobrindo caminho feliz, validação e autorização. Senhas: sempre com hash (**bcrypt** ou **argon2**).`]
 ],
 [
  ['Qual status para um recurso criado com sucesso?',['200','201','204','302'],1,'201 Created.'],
  ['Diferença entre 401 e 403:',['Nenhuma','401 não autenticado; 403 autenticado sem permissão','401 erro de servidor','403 recurso não existe'],1,'Quem é você? vs. você pode?'],
  ['Como evitar SQL injection?',['Escapar com replace','Consultas parametrizadas','Usar POST','Validar só no frontend'],1,'Parâmetros separam código de dados.'],
  ['Como guardar senhas?',['Texto puro','Base64','Hash com bcrypt/argon2','Criptografia reversível com chave no código'],2,'Hash lento e com salt.']
 ],'API de vagas com Express, PostgreSQL, JWT, validação com Zod, testes e documentação OpenAPI.'),

C('sql','SQL do zero às window functions','sql','Iniciante','dados',
 'A habilidade mais pedida em TI depois de Git. Consultas, JOINs, agregações, CTEs, window functions e performance.',
 ['Consultar e filtrar dados','Combinar tabelas com JOIN','Agregar e analisar','Otimizar com índices'],
 [
  ['SELECT, WHERE e ORDER BY',10,`~~~sql
SELECT cargo, salario
FROM vagas
WHERE modelo = 'remoto' AND salario >= 5000
ORDER BY salario DESC
LIMIT 10;
~~~

Ordem lógica de execução: **FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT**. Entender isso explica por que você não pode usar um alias do SELECT no WHERE.`],
  ['JOINs sem medo',14,`~~~sql
SELECT v.cargo, e.nome AS empresa
FROM vagas v
JOIN empresas e ON e.id = v.empresa_id;      -- só o que casa

SELECT e.nome, v.cargo
FROM empresas e
LEFT JOIN vagas v ON v.empresa_id = e.id;    -- todas as empresas, mesmo sem vaga
~~~

«INNER JOIN» devolve a interseção; «LEFT JOIN» mantém tudo da esquerda e preenche com NULL o que não casar.`],
  ['GROUP BY e agregações',12,`~~~sql
SELECT area, COUNT(*) AS qtd, ROUND(AVG(salario)) AS media
FROM vagas
GROUP BY area
HAVING COUNT(*) >= 5
ORDER BY qtd DESC;
~~~

«WHERE» filtra linhas **antes** de agrupar; «HAVING» filtra grupos **depois**.`],
  ['CTEs e window functions',16,`CTEs deixam consultas legíveis; window functions calculam sem colapsar linhas.

~~~sql
WITH ranking AS (
  SELECT area, cargo, salario,
         RANK() OVER (PARTITION BY area ORDER BY salario DESC) AS pos
  FROM vagas
)
SELECT * FROM ranking WHERE pos <= 3;
~~~

Outras úteis: «ROW_NUMBER», «LAG/LEAD» (comparar com linha anterior), «SUM() OVER (ORDER BY data)» (acumulado).`],
  ['Índices e performance',12,`Um **índice** é como o índice de um livro: acelera buscas e custa espaço e escrita.

~~~sql
CREATE INDEX idx_vagas_area ON vagas (area);
EXPLAIN ANALYZE SELECT * FROM vagas WHERE area = 'dados';
~~~

Sinais de alerta no plano: «Seq Scan» em tabela grande, funções na coluna filtrada («WHERE LOWER(email) = ...» sem índice funcional), «SELECT *» trazendo colunas que ninguém usa.`]
 ],
 [
  ['Onde filtrar grupos depois da agregação?',['WHERE','HAVING','ORDER BY','LIMIT'],1,'HAVING atua sobre grupos.'],
  ['LEFT JOIN retorna:',['só linhas que casam','todas da tabela da esquerda','todas da direita','produto cartesiano'],1,'Com NULL onde não casa.'],
  ['Qual função numera linhas dentro de cada partição?',['COUNT','ROW_NUMBER() OVER','GROUP_CONCAT','DISTINCT'],1,'Window function.'],
  ['O que EXPLAIN mostra?',['O plano de execução da consulta','A documentação','Os índices de todas as tabelas','O histórico'],0,'Base da otimização.']
 ],'Analise uma base pública (ex.: dados abertos do governo) e responda 10 perguntas de negócio com SQL.'),

C('python','Python para quem quer trabalhar com tecnologia','python','Iniciante','dados',
 'Do primeiro script à automação real: estruturas de dados, funções, POO, arquivos, APIs e testes.',
 ['Escrever Python idiomático','Usar listas, dicts e comprehensions','Ler arquivos e consumir APIs','Testar com pytest'],
 [
  ['Sintaxe e tipos',10,`~~~python
nome = "Ana"
idade = 24
altura = 1.68
ativa = True
print(f"{nome} tem {idade} anos")   # f-string
~~~

Indentação faz parte da sintaxe: blocos são definidos por 4 espaços, não por chaves.`],
  ['Estruturas de dados',14,`~~~python
skills = ["python", "sql", "git"]          # lista
vaga = {"cargo": "Analista", "nivel": "jr"} # dicionário
unicas = set(["sql", "sql", "python"])      # {'sql', 'python'}

altas = [s.upper() for s in skills if len(s) > 2]   # comprehension
contagem = {s: len(s) for s in skills}
~~~

Dicionários são a estrutura mais usada em Python real: JSON vira dict, linhas de banco viram dicts.`],
  ['Funções, módulos e erros',12,`~~~python
def salario_liquido(bruto: float, desconto: float = 0.11) -> float:
    if bruto < 0:
        raise ValueError("salário negativo")
    return round(bruto * (1 - desconto), 2)

try:
    salario_liquido(-1)
except ValueError as e:
    print("Erro:", e)
~~~

Type hints não são obrigatórios, mas ajudam o editor e os colegas.`],
  ['Arquivos e APIs',14,`~~~python
import csv, json
import requests

with open("vagas.csv", encoding="utf-8") as f:
    vagas = list(csv.DictReader(f))

r = requests.get("https://api.github.com/repos/python/cpython", timeout=10)
r.raise_for_status()
print(r.json()["stargazers_count"])
~~~

«with» fecha o arquivo sozinho. Sempre defina «timeout» em chamadas de rede.`],
  ['Ambientes virtuais e testes',12,`~~~bash
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\\Scripts\\activate
pip install requests pytest
pip freeze > requirements.txt
~~~

~~~python
# test_salario.py
from salario import salario_liquido
def test_desconto_padrao():
    assert salario_liquido(1000) == 890.0
~~~

Rode com «pytest». Um projeto com testes e README no GitHub vale mais que dez certificados.`]
 ],
 [
  ['Qual estrutura não permite itens repetidos?',['list','tuple','set','dict values'],2,'Sets guardam valores únicos.'],
  ['O que o bloco «with open(...)» garante?',['Arquivo em cache','Fechamento automático do arquivo','Leitura mais rápida','Criptografia'],1,'Gerenciador de contexto.'],
  ['Para isolar dependências de um projeto:',['pip global','ambiente virtual (venv)','copiar a pasta site-packages','Docker obrigatoriamente'],1,'Cada projeto com seu venv.'],
  ['«[x*2 for x in lista if x > 0]» é:',['generator','list comprehension','lambda','decorator'],1,'Cria uma lista filtrada e transformada.']
 ],'Automação que lê uma planilha, consulta uma API e gera um relatório em CSV, com testes.'),

C('pandas','Análise de dados com Pandas','pandas','Intermediário','dados',
 'Limpe, transforme, agregue e visualize dados com Pandas — o fluxo real de um analista.',
 ['Carregar e inspecionar dados','Limpar e tipar colunas','Agregar com groupby','Comunicar resultados'],
 [
  ['DataFrames',10,`~~~python
import pandas as pd
df = pd.read_csv("vagas.csv")
df.head()
df.info()          # tipos e nulos
df.describe()      # estatísticas
df["area"].value_counts()
~~~

Um DataFrame é uma tabela com colunas tipadas. Comece **sempre** olhando tipos e nulos.`],
  ['Limpeza de dados',14,`~~~python
df["salario"] = pd.to_numeric(df["salario"], errors="coerce")
df["publicada"] = pd.to_datetime(df["publicada"], dayfirst=True)
df = df.drop_duplicates(subset="id")
df["cidade"] = df["cidade"].str.strip().str.title()
df = df.dropna(subset=["cargo"])
~~~

Analistas gastam boa parte do tempo limpando dados. Documente cada decisão (por que removeu, por que preencheu).`],
  ['Filtros e novas colunas',12,`~~~python
remotas = df[(df["modelo"] == "remoto") & (df["salario"] > 6000)]
df["faixa"] = pd.cut(df["salario"], bins=[0, 4000, 8000, 99999],
                     labels=["até 4k", "4k-8k", "8k+"])
df["tem_python"] = df["requisitos"].str.contains("python", case=False)
~~~`],
  ['groupby e merge',14,`~~~python
resumo = (df.groupby("area")
            .agg(vagas=("id", "count"), media=("salario", "mean"))
            .sort_values("vagas", ascending=False))
completo = df.merge(empresas, left_on="empresa_id", right_on="id", how="left")
~~~

«groupby» é o «GROUP BY» do SQL; «merge» é o «JOIN».`],
  ['Visualização e storytelling',12,`~~~python
import matplotlib.pyplot as plt
resumo["vagas"].plot.barh()
plt.title("Áreas com mais vagas abertas")
plt.tight_layout(); plt.savefig("vagas.png")
~~~

Um bom gráfico tem **título que diz a conclusão**, poucos elementos e destaque no que importa. Quem decide quer saber "e daí?", não ver todas as colunas.`]
 ],
 [
  ['Qual método mostra tipos e nulos das colunas?',['df.head()','df.info()','df.plot()','df.sum()'],1,'«info()» resume a estrutura.'],
  ['«groupby» do Pandas equivale a qual cláusula SQL?',['WHERE','JOIN','GROUP BY','ORDER BY'],2,'Agrupar e agregar.'],
  ['Para combinar dois DataFrames por chave:',['concat','merge','append','pivot'],1,'«merge» é o JOIN.'],
  ['O título ideal de um gráfico:',['Nome da coluna','A conclusão que ele mostra','Data de hoje','Nenhum'],1,'Comunicação direta.']
 ],'Notebook analisando vagas de TI: limpeza, 5 perguntas respondidas e um resumo executivo.'),

C('bi','BI e dashboards que contam histórias','powerbi','Iniciante','dados',
 'Power BI e Excel para análise de negócio: modelagem, DAX, visualização e apresentação para gestores.',
 ['Modelar dados em estrela','Criar medidas DAX','Montar dashboards claros','Apresentar insights'],
 [
  ['Do Excel ao BI',10,`Excel ainda é a ferramenta mais usada nas empresas. Domine: «PROCX», «SOMASES», «CONT.SES», tabelas dinâmicas e formatação condicional.

Quando os dados crescem ou se repetem todo mês, migre para BI: **Power Query** automatiza a limpeza e o **Power BI** publica o painel atualizado sozinho.`],
  ['Modelagem estrela',12,`Separe **fatos** (eventos: vendas, chamados, candidaturas) de **dimensões** (quem, o quê, quando, onde: cliente, produto, calendário).

- Tabela fato no centro, dimensões ao redor
- Relacionamentos 1:N das dimensões para o fato
- Sempre uma **dimensão calendário**

Esse desenho deixa o painel rápido e as medidas simples.`],
  ['DAX essencial',14,`~~~dax
Total Vendas = SUM(Vendas[Valor])
Ticket Médio = DIVIDE([Total Vendas], COUNTROWS(Vendas))
Vendas Mês Anterior = CALCULATE([Total Vendas], DATEADD(Calendario[Data], -1, MONTH))
Crescimento % = DIVIDE([Total Vendas] - [Vendas Mês Anterior], [Vendas Mês Anterior])
~~~

«CALCULATE» muda o contexto de filtro e é a função mais importante do DAX.`],
  ['Design de dashboards',12,`- Comece pela pergunta do gestor, não pelos dados
- No topo: 3 a 5 números-chave com variação
- Barras para comparar, linhas para tempo; evite pizza com mais de 3 fatias
- Uma cor de destaque para o que exige ação
- Filtros à esquerda ou no topo, sempre visíveis`],
  ['Apresentando resultados',10,`Estrutura que funciona em reunião: **contexto → descoberta → impacto → recomendação**.

> "O tempo médio de resposta subiu 18% em março, concentrado no turno da noite. Isso afeta 2 mil chamados/mês. Recomendo realocar 2 pessoas do turno da manhã."

Isso vale mais do que mostrar 12 gráficos.`]
 ],
 [
  ['Em um modelo estrela, a tabela fato guarda:',['descrições de produtos','eventos/transações mensuráveis','configurações','usuários do sistema'],1,'Dimensões descrevem; fatos medem.'],
  ['Função DAX que altera o contexto de filtro:',['SUM','CALCULATE','DIVIDE','RELATED'],1,'A mais importante do DAX.'],
  ['Para mostrar evolução ao longo do tempo, prefira:',['pizza','linha','mapa','tabela'],1,'Linhas mostram tendência.'],
  ['Por que usar DIVIDE em vez de "/"?',['É mais rápido','Trata divisão por zero','Arredonda','É obrigatório'],1,'Retorna vazio ou alternativo em vez de erro.']
 ],'Dashboard de vendas ou de chamados com modelo estrela, 8 medidas DAX e uma apresentação de 5 minutos.'),

C('docker','Docker na prática','docker','Intermediário','devops',
 'Contêineres de verdade: imagens, Dockerfile, volumes, redes e Compose para subir uma aplicação completa.',
 ['Entender imagens e contêineres','Escrever Dockerfiles enxutos','Persistir dados com volumes','Orquestrar com Compose'],
 [
  ['Imagem vs contêiner',8,`**Imagem** é o molde (somente leitura, em camadas). **Contêiner** é a instância rodando.

~~~bash
docker run -d -p 8080:80 --name web nginx
docker ps
docker logs -f web
docker exec -it web sh
docker stop web && docker rm web
~~~

Contêiner não é máquina virtual: compartilha o kernel do host, por isso sobe em segundos.`],
  ['Dockerfile',14,`~~~dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
USER node
EXPOSE 3000
CMD ["node", "server.js"]
~~~

Copie o «package.json» **antes** do código: assim a camada de dependências fica em cache e o build fica rápido.`],
  ['Multi-stage e boas práticas',12,`~~~dockerfile
FROM node:22 AS build
WORKDIR /app
COPY . .
RUN npm ci && npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
~~~

- Use imagens pequenas (alpine, distroless)
- Nunca coloque segredos na imagem
- Rode como usuário não-root
- Tenha um «.dockerignore» (node_modules, .git, .env)`],
  ['Volumes e redes',10,`Dados dentro do contêiner somem quando ele é removido. Use **volumes**:

~~~bash
docker volume create pgdata
docker run -d -v pgdata:/var/lib/postgresql/data -e POSTGRES_PASSWORD=dev postgres:16
~~~

Contêineres na mesma **rede** se encontram pelo nome: a API acessa o banco em «postgres:5432».`],
  ['Docker Compose',14,`~~~yaml
services:
  api:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgres://app:app@db:5432/app
    depends_on: [db]
  db:
    image: postgres:16
    environment: { POSTGRES_USER: app, POSTGRES_PASSWORD: app }
    volumes: [dbdata:/var/lib/postgresql/data]
volumes:
  dbdata:
~~~

«docker compose up -d» sobe tudo; «docker compose down» derruba. É o jeito padrão de rodar o ambiente local de um time.`]
 ],
 [
  ['Qual a relação entre imagem e contêiner?',['São iguais','Contêiner é uma instância em execução de uma imagem','Imagem roda dentro do contêiner','Imagem é um volume'],1,'Molde vs. instância.'],
  ['Por que copiar package.json antes do resto do código?',['Segurança','Aproveitar cache de camadas','É obrigatório','Reduz portas'],1,'Dependências mudam menos que o código.'],
  ['Como persistir dados de um banco em contêiner?',['Variável de ambiente','Volume','EXPOSE','CMD'],1,'Volumes sobrevivem ao contêiner.'],
  ['Na rede do Compose, a API acessa o banco por:',['localhost','o nome do serviço','IP fixo obrigatório','não acessa'],1,'DNS interno pelo nome do serviço.']
 ],'Conteinerize uma API + banco + frontend com Compose, imagem final menor que 150 MB.'),

C('k8s','Kubernetes para quem vai operar produção','k8s','Avançado','devops',
 'Pods, Deployments, Services, Ingress, configuração, probes, escala e observabilidade.',
 ['Fazer deploy com manifests','Expor serviços','Configurar health checks','Escalar e monitorar'],
 [
  ['Arquitetura do cluster',10,`O **control plane** decide (API server, scheduler, etcd); os **nodes** executam (kubelet, container runtime).

Você declara o **estado desejado** em YAML; o Kubernetes trabalha sem parar para que o estado real fique igual. Isso é **reconciliação**.`],
  ['Pods e Deployments',14,`~~~yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: api }
spec:
  replicas: 3
  selector: { matchLabels: { app: api } }
  template:
    metadata: { labels: { app: api } }
    spec:
      containers:
        - name: api
          image: registry/api:1.4.2
          ports: [{ containerPort: 3000 }]
          resources:
            requests: { cpu: 100m, memory: 128Mi }
            limits:   { memory: 256Mi }
~~~

«kubectl apply -f api.yaml» · «kubectl rollout status deploy/api» · «kubectl rollout undo deploy/api».`],
  ['Services e Ingress',12,`Pods morrem e mudam de IP. O **Service** dá um endereço estável e balanceia entre eles. O **Ingress** expõe HTTP para fora do cluster com regras por domínio e caminho.

Tipos de Service: «ClusterIP» (interno), «NodePort», «LoadBalancer» (nuvem).`],
  ['Config, Secrets e probes',14,`Configuração fora da imagem: **ConfigMap** (valores comuns) e **Secret** (sensíveis).

~~~yaml
readinessProbe:
  httpGet: { path: /health/ready, port: 3000 }
livenessProbe:
  httpGet: { path: /health/live, port: 3000 }
  initialDelaySeconds: 10
~~~

**Readiness**: pode receber tráfego? **Liveness**: está travado e precisa reiniciar?`],
  ['Escala, Helm e observabilidade',14,`- **HPA** escala réplicas por CPU, memória ou métricas customizadas
- **Helm** empacota manifests em charts versionados e parametrizáveis
- **Prometheus + Grafana** para métricas; logs centralizados (Loki, ELK); traces com OpenTelemetry

Comandos de diagnóstico: «kubectl get pods», «describe», «logs --previous», «get events --sort-by=.lastTimestamp».`]
 ],
 [
  ['Qual objeto mantém N réplicas de um pod e faz rollout?',['Service','Deployment','ConfigMap','Ingress'],1,'Deployment gerencia ReplicaSets.'],
  ['Readiness probe falhando significa:',['pod reinicia','pod sai do balanceamento','cluster para','imagem é apagada'],1,'Não recebe tráfego até ficar pronto.'],
  ['Para guardar senhas do banco no cluster:',['ConfigMap','Secret','Label','Annotation'],1,'E de preferência com criptografia/gestor externo.'],
  ['O que o Helm faz?',['Monitora pods','Empacota e versiona manifests','Substitui o Docker','Cria nodes'],1,'Gerenciador de pacotes do K8s.']
 ],'Suba uma aplicação em um cluster local (kind/minikube) com Deployment, Service, Ingress, HPA e dashboard no Grafana.'),

C('aws','Fundamentos de Cloud com AWS','aws','Iniciante','cloud',
 'Os serviços que mais aparecem em vagas: IAM, EC2, VPC, S3, RDS, Lambda — e a preparação para a Cloud Practitioner.',
 ['Entender o modelo de nuvem','Usar os serviços centrais','Aplicar segurança com IAM','Controlar custos'],
 [
  ['Modelos de nuvem',8,`- **IaaS**: você gerencia o servidor (EC2)
- **PaaS**: você entrega o código (Elastic Beanstalk, App Runner)
- **SaaS**: você usa o software pronto
- **Serverless**: você entrega funções e paga por execução (Lambda)

**Modelo de responsabilidade compartilhada**: a AWS protege a nuvem; você protege o que coloca nela (dados, acessos, configurações).`],
  ['IAM e segurança',12,`IAM controla **quem pode fazer o quê** em quais recursos.

- Nunca use a conta root no dia a dia; ative MFA
- Dê **privilégio mínimo**: só as ações necessárias
- Prefira **roles** a chaves de acesso fixas
- Políticas são JSON com «Effect», «Action», «Resource»`],
  ['Computação e rede',14,`**EC2** são máquinas virtuais. **VPC** é sua rede privada: sub-redes públicas (com internet gateway) e privadas (bancos, serviços internos).

**Security Groups** funcionam como firewall por instância. **Load Balancer** distribui tráfego; **Auto Scaling** adiciona e remove máquinas conforme a demanda.`],
  ['Armazenamento e bancos',12,`- **S3**: objetos (arquivos) com durabilidade altíssima; ótimo para backups, imagens, data lake
- **EBS**: disco de uma EC2
- **RDS**: PostgreSQL/MySQL gerenciados, com backup e réplicas
- **DynamoDB**: NoSQL chave-valor serverless, latência baixa em qualquer escala`],
  ['Serverless e custos',12,`**Lambda** executa código em resposta a eventos (HTTP via API Gateway, arquivo no S3, mensagem na fila). Paga por milissegundo.

Custos: ative **AWS Budgets** com alerta no primeiro dia. Desligue recursos de estudo. Use a calculadora de preços antes de subir algo grande.

> A certificação **AWS Cloud Practitioner** é um bom primeiro passo; a **Solutions Architect Associate** é a mais valorizada em vagas.`]
 ],
 [
  ['No modelo de responsabilidade compartilhada, quem configura permissões dos seus buckets S3?',['AWS','Você','Ninguém','O provedor de internet'],1,'Configuração é responsabilidade do cliente.'],
  ['Princípio de IAM recomendado:',['acesso total para agilizar','privilégio mínimo','compartilhar a conta root','uma chave para todos'],1,'Só o necessário.'],
  ['Serviço de armazenamento de objetos:',['EC2','S3','RDS','VPC'],1,'Simple Storage Service.'],
  ['Lambda é um exemplo de:',['IaaS','serverless','SaaS','on-premises'],1,'Funções sob demanda.']
 ],'Hospede um site estático no S3 + CloudFront e uma API em Lambda, com orçamento e alertas configurados.'),

C('terraform','Infraestrutura como código com Terraform','terraform','Intermediário','devops',
 'Descreva e versione infraestrutura: providers, resources, variáveis, state remoto, módulos e pipelines.',
 ['Escrever configurações HCL','Gerenciar state','Criar módulos reutilizáveis','Rodar Terraform no CI'],
 [
  ['Por que IaC',8,`Clicar no console não deixa rastro, não se revisa e não se repete. Com IaC a infraestrutura vira **código revisado em PR**, reproduzível em qualquer ambiente.

Fluxo: «terraform init» → «plan» (o que vai mudar) → «apply».`],
  ['Providers e resources',12,`~~~hcl
provider "aws" { region = "sa-east-1" }

resource "aws_s3_bucket" "site" {
  bucket = "meu-site-estatico-123"
  tags   = { projeto = "portfolio" }
}
~~~

Cada «resource» é um objeto real na nuvem. O Terraform calcula o grafo de dependências sozinho.`],
  ['Variáveis e outputs',10,`~~~hcl
variable "ambiente" { type = string  default = "dev" }
output "bucket_url" { value = aws_s3_bucket.site.bucket_regional_domain_name }
~~~

Valores por ambiente ficam em «dev.tfvars», «prod.tfvars». Segredos nunca vão para o repositório.`],
  ['State remoto e locking',12,`O **state** mapeia código para recursos reais. Em time, guarde-o remotamente (S3 + DynamoDB para lock, ou Terraform Cloud) para duas pessoas não aplicarem ao mesmo tempo.

Nunca edite o state à mão; use «terraform state mv/rm» e «import» quando precisar.`],
  ['Módulos e CI',12,`Módulos empacotam padrões (ex.: "serviço web com ALB + ECS"). No CI: «fmt -check», «validate», «plan» comentado no PR e «apply» só após aprovação na main.

Ferramentas complementares: **tflint**, **checkov** (segurança), **Infracost** (custo no PR).`]
 ],
 [
  ['Qual comando mostra o que será alterado sem aplicar?',['terraform apply','terraform plan','terraform show','terraform init'],1,'Sempre revise o plan.'],
  ['Para que serve o state?',['Guardar senhas','Mapear código a recursos reais','Logs','Testes'],1,'Fonte de verdade do Terraform.'],
  ['Por que state remoto com lock?',['Velocidade','Evitar aplicações simultâneas conflitantes','Obrigatório na AWS','Reduz custos'],1,'Trabalho em equipe seguro.'],
  ['Onde colocar valores por ambiente?',['Hardcoded','Arquivos .tfvars','No state','Em outputs'],1,'Ex.: dev.tfvars.']
 ],'Provisione VPC + banco + serviço com módulos, state remoto e pipeline de plan/apply.'),

C('cicd','CI/CD com GitHub Actions','cicd','Intermediário','devops',
 'Automatize testes, builds e deploys a cada push — o que separa times amadores de profissionais.',
 ['Criar workflows','Rodar testes e lint no PR','Gerenciar segredos','Fazer deploy automatizado'],
 [
  ['CI, CD e CD',8,`- **Integração contínua**: todo push roda build e testes
- **Entrega contínua**: todo commit na main gera um artefato pronto para produção
- **Deploy contínuo**: e vai para produção sozinho

Métricas DORA medem o resultado: frequência de deploy, lead time, taxa de falha e tempo de recuperação.`],
  ['Primeiro workflow',12,`~~~yaml
# .github/workflows/ci.yml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm test
~~~`],
  ['Matrizes, cache e artefatos',10,`«strategy.matrix» roda o mesmo job em várias versões/sistemas. «cache» acelera dependências. «upload-artifact» guarda o build para jobs seguintes.

Proteja a main: exija PR, revisão e CI verde antes do merge.`],
  ['Secrets e ambientes',10,`Segredos ficam em **Settings → Secrets** e entram como «\${{ secrets.NOME }}». Nunca imprima segredos no log.

**Environments** (staging, production) permitem regras de aprovação manual e segredos separados. Prefira **OIDC** para acessar a nuvem sem chaves fixas.`],
  ['Deploy automatizado',12,`Pipeline típico: lint → testes → build da imagem → push no registry → deploy em staging → testes de fumaça → aprovação → produção.

Estratégias de deploy: **rolling**, **blue-green** e **canary**. Tenha sempre um caminho de rollback de um comando.`]
 ],
 [
  ['Onde ficam os workflows do GitHub Actions?',['.github/workflows','/ci','root/actions','.git/hooks'],0,'Arquivos YAML nessa pasta.'],
  ['Deploy canary significa:',['deploy noturno','liberar para uma pequena parte do tráfego primeiro','apagar a versão anterior','deploy manual'],1,'Reduz o raio de impacto.'],
  ['Como usar um segredo no workflow?',['Escrever no YAML','secrets.NOME','Commit do .env','Variável global'],1,'Nunca no código.'],
  ['Qual métrica DORA mede tempo do commit até produção?',['MTTR','Lead time','Change failure rate','Uptime'],1,'Lead time for changes.']
 ],'Pipeline completo: lint, testes, build de imagem Docker, deploy em staging e produção com aprovação.'),

C('java','Java e Spring Boot','java','Intermediário','backend',
 'O backend que move bancos e grandes empresas: Java moderno, Spring Boot, JPA, validação, segurança e testes.',
 ['Escrever Java moderno','Criar APIs com Spring Boot','Persistir com JPA','Testar com JUnit'],
 [
  ['Java moderno',12,`Java evoluiu muito: «var», records, switch expressions, text blocks, streams.

~~~java
record Vaga(String cargo, String area, double salario) {}

var vagas = List.of(new Vaga("Back Jr", "backend", 5000),
                    new Vaga("Dados Pl", "dados", 8000));
var media = vagas.stream()
    .filter(v -> v.area().equals("backend"))
    .mapToDouble(Vaga::salario).average().orElse(0);
~~~`],
  ['Spring Boot e REST',14,`~~~java
@RestController
@RequestMapping("/vagas")
class VagaController {
  private final VagaService service;
  VagaController(VagaService service) { this.service = service; }

  @GetMapping List<VagaDto> listar() { return service.listar(); }

  @PostMapping @ResponseStatus(HttpStatus.CREATED)
  VagaDto criar(@Valid @RequestBody NovaVaga req) { return service.criar(req); }
}
~~~

Injeção de dependência pelo construtor facilita testes e deixa as dependências explícitas.`],
  ['JPA e banco de dados',14,`~~~java
@Entity
class VagaEntity {
  @Id @GeneratedValue Long id;
  String cargo;
  @ManyToOne Empresa empresa;
}
interface VagaRepository extends JpaRepository<VagaEntity, Long> {
  List<VagaEntity> findByCargoContainingIgnoreCase(String termo);
}
~~~

Cuidado com o problema **N+1**: ao listar vagas e acessar «empresa» de cada uma, o JPA pode fazer uma consulta por vaga. Use «JOIN FETCH» ou entity graphs. Migrações com **Flyway**.`],
  ['Validação, erros e segurança',12,`- Bean Validation: «@NotBlank», «@Email», «@Positive»
- «@RestControllerAdvice» centraliza o tratamento de exceções e padroniza respostas
- **Spring Security** com JWT/OAuth2 protege rotas por papel`],
  ['Testes',12,`~~~java
@WebMvcTest(VagaController.class)
class VagaControllerTest {
  @Autowired MockMvc mvc;
  @MockBean VagaService service;

  @Test void listaVagas() throws Exception {
    mvc.perform(get("/vagas")).andExpect(status().isOk());
  }
}
~~~

Testcontainers sobe um PostgreSQL real nos testes de integração — muito valorizado em vagas.`]
 ],
 [
  ['O que um record do Java gera automaticamente?',['Getters, equals, hashCode e toString','Tabela no banco','Endpoint REST','Thread'],0,'Classes de dados imutáveis.'],
  ['O problema N+1 acontece quando:',['há 1 tabela','cada item da lista dispara uma consulta extra','o banco cai','usa-se Redis'],1,'Resolva com JOIN FETCH.'],
  ['Forma recomendada de injeção no Spring:',['campo com @Autowired','construtor','static','new manual'],1,'Explícita e testável.'],
  ['Ferramenta para versionar migrações de banco em Java:',['Flyway','Maven','Lombok','Tomcat'],0,'Ou Liquibase.']
 ],'API Spring Boot com PostgreSQL, Flyway, Spring Security, testes com Testcontainers e Docker.'),

C('sec','Segurança de aplicações (OWASP)','security','Intermediário','seguranca',
 'Pense como atacante para construir como defensor: OWASP Top 10, autenticação, criptografia e prática com Burp Suite.',
 ['Reconhecer vulnerabilidades comuns','Corrigir injeções e XSS','Proteger autenticação','Testar com Burp Suite'],
 [
  ['Mentalidade de segurança',8,`Tríade **CIA**: Confidencialidade, Integridade, Disponibilidade.

Princípios: **defesa em profundidade** (várias camadas), **privilégio mínimo**, **falhar de forma segura**, **não confiar em entrada do usuário**.

> Pratique só em ambientes autorizados: laboratórios como DVWA, Juice Shop, TryHackMe e Hack The Box.`],
  ['Injeção (SQL e comandos)',14,`~~~js
// vulnerável
db.query("SELECT * FROM users WHERE email = '" + email + "'");
// seguro
db.query("SELECT * FROM users WHERE email = $1", [email]);
~~~

Com o código vulnerável, um email como «' OR '1'='1» retorna todos os usuários. A correção é **parametrizar**, nunca "limpar" com replace.`],
  ['XSS e CSRF',14,`**XSS**: o atacante injeta script que roda no navegador de outra pessoa. Defesa: escapar saída (textContent em vez de innerHTML), Content-Security-Policy, cookies «HttpOnly».

**CSRF**: um site malicioso faz o navegador da vítima enviar uma requisição autenticada. Defesa: cookies «SameSite», tokens anti-CSRF.`],
  ['Autenticação e controle de acesso',12,`**Broken Access Control** lidera o OWASP Top 10: trocar «/pedidos/123» por «/pedidos/124» e ver o pedido de outra pessoa (IDOR).

- Verifique permissão **no servidor**, em toda rota
- MFA, bloqueio por tentativas, senhas com hash forte
- Tokens com expiração curta e rotação`],
  ['Ferramentas e próximo passo',12,`- **Burp Suite**: intercepta e modifica requisições
- **Nmap**: descobre hosts e portas
- **OWASP ZAP**: scanner gratuito
- **Wireshark**: análise de tráfego
- SAST/DAST e dependabot no pipeline

Certificações de entrada: **Security+**, **eJPT**, **ISC2 CC** (gratuita).`]
 ],
 [
  ['Qual a correção correta para SQL injection?',['Remover aspas com replace','Consultas parametrizadas','Esconder erros','Usar HTTPS'],1,'Separar código e dados.'],
  ['Acessar /pedidos/124 sendo dono só do 123 é exemplo de:',['XSS','IDOR / broken access control','DDoS','phishing'],1,'Falta de verificação de autorização.'],
  ['Cookie HttpOnly ajuda contra:',['roubo do cookie via JavaScript (XSS)','SQL injection','força bruta','DDoS'],0,'JS não lê o cookie.'],
  ['Onde praticar ataques legalmente?',['Sites de empresas','Laboratórios como Juice Shop e TryHackMe','Wi-Fi do vizinho','Qualquer site sem HTTPS'],1,'Só com autorização.']
 ],'Relatório de pentest do OWASP Juice Shop com 5 vulnerabilidades, evidências e correções.'),

C('redes','Redes para TI','redes','Iniciante','suporte',
 'Entenda como a internet funciona: modelo TCP/IP, endereçamento, DNS, roteamento, firewall e diagnóstico.',
 ['Explicar o modelo TCP/IP','Calcular sub-redes','Diagnosticar problemas de rede','Entender DNS e HTTP'],
 [
  ['Modelos OSI e TCP/IP',10,`Camadas TCP/IP: **Aplicação** (HTTP, DNS) → **Transporte** (TCP, UDP) → **Internet** (IP) → **Acesso à rede** (Ethernet, Wi-Fi).

TCP garante entrega e ordem (handshake de 3 vias); UDP é rápido e sem garantia (streaming, jogos, DNS).`],
  ['Endereçamento IP e sub-redes',14,`IPv4 tem 32 bits: «192.168.1.10/24». O «/24» é a máscara: 24 bits de rede, 8 de host → 254 hosts utilizáveis.

Faixas privadas: «10.0.0.0/8», «172.16.0.0/12», «192.168.0.0/16». O roteador faz **NAT** para sair para a internet com um IP público.`],
  ['DNS e DHCP',10,`**DHCP** entrega IP, máscara, gateway e DNS automaticamente.

**DNS** traduz nomes em IPs. Registros: «A» (IPv4), «AAAA» (IPv6), «CNAME» (apelido), «MX» (email), «TXT» (verificações).

~~~bash
nslookup exemplo.com
dig +short exemplo.com MX
~~~`],
  ['Diagnóstico',14,`Sequência clássica:

~~~bash
ipconfig /all        # (Windows) ou: ip addr
ping 8.8.8.8         # tenho internet?
ping google.com      # DNS resolve?
tracert google.com   # onde trava? (Linux: traceroute)
~~~

Se pinga o IP mas não o nome, o problema é DNS. Se não pinga o gateway, é rede local.`],
  ['Firewall, VPN e Wi-Fi',10,`- **Firewall** filtra por IP, porta e protocolo; regra padrão: negar tudo e liberar o necessário
- **VPN** cria um túnel criptografado até a rede da empresa
- **Wi-Fi** corporativo: WPA2/WPA3-Enterprise com autenticação por usuário

Certificação de referência: **CCNA**.`]
 ],
 [
  ['Qual protocolo de transporte garante entrega e ordem?',['UDP','TCP','IP','DNS'],1,'TCP com handshake e confirmações.'],
  ['Quantos hosts utilizáveis em uma /24?',['256','254','128','24'],1,'256 menos rede e broadcast.'],
  ['Pinga 8.8.8.8 mas não google.com. Provável causa:',['cabo','DNS','placa de vídeo','firewall do Windows'],1,'Resolução de nomes falhou.'],
  ['Registro DNS de servidor de email:',['A','CNAME','MX','TXT'],2,'Mail exchanger.']
 ],'Documente a rede da sua casa: topologia, faixa de IPs, DNS e um passo a passo de diagnóstico.'),

C('testes','Testes automatizados','testing','Intermediário','qa',
 'Estratégia de testes, unitários, API e E2E com Playwright, e qualidade integrada ao pipeline.',
 ['Desenhar uma estratégia de testes','Escrever testes unitários','Automatizar E2E','Rodar testes no CI'],
 [
  ['Pirâmide de testes',8,`Muitos testes **unitários** (rápidos, baratos), alguns de **integração/API**, poucos **E2E** (lentos, frágeis, mas próximos do usuário).

QA moderno não é só "testar no final": participa do refinamento, define critérios de aceite e ajuda o time a testar desde o início (**shift left**).`],
  ['Unitários com Jest/Vitest',12,`~~~js
import { calcularFrete } from "./frete";
describe("calcularFrete", () => {
  it("é grátis acima de 200", () => {
    expect(calcularFrete(250)).toBe(0);
  });
  it("cobra 19,90 abaixo de 200", () => {
    expect(calcularFrete(100)).toBe(19.9);
  });
});
~~~

Padrão **AAA**: Arrange (prepara), Act (executa), Assert (verifica).`],
  ['Testes de API',12,`Teste contratos: status, formato, campos obrigatórios, autenticação, casos de erro.

~~~js
test("GET /vagas exige token", async ({ request }) => {
  const r = await request.get("/vagas");
  expect(r.status()).toBe(401);
});
~~~

Postman também roda coleções no CI com **Newman**.`],
  ['E2E com Playwright',14,`~~~js
test("pessoa candidata se inscreve na vaga", async ({ page }) => {
  await page.goto("/vagas/42");
  await page.getByRole("button", { name: "Candidatar" }).click();
  await page.getByLabel("Email").fill("ana@exemplo.com");
  await page.getByRole("button", { name: "Enviar" }).click();
  await expect(page.getByText("Candidatura enviada")).toBeVisible();
});
~~~

Seletores por papel e texto deixam o teste resistente a mudanças de CSS.`],
  ['Bugs, métricas e CI',10,`Um bom bug report: título claro, passos para reproduzir, resultado esperado vs obtido, ambiente, evidência (print/vídeo/log), severidade.

Rode testes em todo PR, guarde vídeos/traces das falhas e acompanhe testes instáveis (**flaky**) — eles corroem a confiança no pipeline.`]
 ],
 [
  ['Na pirâmide de testes, a base é formada por:',['E2E','testes manuais','unitários','testes de carga'],2,'Rápidos e numerosos.'],
  ['O que é um teste flaky?',['Teste lento','Teste que passa e falha sem mudança de código','Teste sem assert','Teste manual'],1,'Instável; precisa ser corrigido.'],
  ['AAA significa:',['Arrange, Act, Assert','Always Automate All','API, App, Auth','Agile Acceptance Analysis'],0,'Estrutura de um teste.'],
  ['Item indispensável em um bug report:',['Opinião sobre o dev','Passos para reproduzir','Emoji','Sugestão de nome do commit'],1,'Sem passos não há correção.']
 ],'Suíte de testes E2E + API para uma aplicação pública de demonstração, rodando no GitHub Actions com relatório.'),

C('ml','Machine Learning aplicado','pytorch','Intermediário','ia',
 'Do problema ao modelo em produção: preparação de dados, algoritmos clássicos, avaliação, redes neurais e MLOps.',
 ['Formular problemas de ML','Treinar e avaliar modelos','Evitar overfitting','Colocar modelos em produção'],
 [
  ['Tipos de aprendizado',10,`- **Supervisionado**: dados com resposta (classificação: spam ou não; regressão: preço)
- **Não supervisionado**: encontrar estrutura (clusters de clientes)
- **Por reforço**: agente aprende por recompensa

Antes do algoritmo: qual decisão o modelo vai apoiar? qual métrica define sucesso? existe dado rotulado?`],
  ['Preparando dados',12,`~~~python
from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42)
~~~

Trate nulos, codifique categorias (one-hot), escale numéricos quando o algoritmo exigir. **Nunca** deixe informação do teste vazar para o treino (data leakage).`],
  ['Treino e avaliação',14,`~~~python
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report
modelo = RandomForestClassifier(n_estimators=200)
modelo.fit(X_train, y_train)
print(classification_report(y_test, modelo.predict(X_test)))
~~~

Acurácia engana em classes desbalanceadas. Use **precisão**, **recall**, **F1** e **AUC**. Em fraude, perder uma fraude (falso negativo) custa mais do que um alarme falso.`],
  ['Overfitting e validação',12,`**Overfitting**: o modelo decora o treino e erra em dados novos. Sinais: ótimo no treino, ruim no teste.

Remédios: mais dados, modelo mais simples, regularização, **validação cruzada**, early stopping em redes neurais.`],
  ['Redes neurais e MLOps',14,`~~~python
import torch.nn as nn
modelo = nn.Sequential(nn.Linear(20, 64), nn.ReLU(), nn.Linear(64, 2))
~~~

Em produção: versione dados e modelos (MLflow, DVC), sirva por API (FastAPI), monitore **drift** (os dados do mundo mudam) e re-treine com rotina.`]
 ],
 [
  ['Prever o preço de um imóvel é um problema de:',['classificação','regressão','clusterização','reforço'],1,'Saída numérica contínua.'],
  ['O modelo vai muito bem no treino e mal no teste. Isso é:',['underfitting','overfitting','drift','leakage'],1,'Decorou o treino.'],
  ['Em fraude (classe rara), acurácia é:',['a melhor métrica','enganosa','irrelevante sempre','igual ao F1'],1,'99% de acerto prevendo "nunca é fraude".'],
  ['Data drift significa:',['erro de sintaxe','mudança na distribuição dos dados em produção','vazamento de senha','overfitting'],1,'Exige monitoramento.']
 ],'Modelo de previsão de churn com notebook, métricas explicadas e API em FastAPI com Docker.'),

C('llm','IA generativa para devs','llm','Intermediário','ia',
 'Construa produtos com LLMs: prompts, APIs, ferramentas, embeddings, RAG, avaliação e segurança.',
 ['Escrever prompts eficazes','Chamar modelos por API','Montar um RAG','Avaliar e proteger aplicações'],
 [
  ['Como LLMs funcionam',10,`Um LLM prevê o próximo **token** dado o contexto. Não "consulta" fatos: gera texto plausível. Por isso pode **alucinar**.

Conceitos: **janela de contexto** (quanto cabe), **temperatura** (aleatoriedade), **tokens** (custo e limite).`],
  ['Engenharia de prompt',12,`Bons prompts têm: papel/contexto, tarefa clara, formato de saída, exemplos e restrições.

~~~text
Você é revisor de currículos de TI.
Analise o currículo abaixo para a vaga de Backend Pleno.
Responda em JSON com: pontos_fortes (lista), lacunas (lista), nota (0-10).
<curriculo>...</curriculo>
~~~

Separar dados de instruções com tags ajuda o modelo e reduz confusão.`],
  ['Chamando modelos por API',14,`~~~python
import anthropic
client = anthropic.Anthropic()  # usa ANTHROPIC_API_KEY do ambiente
resp = client.messages.create(
    model="claude-sonnet-5-5",
    max_tokens=800,
    messages=[{"role": "user", "content": "Explique RAG em 3 frases."}],
)
print(resp.content[0].text)
~~~

**Tool use**: você descreve funções (buscar vaga, consultar banco) e o modelo decide quando chamá-las. É a base de agentes.`],
  ['Embeddings e RAG',14,`**Embeddings** transformam texto em vetores; textos parecidos ficam próximos.

**RAG** (Retrieval-Augmented Generation):
- Quebre documentos em trechos e gere embeddings
- Guarde num banco vetorial (pgvector, Qdrant)
- Na pergunta, busque os trechos mais próximos
- Envie trechos + pergunta ao modelo e peça para citar as fontes`],
  ['Avaliação, custo e segurança',12,`- Monte um conjunto de **avaliação** com perguntas e respostas esperadas; rode a cada mudança de prompt
- Meça custo por requisição e use cache de prompt
- **Prompt injection**: conteúdo externo pode conter instruções maliciosas. Trate documentos e páginas como dados, limite ferramentas perigosas e confirme ações sensíveis com a pessoa usuária`]
 ],
 [
  ['Alucinação em LLM é:',['erro de rede','resposta plausível porém falsa','limite de tokens','bug do navegador'],1,'O modelo gera, não consulta.'],
  ['RAG serve para:',['treinar o modelo do zero','dar ao modelo trechos relevantes de documentos na hora da pergunta','comprimir imagens','criar embeddings de áudio'],1,'Recuperação + geração.'],
  ['Embeddings representam texto como:',['vetores numéricos','imagens','tabelas SQL','hashes MD5'],0,'Proximidade = semelhança.'],
  ['Prompt injection é mitigado por:',['aumentar a temperatura','tratar conteúdo externo como dado e limitar ações','usar mais tokens','remover o system prompt'],1,'Defesa em camadas.']
 ],'Assistente de estudos com RAG sobre a documentação de uma tecnologia, com citações e avaliação automatizada.'),

C('algo','Algoritmos e estruturas de dados','js','Intermediário','todas',
 'O que é cobrado em entrevistas técnicas: complexidade, arrays, hash maps, pilhas, filas, árvores, grafos e programação dinâmica.',
 ['Analisar complexidade','Escolher a estrutura certa','Resolver padrões clássicos','Se preparar para live coding'],
 [
  ['Complexidade (Big O)',12,`Big O descreve como o tempo/memória cresce com a entrada.

- «O(1)» acesso a índice, hash map
- «O(log n)» busca binária
- «O(n)» percorrer uma vez
- «O(n log n)» ordenar
- «O(n²)» dois loops aninhados

Em entrevista, diga a complexidade **antes** de alguém perguntar.`],
  ['Arrays, strings e dois ponteiros',14,`~~~js
// palíndromo com dois ponteiros: O(n) tempo, O(1) memória
function ehPalindromo(s) {
  let i = 0, j = s.length - 1;
  while (i < j) if (s[i++] !== s[j--]) return false;
  return true;
}
~~~

Padrões: dois ponteiros, **janela deslizante** (substring sem repetição), prefix sum.`],
  ['Hash maps e sets',12,`Hash map transforma buscas O(n) em O(1).

~~~js
function twoSum(nums, alvo) {
  const visto = new Map();
  for (let i = 0; i < nums.length; i++) {
    const falta = alvo - nums[i];
    if (visto.has(falta)) return [visto.get(falta), i];
    visto.set(nums[i], i);
  }
}
~~~

Sempre que pensar "já vi esse valor antes?", pense em Map/Set.`],
  ['Pilhas, filas, árvores e grafos',16,`- **Pilha** (LIFO): parênteses válidos, desfazer, DFS
- **Fila** (FIFO): BFS, processamento em ordem
- **Árvore**: hierarquias; percursos pré/em/pós-ordem
- **Grafo**: redes, rotas; BFS acha menor caminho sem pesos, Dijkstra com pesos

~~~js
function bfs(inicio, vizinhos) {
  const fila = [inicio], visto = new Set([inicio]);
  while (fila.length) {
    const atual = fila.shift();
    for (const v of vizinhos(atual)) if (!visto.has(v)) { visto.add(v); fila.push(v); }
  }
}
~~~`],
  ['Programação dinâmica e método de entrevista',16,`PD resolve problemas com **subproblemas repetidos**: guarde resultados (memoização ou tabela).

Método para live coding:
- Repita o problema e pergunte sobre casos limite
- Dê exemplos à mão
- Proponha a força bruta e sua complexidade
- Otimize, explique, depois codifique
- Teste com os exemplos e casos extremos

Pratique na **Arena** desta plataforma.`]
 ],
 [
  ['Complexidade da busca binária:',['O(n)','O(log n)','O(1)','O(n²)'],1,'Divide o espaço pela metade a cada passo.'],
  ['Estrutura ideal para validar parênteses:',['fila','pilha','árvore','grafo'],1,'LIFO casa aberturas e fechamentos.'],
  ['Para achar o menor caminho em grafo sem pesos:',['DFS','BFS','ordenação','PD sempre'],1,'BFS explora por níveis.'],
  ['Twosum com hash map tem complexidade:',['O(n²)','O(n)','O(log n)','O(1)'],1,'Uma passada.']
 ],'Resolva 30 problemas da Arena cobrindo todos os padrões e escreva um resumo de cada padrão.'),

C('sysdesign','System design para backend','redis','Avançado','backend',
 'Projete sistemas que aguentam escala: requisitos, APIs, bancos, cache, filas, consistência e observabilidade.',
 ['Levantar requisitos','Estimar capacidade','Escolher bancos, cache e filas','Discutir trade-offs'],
 [
  ['Como abordar o problema',10,`Roteiro de entrevista (45 min):
- Requisitos funcionais e não funcionais (latência, disponibilidade, volume)
- Estimativas (requisições/s, armazenamento)
- API e modelo de dados
- Desenho de alto nível
- Aprofundar gargalos e trade-offs

Não existe resposta certa; existe **justificativa** boa.`],
  ['Escala e balanceamento',12,`Escala **vertical** (máquina maior) tem limite; **horizontal** (mais máquinas) exige serviços **stateless**.

Load balancers distribuem tráfego (round-robin, least connections). Sessões vão para Redis ou tokens; arquivos para storage de objetos.`],
  ['Cache',12,`Cache reduz latência e carga no banco.

- **Cache-aside**: lê do cache; se faltar, lê do banco e grava no cache
- Defina **TTL** e estratégia de invalidação
- CDN para estáticos

"Há só duas coisas difíceis em computação: invalidar cache e dar nomes" — trate invalidação como requisito, não detalhe.`],
  ['Bancos e consistência',14,`- Relacional quando há transações e relações fortes
- Documento/chave-valor para escala e esquema flexível
- **Réplicas de leitura**, **particionamento (sharding)**

**Teorema CAP**: sob partição de rede, escolha entre consistência e disponibilidade. Muitos sistemas aceitam **consistência eventual** em troca de disponibilidade.`],
  ['Filas, eventos e observabilidade',14,`Filas (SQS, RabbitMQ) e logs de eventos (Kafka) desacoplam serviços e absorvem picos. Garanta **idempotência**: a mesma mensagem processada duas vezes não pode cobrar duas vezes.

Observabilidade: **métricas** (o que), **logs** (por que), **traces** (onde). Defina SLOs e alerte sobre sintomas que afetam pessoas usuárias.`]
 ],
 [
  ['Para escalar horizontalmente, os serviços devem ser:',['stateful','stateless','monolíticos','síncronos'],1,'Estado em armazenamento compartilhado.'],
  ['Cache-aside significa:',['o banco escreve no cache','a aplicação consulta o cache e, se faltar, o banco','cache só no navegador','sem TTL'],1,'Padrão mais comum.'],
  ['Idempotência em consumidores de fila garante:',['ordem','que reprocessar não duplica efeitos','velocidade','criptografia'],1,'Essencial com entregas "ao menos uma vez".'],
  ['CAP: em partição de rede, escolhe-se entre:',['custo e performance','consistência e disponibilidade','SQL e NoSQL','cache e CDN'],1,'C ou A durante a partição.']
 ],'Documento de design de um encurtador de URLs ou de um sistema de vagas para 10 milhões de usuários.'),

C('mobile','Desenvolvimento mobile','flutter','Iniciante','mobile',
 'Fundamentos para criar apps: nativo vs multiplataforma, interface, estado, APIs, armazenamento local e publicação.',
 ['Escolher a abordagem certa','Construir telas e navegação','Consumir APIs e salvar dados','Publicar nas lojas'],
 [
  ['Nativo ou multiplataforma',8,`- **Nativo**: Kotlin (Android) e Swift (iOS). Máximo acesso e performance
- **Flutter** (Dart): uma base, renderização própria, visual consistente
- **React Native**: uma base em React, componentes nativos

Para a primeira vaga, escolha um caminho e aprofunde. Olhe as vagas da sua região no **Radar do mercado**.`],
  ['Interface declarativa',12,`Jetpack Compose, SwiftUI, Flutter e React Native seguem a mesma ideia: **a interface é função do estado**.

~~~dart
class Contador extends StatefulWidget { ... }
// build(): return Text('Cliques: $cliques');
~~~

Quando o estado muda, a tela é reconstruída.`],
  ['Navegação e estado',12,`Apps têm pilhas de telas, abas e modais. Defina rotas nomeadas e passe parâmetros mínimos (ids, não objetos inteiros).

Estado global: Provider/Riverpod/Bloc (Flutter), Zustand/Redux (RN), ViewModel + StateFlow (Android).`],
  ['APIs, offline e armazenamento',12,`- Consuma APIs com tratamento de erro e loading
- Guarde preferências com SharedPreferences/AsyncStorage
- Para dados estruturados, SQLite/Room/Hive
- Pense **offline first**: a rede no celular falha o tempo todo`],
  ['Publicação e qualidade',12,`- Ícones, splash, permissões justificadas
- Assinatura do app, versões e changelogs
- Google Play Console e App Store Connect (revisão da Apple leva dias)
- Monitore crashes com Crashlytics/Sentry

Um app publicado na loja é um diferencial forte no portfólio.`]
 ],
 [
  ['Linguagem usada pelo Flutter:',['Kotlin','Dart','Swift','JavaScript'],1,'Dart.'],
  ['"A interface é função do estado" descreve:',['UI imperativa','UI declarativa','MVC clássico','CSS'],1,'Compose, SwiftUI, Flutter, RN.'],
  ['Offline first significa:',['só funciona sem internet','o app funciona bem mesmo com rede ruim','não usa API','sem login'],1,'Rede móvel é instável.'],
  ['Ferramenta para monitorar crashes:',['Figma','Crashlytics/Sentry','Jira','Excel'],1,'Relatórios em produção.']
 ],'App publicado (ou em teste aberto) que consome uma API, funciona offline e tem tela de configurações.'),

C('suporte','Suporte técnico e service desk','ad','Iniciante','suporte',
 'A porta de entrada da TI: atendimento, ITIL, Windows, Active Directory, Microsoft 365, hardware e documentação.',
 ['Atender com método','Administrar usuários no AD','Resolver problemas comuns','Documentar e escalar'],
 [
  ['O trabalho de suporte',8,`Níveis: **N1** (atendimento e triagem), **N2** (casos complexos), **N3** (especialistas, infraestrutura).

O que mais importa: comunicação clara, empatia, registro de tudo no chamado e saber **escalar** com as informações certas.`],
  ['ITIL na prática',10,`- **Incidente**: algo parou (restaurar rápido)
- **Requisição**: algo novo (acesso, equipamento)
- **Problema**: a causa raiz de incidentes repetidos
- **Mudança**: alteração planejada e aprovada

SLA define prazos de resposta e solução por prioridade (impacto × urgência).`],
  ['Active Directory e contas',12,`No AD você gerencia **usuários, grupos, computadores e GPOs**.

Tarefas diárias: criar conta, resetar senha, desbloquear usuário, adicionar a grupo, mapear pasta de rede. Siga o princípio: permissão por **grupo**, nunca direto no usuário.

~~~powershell
Unlock-ADAccount -Identity ana.souza
Add-ADGroupMember -Identity "Financeiro" -Members ana.souza
~~~`],
  ['Resolução de problemas',14,`Método: **identificar → reproduzir → isolar → corrigir → validar → documentar**.

Clássicos: impressora (fila travada, driver), sem internet (cabo, IP, DNS), lentidão (disco cheio, processos), Outlook (perfil, OST), acesso negado (grupo, senha expirada).

> Pergunte sempre: "o que mudou desde que funcionava?"`],
  ['Base de conhecimento e carreira',10,`Transforme cada solução repetida em artigo da base de conhecimento: sintoma, causa, passos, prints.

Caminhos depois do suporte: infraestrutura, redes, cloud, segurança (SOC) ou desenvolvimento. Certificações úteis: **Microsoft 365 Fundamentals**, **ITIL Foundation**, **CompTIA A+**.`]
 ],
 [
  ['Impressora parou para um setor inteiro agora. No ITIL é:',['problema','incidente','mudança','requisição'],1,'Serviço interrompido.'],
  ['Boa prática de permissões no AD:',['direto no usuário','por grupos','todos como admin','uma conta compartilhada'],1,'Fácil de auditar.'],
  ['Primeira pergunta útil no diagnóstico:',['"Já reiniciou?" sempre','"O que mudou desde que funcionava?"','"Qual seu signo?"','"Tem certeza?"'],1,'Mudanças explicam muitas falhas.'],
  ['Prioridade de um chamado combina:',['impacto e urgência','hora e dia','cargo de quem pede','tamanho da tela'],0,'Matriz de prioridade.']
 ],'Base de conhecimento com 10 artigos de problemas comuns e um laboratório de AD em máquina virtual.'),

C('carreira','Carreira em TI: do currículo à proposta','jira','Iniciante','todas',
 'O que ninguém ensina no curso técnico: como o mercado contrata, portfólio, LinkedIn, entrevistas, negociação e crescimento.',
 ['Entender o processo seletivo','Montar portfólio e LinkedIn','Ir bem em entrevistas','Negociar e crescer'],
 [
  ['Como as empresas contratam',10,`Etapas comuns: triagem de currículo (muitas vezes por ATS) → conversa com RH → teste técnico ou live coding → entrevista técnica → entrevista com gestão → proposta.

Cada etapa elimina por um motivo diferente. Saber **qual etapa você está perdendo** (veja suas métricas em Candidaturas) diz o que estudar.`],
  ['Portfólio que gera entrevista',12,`- 2 ou 3 projetos bem feitos valem mais que 20 tutoriais
- Cada projeto: README com problema, solução, stack, prints, como rodar e link de demo
- Código limpo, commits com histórico real, testes
- Projetos que resolvem problemas reais (de um negócio local, da sua faculdade)`],
  ['LinkedIn e networking',10,`Título com cargo-alvo e stack ("Desenvolvedor Backend | Java · Spring · AWS"), foto clara, seção Sobre com 3 parágrafos, projetos em destaque.

Networking que funciona: comentar com conteúdo em posts da área, participar de comunidades e eventos, pedir conversas curtas a pessoas da empresa-alvo.`],
  ['Entrevistas',14,`- Técnica: pense em voz alta, faça perguntas, admita o que não sabe e mostre como descobriria
- Comportamental: método **STAR** (Situação, Tarefa, Ação, Resultado)
- Sempre tenha 2 perguntas para fazer ao final

Treine no **Simulador de entrevista** da plataforma.`],
  ['Proposta e crescimento',10,`Compare propostas pelo **total**: salário, benefícios, modelo (CLT/PJ), regime de trabalho, plano de carreira, aprendizado.

PJ: some férias, 13º, FGTS e benefícios que deixam de existir antes de comparar. Depois de contratado: peça feedback a cada 3 meses e documente suas entregas para a próxima promoção.`]
 ],
 [
  ['O que é um ATS?',['Teste de aptidão','Sistema que filtra e organiza currículos','Tipo de contrato','Linguagem'],1,'Applicant Tracking System.'],
  ['Método recomendado para respostas comportamentais:',['SOLID','STAR','DRY','KISS'],1,'Situação, Tarefa, Ação, Resultado.'],
  ['Portfólio forte tem:',['muitos clones de tutorial','poucos projetos completos com README e demo','só certificados','código sem histórico'],1,'Qualidade > quantidade.'],
  ['Ao comparar CLT com PJ, deve-se:',['olhar só o valor bruto','considerar férias, 13º, FGTS e benefícios','sempre preferir PJ','sempre preferir CLT'],1,'Compare o total anual.']
 ],'LinkedIn revisado, portfólio com 2 projetos documentados e 10 candidaturas registradas com métricas.')
];

/* Trilhas de carreira: sequência de cursos + projetos-marco */
SA.TRACKS = [
  {id:'frontend',area:'frontend',name:'Desenvolvimento Frontend',color:'#ff7a59',
   desc:'Do HTML ao React com TypeScript, testes e deploy. O caminho mais pedido para a primeira vaga em desenvolvimento.',
   courses:['git','html-css','js','ts','react','testes','algo','carreira'],
   projects:[['Landing page responsiva','Layout fiel a um design, nota 100 de acessibilidade.'],['Buscador de vagas em React','Consome API, filtros, paginação, testes.'],['Dashboard com TypeScript','Gráficos, autenticação e deploy.']]},
  {id:'backend',area:'backend',name:'Desenvolvimento Backend',color:'#5ce1b0',
   desc:'APIs, bancos de dados, segurança, contêineres e arquitetura. Escolha Node.js ou Java — o caminho cobre os dois.',
   courses:['git','linux','sql','node','java','docker','sec','sysdesign','algo','carreira'],
   projects:[['API REST completa','CRUD, validação, JWT, testes.'],['Serviço com fila','Processamento assíncrono idempotente.'],['Documento de system design','Encurtador de URL para 10M usuários.']]},
  {id:'fullstack',area:'fullstack',name:'Fullstack JavaScript',color:'#ffc857',
   desc:'Uma linguagem nas duas pontas: React no front, Node no back, PostgreSQL e deploy com Docker e CI.',
   courses:['git','html-css','js','ts','react','node','sql','docker','cicd','carreira'],
   projects:[['SaaS mínimo','Cadastro, login, CRUD e pagamento de teste.'],['Deploy automatizado','Pipeline completo com preview de PR.']]},
  {id:'mobile',area:'mobile',name:'Desenvolvimento Mobile',color:'#7cc7ff',
   desc:'Apps para Android e iOS com Flutter ou React Native, consumo de APIs, offline e publicação.',
   courses:['git','js','mobile','node','testes','carreira'],
   projects:[['App de hábitos offline','Armazenamento local e notificações.'],['App publicado','Disponível em teste aberto na loja.']]},
  {id:'dados',area:'dados',name:'Dados & BI',color:'#f2c811',
   desc:'SQL, Excel, Power BI, Python e Pandas para transformar dados em decisão. Também a base para engenharia de dados.',
   courses:['sql','bi','python','pandas','git','carreira'],
   projects:[['Análise com SQL','10 perguntas de negócio respondidas.'],['Dashboard executivo','Modelo estrela e DAX.'],['Notebook de análise','Limpeza, insights e resumo.']]},
  {id:'ia',area:'ia',name:'IA & Machine Learning',color:'#d97757',
   desc:'Python, dados, machine learning clássico, deep learning e aplicações com LLMs em produção.',
   courses:['python','sql','pandas','ml','llm','docker','git','carreira'],
   projects:[['Modelo de churn','Com API e métricas explicadas.'],['Assistente com RAG','Citações e avaliação automatizada.']]},
  {id:'devops',area:'devops',name:'DevOps & Cloud',color:'#326ce5',
   desc:'Linux, redes, contêineres, Kubernetes, IaC, pipelines e nuvem. Do primeiro servidor ao cluster em produção.',
   courses:['linux','redes','git','docker','cicd','aws','terraform','k8s','carreira'],
   projects:[['Pipeline completo','Do commit ao deploy com aprovação.'],['Infra como código','VPC, banco e serviço com Terraform.'],['Cluster observável','K8s + Prometheus + Grafana.']]},
  {id:'seguranca',area:'seguranca',name:'Cibersegurança',color:'#c0392b',
   desc:'Redes, Linux, segurança de aplicações e ferramentas de ataque e defesa, em ambientes autorizados.',
   courses:['redes','linux','python','sec','aws','carreira'],
   projects:[['Relatório de pentest','Juice Shop com evidências.'],['Hardening de servidor','Checklist aplicado e documentado.']]},
  {id:'qa',area:'qa',name:'QA & Automação de testes',color:'#2ead33',
   desc:'Estratégia de qualidade, testes de API e E2E, automação com JavaScript e testes no pipeline.',
   courses:['git','sql','js','testes','cicd','carreira'],
   projects:[['Suíte E2E','Playwright rodando no CI com relatório.'],['Plano de testes','Estratégia completa de um produto real.']]},
  {id:'suporte',area:'suporte',name:'Suporte & Infraestrutura',color:'#16a085',
   desc:'A porta de entrada da TI: atendimento, redes, Windows, Linux e o caminho para infra, cloud ou segurança.',
   courses:['suporte','redes','linux','git','aws','carreira'],
   projects:[['Base de conhecimento','10 artigos com prints.'],['Laboratório de AD','Domínio em VM com GPOs.']]}
];

SA.course = id => SA.COURSES.find(c=>c.id===id);
SA.track = id => SA.TRACKS.find(t=>t.id===id);
SA.LESSONS = SA.COURSES.flatMap(c=>c.lessons);
SA.lesson = id => SA.LESSONS.find(l=>l.id===id);
