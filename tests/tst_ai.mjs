/* tests IA Horde — géométrie : parseur/validation aiParseGeom (langage pur
   « Élément x y z », une ligne par atome lourd, dans l'ordre envoyé) ;
   rejets : compte faux, élément faux, non-nombre, liaison impossible,
   recouvrement ; acceptation : balle arrondie markdown, tirets */
let agOK=0,agFAIL=0;const agchk=(n,ok)=>{console.log((ok?'  OK  ':'  FAIL')+' '+n);ok?agOK++:agFAIL++};
const hex=()=>{ /* benzène planaire réel : hexagone à 1,39 Å */
const els=['C','C','C','C','C','C'],adj=[1,2,3,4,5].map((_,i)=>new Set([(i+1)%6,(i+5)%6]));
const xyz=[...Array(6)].map((_,i)=>[+(1.39*Math.cos(i*Math.PI/3)).toFixed(3),+(1.39*Math.sin(i*Math.PI/3)).toFixed(3),0]);
return{els,adj,txt:xyz.map((p,i)=>els[i]+' '+p.join(' ')).join('\n')}};
{ /* réponse conforme : benzène hexagonal réel accepté */
const h=hex(),r=aiParseGeom(h.txt,h.els,h.adj);
agchk('benzène planaire (1,39 Å) accepté',!!r&&r.length===6&&Math.abs(r[0][1])<1e-6);
}
{ /* markdown/puces nettoyés : la balle arrondie reste compréhensible */
const h=hex(),txt='```\n'+h.txt.split('\n').map(l=>'- '+l).join('\n')+'\n```';
agchk('clôtures de code et puces nettoyées',!!aiParseGeom(txt,h.els,h.adj));
}
{ /* mauvais compte d'atomes → rejet */
const h=hex();
agchk('mauvais compte d\u2019atomes → rejet',aiParseGeom(h.txt.split('\n').slice(0,5).join('\n'),h.els,h.adj)===null);
}
{ /* ligne d'en-tête parasite (« Voici les coordonnées : ») → compte faux → rejet */
const h=hex(),txt='Voici les coordonnées :\n'+h.txt;
agchk('phrase d\u2019introduction → rejet',aiParseGeom(txt,h.els,h.adj)===null);
}
{ /* mauvais élément (N au lieu de C) → rejet */
const h=hex(),txt=h.txt.replace(/^C /m,'N ');
agchk('mauvais élément → rejet',aiParseGeom(txt,h.els,h.adj)===null);
}
{ /* non-nombre → rejet */
const h=hex(),txt=h.txt.replace(/^C 1\.39 /m,'C x ');
agchk('coordonnée non numérique → rejet',aiParseGeom(txt,h.els,h.adj)===null);
}
{ /* liaison impossible (3,5 Å entre carbones liés) → rejet */
const r=aiParseGeom('C 0 0 0\nC 3.5 0 0',['C','C'],[new Set([1]),new Set([0])]);
agchk('liaison trop longue (3,5 Å) → rejet',r===null);
}
{ /* liaison trop courte (0,3 Å) → rejet */
const r=aiParseGeom('C 0 0 0\nC 0.3 0 0',['C','C'],[new Set([1]),new Set([0])]);
agchk('liaison trop courte (0,3 Å) → rejet',r===null);
}
{ /* recouvrement d'atomes NON liés (0,4 Å) → rejet */
const r=aiParseGeom('C 0 0 0\nC 0.4 0.4 0\nC 5 0 0',['C','C','C'],[new Set(),new Set(),new Set()]);
agchk('atomes non liés superposés → rejet',r===null);
}
{ /* chaîne d'éthane honnête (1,54 Å) acceptée, virgules acceptées */
const r=aiParseGeom('C, 0, 0, 0\nC, 1.54, 0, 0\nH, -0.6, 1.2, 0\nH, -0.6, -1.2, 0',
['C','C','H','H'],[new Set([1]),new Set([0]),new Set(),new Set()]);
agchk('éthane + H, virgules acceptées',!!r&&Math.abs(r[1][0]-1.54)<1e-9);
}
{ /* réponse vide/garbage → rejet */
agchk('vide → rejet',aiParseGeom('',['C'],[new Set()])===null);
agchk('texte quelconque → rejet',aiParseGeom('je ne sais pas',['C'],[new Set()])===null);
}
console.log('');console.log('IA-GÉOM : '+agOK+' OK, '+agFAIL+' FAIL');
if(agFAIL)process.exit(1);
