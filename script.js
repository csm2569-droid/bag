{
const won=n=>n.toLocaleString('ko-KR')+'원';
const shade=(h,f)=>{const n=parseInt(h.slice(1),16);const c=[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(f<0?v*(1+f):v+(255-v)*f))));return '#'+c.map(v=>v.toString(16).padStart(2,'0')).join('')};
const st=(d,c)=>`<path d="${d}" fill="none" stroke="${shade(c,.45)}" stroke-width="1.4" stroke-dasharray="4 3" stroke-linecap="round"/>`;
const bag=(t,c)=>{
  const dk=shade(c,-.28),lt=shade(c,.18),gr='<ellipse cx="100" cy="186" rx="78" ry="7" fill="#000" opacity=".16"/>';
  if(t==='tote')return gr+`<path d="M66 78C66 30 90 24 100 24s34 6 34 54" fill="none" stroke="${dk}" stroke-width="9" stroke-linecap="round"/>
<path d="M36 74h128l12 108H24z" fill="${c}"/><path d="M130 74h34l12 108h-38z" fill="${dk}" opacity=".55"/><path d="M36 74h128l1.5 10H34.5z" fill="${lt}"/>
${st('M42 84h116l10 90H32z',c)}<rect x="88" y="104" width="24" height="16" rx="3" fill="${lt}"/>`;
  if(t==='cross')return gr+`<path d="M44 98C30 40 170 40 156 98" fill="none" stroke="${dk}" stroke-width="6"/>
<rect x="34" y="92" width="132" height="90" rx="22" fill="${c}"/><path d="M130 92h14a22 22 0 0 1 22 22v46a22 22 0 0 1-22 22h-14z" fill="${dk}" opacity=".5"/>
<path d="M34 114a22 22 0 0 1 22-22h88a22 22 0 0 1 22 22v24H34z" fill="${lt}"/>${st('M42 134V116a16 16 0 0 1 16-16h84a16 16 0 0 1 16 16v18',c)}
<rect x="90" y="128" width="20" height="20" rx="4" fill="none" stroke="#d9b36b" stroke-width="4"/>`;
  if(t==='pack')return gr+`<path d="M80 40c0-18 40-18 40 0" fill="none" stroke="${dk}" stroke-width="7"/>
<rect x="46" y="38" width="108" height="144" rx="26" fill="${c}"/><path d="M128 38h0a26 26 0 0 1 26 26v92a26 26 0 0 1-26 26h0z" fill="${dk}" opacity=".5"/>
<path d="M46 64a26 26 0 0 1 26-26h56a26 26 0 0 1 26 26v28c-36 14-72 14-108 0z" fill="${lt}"/>${st('M54 88V66a18 18 0 0 1 18-18h56a18 18 0 0 1 18 18v22',c)}
<rect x="66" y="118" width="68" height="46" rx="10" fill="${dk}" opacity=".35"/>${st('M72 124h56v34H72z',c)}<rect x="94" y="92" width="12" height="20" rx="3" fill="#d9b36b"/>`;
  return gr+`<rect x="22" y="86" width="156" height="92" rx="10" fill="${c}"/><path d="M140 86h28a10 10 0 0 1 10 10v72a10 10 0 0 1-10 10h-28z" fill="${dk}" opacity=".5"/>
<path d="M22 96a10 10 0 0 1 10-10h136a10 10 0 0 1 10 10L100 140z" fill="${lt}"/>${st('M32 98 100 132l68-34',c)}<circle cx="100" cy="134" r="6" fill="#d9b36b"/>`;
};
const colors=[{n:'코냑',c:'#c9763a'},{n:'에스프레소',c:'#4a2c1d'},{n:'올리브',c:'#5d6b3a'},{n:'네이비',c:'#25365f'},{n:'버건디',c:'#7f2533'}];
const items=[
  {n:'데일리 토트',t:'tote',k:'토트',c:'#c9763a',p:189000,d:'A4 수납, 노트북 13인치',b:'베스트'},
  {n:'미니 크로스백',t:'cross',k:'크로스',c:'#5d6b3a',p:129000,d:'휴대폰·지갑 딱 맞는 크기',b:'신상'},
  {n:'워크 백팩',t:'pack',k:'백팩',c:'#4a2c1d',p:259000,d:'노트북 15인치, 패딩 포켓',b:''},
  {n:'엔벨로프 클러치',t:'clutch',k:'클러치',c:'#7f2533',p:98000,d:'자석 잠금, 탈착 스트랩',b:''},
  {n:'라지 쇼퍼',t:'tote',k:'토트',c:'#25365f',p:219000,d:'주말 여행까지 넉넉하게',b:'신상'},
  {n:'새들 크로스백',t:'cross',k:'크로스',c:'#b98a52',p:149000,d:'길이 조절 스트랩',b:''}
];
const steps=[
  {h:'재단',p:'가죽 결과 흠집을 보고 한 장씩 손으로 패턴을 앉힙니다.',s:'<path d="M10 52 52 10" stroke="#d9b36b" stroke-width="5" stroke-linecap="round"/><path d="M8 60h56" stroke="#c9763a" stroke-width="6"/><rect x="40" y="6" width="20" height="10" rx="3" fill="#c9763a" transform="rotate(-45 50 11)"/>'},
  {h:'엣지 마감',p:'단면을 사포질하고 염료를 세 번 올려 매끈하게 닦습니다.',s:'<rect x="8" y="26" width="56" height="20" rx="10" fill="#c9763a"/><path d="M12 46h48" stroke="#4a2c1d" stroke-width="5" stroke-linecap="round"/><circle cx="56" cy="20" r="8" fill="#d9b36b"/>'},
  {h:'새들 스티치',p:'바늘 두 개로 한 땀씩 교차해 꿰맵니다.',s:'<path d="M6 40h60" stroke="#c9763a" stroke-width="12"/><path d="M10 40h52" stroke="#f3e9df" stroke-width="2" stroke-dasharray="5 4"/><path d="M30 10l6 26M44 10l-6 26" stroke="#d9b36b" stroke-width="3" stroke-linecap="round"/>'},
  {h:'검수와 각인',p:'스티치 간격과 버클을 확인하고 원하는 이니셜을 찍습니다.',s:'<path d="M14 14h36l10 10v34H14z" fill="#c9763a"/><path d="M50 14v10h10" fill="#4a2c1d"/><text x="22" y="48" font-size="18" font-weight="800" fill="#f3e9df" font-family="Gothic A1,sans-serif">ML</text>'}
];
const $=id=>document.getElementById(id);
let cart=0,cur=0,cat='전체';
const bump=()=>{cart++;$('cartN').textContent=cart};
const hero=()=>{const k=colors[cur];$('heroBag').innerHTML=bag('tote',k.c);$('pName').textContent='데일리 토트 · '+k.n;
  [...$('sw').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===cur))};
