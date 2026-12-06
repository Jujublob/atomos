/* tests/run.mjs — exécute toutes les suites de régression d'ATOMOS contre le
   moteur extrait du index.html réel (pas une copie). Usage :
     node tests/run.mjs                # moteur = index.html du dépôt
     node tests/run.mjs chemin.html    # moteur = autre fichier
   Les suites s'arrètent au premier échec (exit 1) : aucune tolérance élargie
   pour faire passer un résultat. */
import {execFileSync,spawnSync} from 'node:child_process';
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
const here=dirname(fileURLToPath(import.meta.url));
const root=dirname(here);
const SRC=process.argv[2]||join(root,'index.html');
const tmp=mkdtempSync(join(tmpdir(),'atomos-tests-'));
try{
let eng=execFileSync('bash',[join(here,'extract_engine.sh'),SRC],{maxBuffer:1e8}).toString();
eng=eng.replace(/^<script type="module">$/m,'').replace(/^<\/script>$/m,'');
writeFileSync(join(tmp,'engine.mjs'),eng);
/* ordre imposé : harnais → MOTEUR → stubs géométrie (ils étendent V3 du moteur)
   → suites ; tst_extra en dernier (termine par process.exit) */
/* fonctions PubChem 3D (hors tranches moteur, près de resolve) */
const src=readFileSync(SRC,'utf8');
const pa=src.indexOf('const PC_CACHE=new Map();'),pb=src.indexOf('async function pubchemGeom');
if(pa<0||pb<0||pb<pa)throw new Error('bloc PubChem introuvable dans index.html');
const pcFns='\n'+src.slice(pa,pb);
/* fonctions IA Horde — géométrie (hors tranches moteur, juste après PubChem) */
const qa=src.indexOf('const AI_CACHE=new Map();'),qb=src.indexOf('async function hordeGeomAll');
if(qa<0||qb<0||qb<qa)throw new Error('bloc IA-géométrie introuvable dans index.html');
const aiFns='\n'+src.slice(qa,qb);
/* fonctions mod développeur (hors tranches moteur, près du clavier) */
const da=src.indexOf('const DEV={'),db=src.indexOf('function devEnv');
if(da<0||db<0||db<da)throw new Error('bloc mod développeur introuvable dans index.html');
const devFns='\n'+src.slice(da,db);
/* (le bloc Horde est déjà inclus dans la tranche 1 du moteur) */
const parts=['pre_mini.mjs','stub_v3mini.mjs'];
const bundle=parts.map(p=>readFileSync(join(here,p)).toString()).join('\n')
  +'\n'+readFileSync(join(tmp,'engine.mjs')).toString()
  +'\n'+['geo_stubs.mjs','tst_reg.mjs','tst_geo.mjs','tst_cage.mjs','tst_rand.mjs','tst_pc.mjs']
       .map(p=>readFileSync(join(here,p)).toString()).join('\n')
  +pcFns+aiFns+devFns+'\n'+readFileSync(join(here,'tst_ai.mjs')).toString()
  +'\n'+readFileSync(join(here,'tst_dev.mjs')).toString()
  +'\n'+readFileSync(join(here,'tst_horde.mjs')).toString()
  +'\n'+readFileSync(join(here,'tst_extra.mjs')).toString();
writeFileSync(join(tmp,'bundle.mjs'),bundle);
const r=spawnSync(process.execPath,[join(tmp,'bundle.mjs')],{stdio:'inherit'});
process.exit(r.status??1);
}finally{rmSync(tmp,{recursive:true,force:true})}
