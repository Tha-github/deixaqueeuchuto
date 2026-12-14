import lighthouse from 'lighthouse';
import {launch} from 'chrome-launcher';
import {mkdirSync, writeFileSync} from 'node:fs';

const pasta = 'auditoria';
mkdirSync(pasta, {recursive:true});
const rotas = process.argv.slice(2);
const navegador = await launch({
  chromePath: process.env.CHROME_PATH,
  chromeFlags: ['--headless=new','--disable-background-networking','--no-first-run'],
});
try {
  for (const rota of rotas.length ? rotas : ['inicio','quem-somos','projetos-e-atividades','galeria','apoie','contato','privacidade']) {
    const url = 'http://localhost:4321/' + (rota === 'inicio' ? '' : rota + '/');
    const { lhr, report } = await lighthouse(url, {
      port: navegador.port, output:'html', logLevel:'error',
      onlyCategories:['performance','accessibility','best-practices','seo'],
    });
    const notas = Object.values(lhr.categories).map(c => Math.round(c.score*100));
    const falhas = Object.values(lhr.audits).filter(a=>a.score!==null && a.score < .9).map(a=>[a.id,a.displayValue]);
    console.log(rota,notas, JSON.stringify(falhas));
    writeFileSync(pasta + '/' + rota + '.html', report);
    if (notas.some(n=>n<90)) process.exitCode=1;
  }
} finally { await navegador.kill(); }