$('sw').innerHTML=colors.map((k,i)=>`<button type="button" style="--c:${k.c}" aria-label="${k.n}" title="${k.n}"></button>`).join('');
$('sw').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cur=[...$('sw').children].indexOf(b);hero()});
$('pPrice').textContent=won(189000);
$('heroAdd').addEventListener('click',()=>{bump();$('heroAdd').textContent='담았어요 ✓';setTimeout(()=>$('heroAdd').textContent='장바구니 담기',1400)});
const cats=['전체','토트','크로스','백팩','클러치'];
$('tabs').innerHTML=cats.map(c=>`<button type="button" aria-pressed="${c===cat}">${c}</button>`).join('');
const render=()=>{const list=items.filter(x=>cat==='전체'||x.k===cat);
  $('grid').innerHTML=list.length?list.map(x=>`<article class="card"><div class="art">${x.b?`<span class="tag">${x.b}</span>`:''}<svg viewBox="0 0 200 200" aria-hidden="true">${bag(x.t,x.c)}</svg></div>
<div class="info"><h3>${x.n}</h3><span class="price">${won(x.p)}</span><p>${x.d}</p><button class="add" type="button" data-n="${x.n}">장바구니 담기</button></div></article>`).join(''):'<p class="empty">이 카테고리의 상품을 준비 중입니다.</p>'};
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=b.textContent;[...$('tabs').children].forEach(x=>x.setAttribute('aria-pressed',x===b));render()});
$('grid').addEventListener('click',e=>{const b=e.target.closest('.add');if(!b||b.classList.contains('done'))return;bump();b.classList.add('done');b.textContent='담았어요 ✓'});
$('steps').innerHTML=steps.map(s=>`<li><svg viewBox="0 0 72 72" aria-hidden="true">${s.s}</svg><div><h3>${s.h}</h3><p>${s.p}</p></div></li>`).join('');
$('cartBtn').addEventListener('click',()=>{$('cartBtn').firstChild.textContent=cart?'담은 상품 ':'장바구니 '});
$('nf').addEventListener('submit',e=>{e.preventDefault();const v=$('email').value.trim();
  $('msg').textContent=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?'구독 신청이 접수되었어요. (예시 페이지라 실제로 발송되지는 않습니다)':'이메일 주소를 다시 확인해 주세요.'});
hero();render();
}
