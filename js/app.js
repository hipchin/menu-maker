
const CONDITIONS = [
  {id:'hypertension', label:'高血圧'},
  {id:'diabetes', label:'糖尿病'},
  {id:'dyslipidemia', label:'脂質異常症'},
  {id:'kidney', label:'腎臓病'},
  {id:'gout', label:'痛風・高尿酸血症'},
  {id:'anemia', label:'貧血'},
  {id:'constipation', label:'便秘がち'},
];

const WANT_INGREDIENTS = ['鶏むね肉','鶏もも肉','豚肉','牛肉','鮭','さば','豆腐・大豆','卵','きのこ','海藻','根菜','葉物野菜'];

// 料理データ: k=kcal(1人分), p/f/c=グラム, ing=材料(2人1食分), avoid=避けたい持病, good=向いている持病, m=食材タグ
// avoid: salt=高血圧, sugar=糖尿病, fat=脂質異常症, protein=腎臓病, purine=痛風
const DB = {
breakfastMain: [
 {n:'焼き鮭と白ごはん',k:420,p:24,f:10,c:58,ing:['甘塩鮭 2切','米 1合'],avoid:['salt','purine'],m:['鮭']},
 {n:'納豆卵かけごはん',k:400,p:18,f:11,c:56,ing:['納豆 2パック','卵 2個','米 1合'],good:['constipation'],m:['卵','豆腐・大豆']},
 {n:'目玉焼きとトースト',k:390,p:14,f:16,c:46,ing:['卵 2個','食パン 2枚'],m:['卵']},
 {n:'豆腐と野菜の味噌汁定食',k:360,p:15,f:8,c:55,ing:['豆腐 1/2丁','味噌 大2','米 1合','小松菜 1/2束'],good:['constipation'],m:['豆腐・大豆','葉物野菜']},
 {n:'オートミール豆乳粥',k:320,p:13,f:9,c:46,ing:['オートミール 80g','豆乳 400ml'],good:['diabetes','constipation','dyslipidemia'],m:['豆腐・大豆']},
 {n:'しらすおろしごはん',k:380,p:17,f:5,c:62,ing:['しらす 40g','大根 1/4本','米 1合'],avoid:['purine','salt'],m:['根菜']},
 {n:'ゆで卵とサラダプレート',k:340,p:16,f:14,c:36,ing:['卵 2個','レタス 1/2玉','トマト 1個','食パン 2枚'],good:['diabetes'],m:['卵','葉物野菜']},
 {n:'きのこ雑炊',k:310,p:11,f:4,c:56,ing:['米 0.8合','しめじ 1袋','卵 1個'],good:['diabetes','constipation'],m:['きのこ','卵']},
 {n:'鮭フレークおにぎりと豚汁',k:430,p:19,f:12,c:58,ing:['鮭フレーク 40g','米 1合','豚こま 80g','ごぼう 1/2本','味噌 大2'],avoid:['salt'],m:['鮭','豚肉','根菜']},
 {n:'ヨーグルトとバナナトースト',k:370,p:12,f:10,c:57,ing:['ヨーグルト 200g','バナナ 2本','食パン 2枚'],good:['constipation']},
],
lunchMain: [
 {n:'鶏むね肉の照り焼き丼',k:560,p:32,f:12,c:76,ing:['鶏むね肉 300g','米 1合','醤油 大2'],m:['鶏むね肉']},
 {n:'豚しゃぶおろしうどん',k:490,p:24,f:12,c:66,ing:['豚しゃぶ用 200g','うどん 2玉','大根 1/3本'],m:['豚肉','根菜']},
 {n:'鮭ときのこの和風パスタ',k:540,p:26,f:14,c:72,ing:['生鮭 2切','しめじ 1袋','パスタ 200g'],m:['鮭','きのこ']},
 {n:'野菜たっぷり焼きそば',k:520,p:18,f:16,c:74,ing:['中華麺 2玉','豚こま 120g','キャベツ 1/4玉','にんじん 1/2本'],avoid:['salt'],m:['豚肉','根菜']},
 {n:'豆腐ハンバーグ定食',k:500,p:26,f:16,c:60,ing:['鶏ひき肉 200g','豆腐 1/2丁','米 1合'],good:['dyslipidemia'],m:['豆腐・大豆']},
 {n:'さばの塩焼き定食',k:530,p:28,f:20,c:56,ing:['さば 2切','米 1合','大根 1/4本'],avoid:['purine'],good:['dyslipidemia'],m:['さば']},
 {n:'親子丼',k:560,p:28,f:14,c:76,ing:['鶏もも肉 200g','卵 3個','玉ねぎ 1個','米 1合'],m:['鶏もも肉','卵']},
 {n:'ミネストローネとパン',k:430,p:14,f:12,c:62,ing:['トマト缶 1缶','キャベツ 1/4玉','にんじん 1本','ベーコン 40g','パン 2個'],good:['constipation','hypertension'],m:['根菜']},
 {n:'牛肉と野菜のビビンバ風丼',k:580,p:26,f:18,c:76,ing:['牛こま 200g','ほうれん草 1束','もやし 1袋','米 1合'],good:['anemia'],m:['牛肉','葉物野菜']},
 {n:'冷やし豆腐そば',k:440,p:20,f:8,c:68,ing:['そば 2束','豆腐 1/2丁','オクラ 6本'],good:['diabetes','hypertension'],m:['豆腐・大豆']},
 {n:'卵とわかめの中華スープ麺',k:460,p:18,f:12,c:66,ing:['中華麺 2玉','卵 2個','わかめ 10g'],avoid:['salt'],m:['卵','海藻']},
 {n:'鶏そぼろ三色丼',k:540,p:28,f:13,c:74,ing:['鶏ひき肉 200g','卵 2個','いんげん 10本','米 1合'],m:['卵']},
 {n:'きのこの炊き込みごはん定食',k:470,p:14,f:7,c:84,ing:['米 1合','しめじ 1袋','まいたけ 1袋','油揚げ 1枚'],good:['diabetes','constipation'],m:['きのこ']},
 {n:'ツナと大根のさっぱりパスタ',k:510,p:22,f:13,c:72,ing:['ツナ缶 2缶','大根 1/4本','パスタ 200g'],m:['根菜']},
],
dinnerMain: [
 {n:'鶏むね肉の塩麹焼き',k:320,p:34,f:10,c:16,ing:['鶏むね肉 300g','塩麹 大2','ピーマン 3個'],good:['diabetes','dyslipidemia'],m:['鶏むね肉']},
 {n:'豚肉と根菜の煮物',k:380,p:22,f:16,c:32,ing:['豚こま 200g','大根 1/3本','にんじん 1本','こんにゃく 1枚'],good:['constipation'],m:['豚肉','根菜']},
 {n:'鮭のホイル焼き',k:300,p:26,f:14,c:12,ing:['生鮭 2切','玉ねぎ 1個','しめじ 1袋','バター 10g'],good:['diabetes','hypertension'],m:['鮭','きのこ']},
 {n:'さばの味噌煮',k:400,p:26,f:22,c:18,ing:['さば 2切','味噌 大2','生姜 1片'],avoid:['salt','purine'],good:['dyslipidemia'],m:['さば']},
 {n:'肉豆腐',k:420,p:28,f:20,c:22,ing:['牛こま 200g','豆腐 1丁','長ねぎ 1本'],good:['anemia'],m:['牛肉','豆腐・大豆']},
 {n:'鶏もも肉と野菜のグリル',k:430,p:28,f:24,c:18,ing:['鶏もも肉 300g','かぼちゃ 1/8個','ズッキーニ 1本'],m:['鶏もも肉']},
 {n:'麻婆豆腐(控えめ辛さ)',k:390,p:24,f:20,c:24,ing:['豆腐 1丁','豚ひき肉 150g','長ねぎ 1本'],avoid:['salt'],m:['豆腐・大豆','豚肉']},
 {n:'たらと野菜の蒸し鍋',k:280,p:24,f:6,c:24,ing:['たら 2切','白菜 1/4玉','きのこ 1袋','豆腐 1/2丁'],good:['diabetes','hypertension','dyslipidemia'],m:['きのこ','豆腐・大豆']},
 {n:'豚の生姜焼き',k:440,p:26,f:24,c:22,ing:['豚ロース 250g','玉ねぎ 1個','生姜 1片','キャベツ 1/4玉'],m:['豚肉']},
 {n:'鶏団子と白菜のスープ煮',k:340,p:24,f:14,c:22,ing:['鶏ひき肉 250g','白菜 1/4玉','春雨 40g'],good:['hypertension','diabetes']},
 {n:'牛肉とごぼうのしぐれ煮',k:410,p:24,f:18,c:30,ing:['牛こま 200g','ごぼう 1本','生姜 1片'],avoid:['sugar'],good:['anemia','constipation'],m:['牛肉','根菜']},
 {n:'鮭と小松菜のバター醤油炒め',k:350,p:27,f:17,c:14,ing:['生鮭 2切','小松菜 1束','バター 10g'],good:['anemia'],m:['鮭','葉物野菜']},
 {n:'豆腐と卵のふわとろ炒め',k:330,p:22,f:18,c:16,ing:['豆腐 1丁','卵 3個','にら 1束'],good:['kidney'],m:['豆腐・大豆','卵']},
 {n:'鶏むね肉のトマト煮',k:360,p:32,f:10,c:26,ing:['鶏むね肉 300g','トマト缶 1缶','玉ねぎ 1個'],good:['dyslipidemia','hypertension'],m:['鶏むね肉']},
 {n:'豚肉ときのこの塩炒め',k:370,p:24,f:20,c:16,ing:['豚こま 200g','エリンギ 1袋','まいたけ 1袋'],good:['diabetes'],m:['豚肉','きのこ']},
 {n:'かれいの煮付け',k:290,p:26,f:6,c:22,ing:['かれい 2切','生姜 1片','長ねぎ 1本'],avoid:['salt'],good:['dyslipidemia','diabetes']},
],
side: [
 {n:'ほうれん草のおひたし',k:25,p:2,f:0,c:4,ing:['ほうれん草 1束'],good:['anemia','hypertension'],m:['葉物野菜']},
 {n:'きんぴらごぼう',k:80,p:1,f:3,c:12,ing:['ごぼう 1/2本','にんじん 1/2本'],good:['constipation'],m:['根菜']},
 {n:'冷奴',k:70,p:6,f:4,c:2,ing:['豆腐 1/2丁'],good:['kidney','dyslipidemia'],m:['豆腐・大豆']},
 {n:'わかめときゅうりの酢の物',k:30,p:1,f:0,c:6,ing:['わかめ 10g','きゅうり 1本'],good:['hypertension','diabetes'],m:['海藻']},
 {n:'ひじきの煮物',k:75,p:3,f:3,c:10,ing:['乾燥ひじき 15g','にんじん 1/2本','油揚げ 1枚'],good:['anemia','constipation'],m:['海藻']},
 {n:'トマトとオクラのサラダ',k:40,p:2,f:1,c:8,ing:['トマト 1個','オクラ 6本'],good:['constipation']},
 {n:'かぼちゃの煮物',k:90,p:2,f:0,c:21,ing:['かぼちゃ 1/6個'],avoid:['sugar'],m:['根菜']},
 {n:'小松菜としめじの和え物',k:35,p:3,f:1,c:5,ing:['小松菜 1/2束','しめじ 1/2袋'],good:['anemia'],m:['葉物野菜','きのこ']},
 {n:'切り干し大根の煮物',k:70,p:2,f:2,c:12,ing:['切り干し大根 30g','にんじん 1/2本'],good:['constipation'],m:['根菜']},
 {n:'ブロッコリーのごま和え',k:55,p:4,f:3,c:6,ing:['ブロッコリー 1/2株','すりごま 大1'],good:['diabetes']},
 {n:'もやしのナムル',k:45,p:2,f:3,c:4,ing:['もやし 1袋','ごま油 小1'],good:['hypertension']},
 {n:'白菜の浅漬け(減塩)',k:15,p:1,f:0,c:3,ing:['白菜 1/8玉'],avoid:['salt']},
 {n:'アボカドとトマトのサラダ',k:110,p:2,f:9,c:7,ing:['アボカド 1個','トマト 1個'],avoid:['fat'],good:['constipation']},
 {n:'茶碗蒸し',k:80,p:7,f:4,c:4,ing:['卵 2個','かまぼこ 4切','しいたけ 2枚'],m:['卵','きのこ']},
],
soup: [
 {n:'豆腐とわかめの味噌汁',k:50,p:4,f:2,c:5,ing:['豆腐 1/4丁','わかめ 5g','味噌 大1.5'],avoid:['salt'],m:['豆腐・大豆','海藻']},
 {n:'きのこの味噌汁',k:40,p:3,f:1,c:6,ing:['しめじ 1/2袋','味噌 大1.5'],avoid:['salt'],good:['constipation'],m:['きのこ']},
 {n:'野菜たっぷりコンソメスープ',k:55,p:2,f:1,c:10,ing:['キャベツ 1/8玉','にんじん 1/2本','玉ねぎ 1/2個'],good:['hypertension'],m:['根菜']},
 {n:'かき玉スープ',k:60,p:5,f:3,c:4,ing:['卵 1個','長ねぎ 1/2本'],m:['卵']},
 {n:'大根と油揚げの味噌汁',k:55,p:3,f:2,c:7,ing:['大根 1/6本','油揚げ 1/2枚','味噌 大1.5'],avoid:['salt'],m:['根菜']},
 {n:'トマトと卵のスープ',k:65,p:5,f:3,c:6,ing:['トマト 1個','卵 1個'],good:['hypertension'],m:['卵']},
],
};

// 各料理オブジェクトに出典カテゴリを付与しておく（個別「嫌い」登録後の再抽選で、
// どのDBカテゴリから代わりを選べばよいか判定するために使う）
Object.keys(DB).forEach(cat=>{ DB[cat].forEach(d=>{ d._src = cat; }); });

const COND_AVOID = {
  hypertension:['salt'],
  diabetes:['sugar'],
  dyslipidemia:['fat'],
  kidney:['protein'],
  gout:['purine'],
};

const COND_NOTE = {
  hypertension:'塩分ひかえめの味付けを意識',
  diabetes:'糖質はゆるやかに、野菜を先に',
  dyslipidemia:'脂質をおさえて魚や大豆中心に',
  kidney:'たんぱく質は摂りすぎない範囲で',
  gout:'プリン体の多い食材は控えめに',
  anemia:'鉄分のとれる食材を意識して',
  constipation:'食物繊維と水分をしっかりと',
};

function buildChips(groupId, items){
  const el = document.getElementById(groupId);
  el.innerHTML = items.map(c => `
    <label class="chip">
      <input type="checkbox" value="${c.label || c}">${c.label || c}
    </label>
  `).join('');
  el.querySelectorAll('.chip').forEach(chip=>{
    const input = chip.querySelector('input');
    input.addEventListener('change', ()=>{
      chip.classList.toggle('checked', input.checked);
    });
  });
}
buildChips('condGroupA', CONDITIONS);
buildChips('condGroupB', CONDITIONS);
buildChips('wantGroup', WANT_INGREDIENTS);
buildChips('dislikeGroup', WANT_INGREDIENTS);

function getChecked(groupId){
  return Array.from(document.getElementById(groupId).querySelectorAll('input:checked')).map(i=>i.value);
}

function calcBmi(w,h){ return w / ((h/100)*(h/100)); }
function calcBmr(w,h,age,sex){
  const base = 10*w + 6.25*h - 5*age;
  return sex === 'male' ? base + 5 : base - 161;
}

function readPerson(suffix){
  return {
    label: document.getElementById('label'+suffix).value.trim() || (suffix==='A'?'ひとり目':'ふたり目'),
    height: parseFloat(document.getElementById('height'+suffix).value),
    weight: parseFloat(document.getElementById('weight'+suffix).value),
    age: parseFloat(document.getElementById('age'+suffix).value),
    sex: document.getElementById('sex'+suffix).value,
    activity: parseFloat(document.getElementById('activity'+suffix).value),
    conditions: getChecked('condGroup'+suffix),
  };
}

function updateReadout(){
  const a = readPerson('A');
  const b = readPerson('B');
  const bmiA = calcBmi(a.weight, a.height);
  const bmiB = calcBmi(b.weight, b.height);
  const tdeeA = calcBmr(a.weight,a.height,a.age,a.sex) * a.activity;
  const tdeeB = calcBmr(b.weight,b.height,b.age,b.sex) * b.activity;

  document.getElementById('readoutNameA').textContent = a.label;
  document.getElementById('readoutNameB').textContent = b.label;
  document.getElementById('scaleLabelA').textContent = a.label;
  document.getElementById('scaleLabelB').textContent = b.label;
  document.getElementById('readoutBmiA').textContent = bmiA.toFixed(1);
  document.getElementById('readoutBmiB').textContent = bmiB.toFixed(1);
  document.getElementById('readoutTdeeA').textContent = Math.round(tdeeA);
  document.getElementById('readoutTdeeB').textContent = Math.round(tdeeB);

  const diff = tdeeB - tdeeA;
  const deg = Math.max(-16, Math.min(16, diff/25));
  document.getElementById('beamGroup').style.transform = `rotate(${deg}deg)`;

  return {a, b, tdeeA, tdeeB};
}

['heightA','weightA','ageA','sexA','activityA','heightB','weightB','ageB','sexB','activityB'].forEach(id=>{
  document.getElementById(id).addEventListener('input', updateReadout);
  document.getElementById(id).addEventListener('change', updateReadout);
});
updateReadout();

const DAYS = ['月','火','水','木','金','土','日'];
let weekData = null;
let activeDay = 0;
let shoppingData = null;
const shoppingChecked = new Set();
// 個別に「嫌い」を選んだ料理名（カテゴリ横断で保持し、再生成後も除外し続ける）
const dislikedDishNames = new Set();

function parseDislikeKeywords(){
  const raw = document.getElementById('dislikeKeywords')?.value || '';
  return raw.split(/[,、，\s]+/).map(s=>s.trim()).filter(Boolean);
}

function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

function labelsToCondIds(labels){
  return labels.map(l => CONDITIONS.find(c=>c.label===l)?.id).filter(Boolean);
}

function filterDishes(list, condIds, wants, dislikeTags=[], dislikeKeywords=[]){
  const avoidTags = new Set();
  condIds.forEach(id => (COND_AVOID[id]||[]).forEach(t=>avoidTags.add(t)));

  let ok = list.filter(d => !(d.avoid||[]).some(t=>avoidTags.has(t)));
  if(condIds.includes('kidney')){
    const kOk = ok.filter(d => d.p <= 30);
    if(kOk.length) ok = kOk;
  }
  if(ok.length === 0) ok = list.slice();

  // 嫌いな食材タグでの除外。全滅する場合は健康条件を優先し、除外は無視する。
  if(dislikeTags.length){
    const tagOk = ok.filter(d => !(d.m||[]).some(t=>dislikeTags.includes(t)));
    if(tagOk.length) ok = tagOk;
  }
  // 自由入力の苦手キーワードでの除外（材料名・料理名の部分一致）
  if(dislikeKeywords.length){
    const kwOk = ok.filter(d => !dislikeKeywords.some(kw =>
      d.n.includes(kw) || (d.ing||[]).some(ing=>ing.includes(kw))
    ));
    if(kwOk.length) ok = kwOk;
  }
  // 個別に「嫌い」登録した料理名での除外
  if(dislikedDishNames.size){
    const nameOk = ok.filter(d => !dislikedDishNames.has(d.n));
    if(nameOk.length) ok = nameOk;
  }

  const score = d => {
    let s = Math.random();
    if(wants.length && (d.m||[]).some(t=>wants.includes(t))) s += 2;
    if((d.good||[]).some(g=>condIds.includes(g))) s += 1;
    return s;
  };
  return ok.map(d=>({d, s:score(d)})).sort((x,y)=>y.s-x.s).map(x=>x.d);
}

function pick7(sorted){
  const top = sorted.slice(0, Math.min(sorted.length, 10));
  const rest = sorted.slice(10);
  const pool = shuffle(top).concat(shuffle(rest));
  const out = [];
  for(const d of pool){
    if(out.length >= 7) break;
    if(!out.includes(d)) out.push(d);
  }
  while(out.length < 7) out.push(pool[out.length % pool.length]);
  return out;
}

function pickSides(condIds, wants, usedNames, count, dislikeTags=[], dislikeKeywords=[]){
  const sorted = filterDishes(DB.side, condIds, wants, dislikeTags, dislikeKeywords).filter(d=>!usedNames.has(d.n));
  const src = sorted.length >= count ? sorted : filterDishes(DB.side, condIds, wants, dislikeTags, dislikeKeywords);
  return src.slice(0, count);
}

function generatePlan(){
  const {a, b} = updateReadout();
  const condIds = Array.from(new Set([...labelsToCondIds(a.conditions), ...labelsToCondIds(b.conditions)]));
  const wants = getChecked('wantGroup');
  const dislikeTags = getChecked('dislikeGroup');
  const dislikeKeywords = parseDislikeKeywords();

  const bMains = pick7(filterDishes(DB.breakfastMain, condIds, wants, dislikeTags, dislikeKeywords));
  const lMains = pick7(filterDishes(DB.lunchMain, condIds, wants, dislikeTags, dislikeKeywords));
  const dMains = pick7(filterDishes(DB.dinnerMain, condIds, wants, dislikeTags, dislikeKeywords));
  const soups = shuffle(filterDishes(DB.soup, condIds, wants, dislikeTags, dislikeKeywords));

  const week = [];
  const recentSides = new Set();

  for(let i=0;i<7;i++){
    if(i % 3 === 0) recentSides.clear();

    const bSide = pickSides(condIds, wants, recentSides, 1, dislikeTags, dislikeKeywords);
    bSide.forEach(s=>recentSides.add(s.n));
    const lSide = pickSides(condIds, wants, recentSides, 1, dislikeTags, dislikeKeywords);
    lSide.forEach(s=>recentSides.add(s.n));
    const dSides = pickSides(condIds, wants, recentSides, 1, dislikeTags, dislikeKeywords);
    dSides.forEach(s=>recentSides.add(s.n));
    const soup = soups[i % soups.length];

    const meals = {
      '朝': {main:bMains[i], sides:bSide},
      '昼': {main:lMains[i], sides:lSide},
      '夜': {main:dMains[i], sides:[...dSides, soup]},
    };

    let p=0,f=0,c=0,dayNotes=[];
    Object.values(meals).forEach(m=>{
      p += m.main.p; f += m.main.f; c += m.main.c;
      m.sides.forEach(s=>{p+=s.p; f+=s.f; c+=s.c;});
    });

    const noteConds = condIds.length ? condIds : [];
    const note = noteConds.length
      ? COND_NOTE[noteConds[i % noteConds.length]]
      : '主食・主菜・副菜のそろった一日';

    week.push({
      day: DAYS[i],
      note,
      pfc:{p:Math.round(p), f:Math.round(f), c:Math.round(c)},
      meals,
    });
  }

  const summaryParts = condIds.map(id=>COND_NOTE[id]).filter(Boolean);
  const summary = summaryParts.length
    ? summaryParts.join('。') + '。魚・大豆・野菜をバランスよく取り入れた一週間です。'
    : '主食・主菜・副菜をそろえ、魚・肉・大豆をバランスよく回した一週間です。';

  weekData = {week, summary};
  activeDay = 0;
  shoppingData = null;
  shoppingChecked.clear();
  document.getElementById('resultSection').style.display = 'block';
  renderResults();
  document.getElementById('resultSection').scrollIntoView({behavior:'smooth'});
}

function mealKcal(m){
  return m.main.k + m.sides.reduce((s,x)=>s+x.k,0);
}

function recomputeDayPfc(day){
  let p=0,f=0,c=0;
  Object.values(day.meals).forEach(m=>{
    p += m.main.p; f += m.main.f; c += m.main.c;
    m.sides.forEach(s=>{p+=s.p; f+=s.f; c+=s.c;});
  });
  day.pfc = {p:Math.round(p), f:Math.round(f), c:Math.round(c)};
}

function dishNamesInDay(day, exceptDish){
  const names = new Set();
  Object.values(day.meals).forEach(m=>{
    if(m.main !== exceptDish) names.add(m.main.n);
    m.sides.forEach(s=>{ if(s !== exceptDish) names.add(s.n); });
  });
  return names;
}

// 「嫌い」が押された料理を除外リストに登録し、同じ枠を別候補に差し替える。
function dislikeAndReroll(dayIdx, mealKey, slot, sideIdx){
  if(!weekData) return;
  const day = weekData.week[dayIdx];
  const meal = day.meals[mealKey];
  const target = slot === 'main' ? meal.main : meal.sides[sideIdx];
  if(!target) return;

  dislikedDishNames.add(target.n);

  const {a, b} = updateReadout();
  const condIds = Array.from(new Set([...labelsToCondIds(a.conditions), ...labelsToCondIds(b.conditions)]));
  const wants = getChecked('wantGroup');
  const dislikeTags = getChecked('dislikeGroup');
  const dislikeKeywords = parseDislikeKeywords();

  const srcList = DB[target._src] || DB.side;
  const usedNames = dishNamesInDay(day, target);
  const candidates = filterDishes(srcList, condIds, wants, dislikeTags, dislikeKeywords)
    .filter(d => !usedNames.has(d.n));
  const replacement = candidates[0] || filterDishes(srcList, condIds, wants, dislikeTags, dislikeKeywords)[0];
  if(!replacement){ setStatus('これ以上の候補がなく、差し替えできませんでした。'); return; }

  if(slot === 'main') meal.main = replacement;
  else meal.sides[sideIdx] = replacement;

  recomputeDayPfc(day);
  scheduleSave();
  renderResults();
  setStatus(`「${target.n}」を苦手リストに登録し、「${replacement.n}」に差し替えました。`);
}

function renderShoppingBlock(){
  let inner = '';
  if(shoppingData){
    inner = `<div class="shopping-categories">${
      shoppingData.map(cat => `
        <div class="shopping-cat">
          <div class="cat-name">${cat.name}</div>
          ${cat.items.map(item=>{
            const key = cat.name + '|' + item;
            const checked = shoppingChecked.has(key);
            return `
              <label class="shopping-item ${checked?'checked':''}" data-key="${key.replace(/"/g,'&quot;')}">
                <input type="checkbox" ${checked?'checked':''}>
                <span>${item}</span>
              </label>
            `;
          }).join('')}
        </div>
      `).join('')
    }</div>`;
  }
  return `
    <div class="shopping-block">
      <div class="shopping-head">
        <h3>1週間の買い物リスト</h3>
        <button class="secondary-btn" id="shoppingBtn">${shoppingData ? '作り直す' : '買い物リストを作る'}</button>
      </div>
      ${inner}
    </div>
  `;
}

function categorize(name){
  const veg = ['キャベツ','にんじん','大根','玉ねぎ','ごぼう','小松菜','ほうれん草','白菜','トマト','きゅうり','レタス','ピーマン','オクラ','もやし','長ねぎ','にら','ブロッコリー','かぼちゃ','ズッキーニ','アボカド','いんげん','生姜','バナナ'];
  const meatFish = ['鶏','豚','牛','鮭','さば','たら','かれい','しらす','ツナ','ベーコン','ひき肉','かまぼこ'];
  const soyEgg = ['豆腐','納豆','卵','油揚げ','豆乳','こんにゃく','ヨーグルト'];
  const staple = ['米','パン','うどん','そば','パスタ','中華麺','オートミール','春雨'];
  const mush = ['しめじ','まいたけ','エリンギ','しいたけ','きのこ'];
  const sea = ['わかめ','ひじき','切り干し大根'];
  if(meatFish.some(k=>name.includes(k))) return '肉・魚';
  if(soyEgg.some(k=>name.includes(k))) return '卵・豆腐・乳製品';
  if(mush.some(k=>name.includes(k))) return 'きのこ';
  if(sea.some(k=>name.includes(k))) return '海藻・乾物';
  if(staple.some(k=>name.includes(k))) return '米・麺・パン';
  if(veg.some(k=>name.includes(k))) return '野菜・果物';
  return '調味料・その他';
}

function generateShoppingList(){
  if(!weekData) return;
  const counts = new Map();
  weekData.week.forEach(day=>{
    Object.values(day.meals).forEach(m=>{
      [m.main, ...m.sides].forEach(dish=>{
        (dish.ing||[]).forEach(ingStr=>{
          const name = ingStr.split(' ')[0];
          const qty = ingStr.split(' ').slice(1).join(' ');
          if(!counts.has(name)) counts.set(name, []);
          counts.get(name).push(qty || '適量');
        });
      });
    });
  });

  const catMap = new Map();
  counts.forEach((qtys, name)=>{
    const cat = categorize(name);
    if(!catMap.has(cat)) catMap.set(cat, []);
    const label = qtys.length > 1
      ? `${name}（${qtys[0]} ×${qtys.length}回分）`
      : `${name} ${qtys[0]}`;
    catMap.get(cat).push(label);
  });

  const order = ['野菜・果物','肉・魚','卵・豆腐・乳製品','きのこ','海藻・乾物','米・麺・パン','調味料・その他'];
  shoppingData = order
    .filter(c=>catMap.has(c))
    .map(c=>({name:c, items:catMap.get(c).sort()}));
  shoppingChecked.clear();
  renderResults();
}

function renderResults(){
  const inner = document.getElementById('resultInner');
  if(!weekData){ inner.innerHTML=''; return; }

  const tabs = DAYS.map((d,i)=>`
    <button class="day-tab ${i===activeDay?'active':''}" data-idx="${i}">${d}</button>
  `).join('');

  const day = weekData.week[activeDay];
  const mealOrder = [['朝','朝食'],['昼','昼食'],['夜','夕食']];

  const meals = mealOrder.map(([key,jp])=>{
    const m = day.meals[key];
    const sides = m.sides.map((s,idx)=>`
      <li>
        <span>${s.n}</span>
        <button type="button" class="dislike-mini" data-meal="${key}" data-slot="side" data-idx="${idx}" title="この一品は苦手">苦手</button>
      </li>
    `).join('');
    return `
      <div class="meal-card">
        <div class="meal-time">${jp}</div>
        <div class="meal-main-row">
          <div class="meal-name">${m.main.n}</div>
          <button type="button" class="dislike-btn" data-meal="${key}" data-slot="main" title="この料理は苦手">苦手</button>
        </div>
        ${sides ? `<ul class="meal-sides">${sides}</ul>` : ''}
        <div class="meal-kcal">${mealKcal(m)}<span>kcal</span></div>
      </div>
    `;
  }).join('');

  const pfc = day.pfc; // 既存料理DBは1人分
  const pfcTwo = {p:pfc.p*2, f:pfc.f*2, c:pfc.c*2};
  const targets = readPfcTargets();
  const pCal = pfc.p * 4, fCal = pfc.f * 9, cCal = pfc.c * 4;
  const totalCal = pCal + fCal + cCal || 1;
  const pPct = Math.round(pCal / totalCal * 100);
  const fPct = Math.round(fCal / totalCal * 100);
  const cPct = Math.max(0, 100 - pPct - fPct);

  const pfcHtml = `
    <div class="pfc-block">
      <div class="pfc-bar">
        <div class="seg-p" style="width:${pPct}%"></div>
        <div class="seg-f" style="width:${fPct}%"></div>
        <div class="seg-c" style="width:${cPct}%"></div>
      </div>
      <div class="pfc-legend">
        <span><span class="dot p"></span>たんぱく質 <b>${pfcTwo.p}g</b>(${pPct}%)</span>
        <span><span class="dot f"></span>脂質 <b>${pfcTwo.f}g</b>(${fPct}%)</span>
        <span><span class="dot c"></span>炭水化物 <b>${pfcTwo.c}g</b>(${cPct}%)</span>
      </div>
      <div class="pfc-target-note">2人分の合計。1人分は P ${pfc.p}g / F ${pfc.f}g / C ${pfc.c}g。${formatTargetComparison(pfcTwo, targets)}</div>
    </div>
  `;

  inner.innerHTML = `
    <div class="tab-strip">${tabs}</div>
    <div class="day-note">${day.note || ''}</div>
    ${pfcHtml}
    <div class="meal-grid">${meals}</div>
    <div class="summary-box"><b>一週間のポイント：</b>${weekData.summary || ''}</div>
    ${renderShoppingBlock()}
  `;

  inner.querySelectorAll('.day-tab').forEach(tab=>{
    tab.addEventListener('click', ()=>{
      activeDay = parseInt(tab.dataset.idx,10);
      renderResults();
    });
  });

  inner.querySelectorAll('.dislike-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      dislikeAndReroll(activeDay, btn.dataset.meal, 'main');
    });
  });
  inner.querySelectorAll('.dislike-mini').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      dislikeAndReroll(activeDay, btn.dataset.meal, 'side', parseInt(btn.dataset.idx,10));
    });
  });

  const shoppingBtn = inner.querySelector('#shoppingBtn');
  if(shoppingBtn){
    shoppingBtn.addEventListener('click', generateShoppingList);
  }
  inner.querySelectorAll('.shopping-item').forEach(item=>{
    item.addEventListener('click', (e)=>{
      if(e.target.tagName !== 'INPUT'){ e.preventDefault(); }
      const key = item.dataset.key;
      if(shoppingChecked.has(key)){ shoppingChecked.delete(key); }
      else{ shoppingChecked.add(key); }
      item.classList.toggle('checked');
      item.querySelector('input').checked = shoppingChecked.has(key);
    });
  });
}

document.getElementById('submitBtn').addEventListener('click', generatePlan);


// ---------- 永続化（IndexedDB: 単一スナップショットのみ） ----------
const DB_NAME = 'futariMealPlannerDB';
const DB_VERSION = 1;
const STORE_NAME = 'appState';
const STATE_KEY = 'current';
let saveTimer = null;

function openAppDb(){
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open(DB_NAME,DB_VERSION);
    req.onupgradeneeded=()=>{
      const db=req.result;
      if(!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
    };
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error);
  });
}

async function saveStateNow(){
  const state=collectState();
  const db=await openAppDb();
  await new Promise((resolve,reject)=>{
    const tx=db.transaction(STORE_NAME,'readwrite');
    tx.objectStore(STORE_NAME).put(state,STATE_KEY);
    tx.oncomplete=resolve; tx.onerror=()=>reject(tx.error);
  });
  db.close();
}

function scheduleSave(){
  clearTimeout(saveTimer);
  saveTimer=setTimeout(()=>saveStateNow().catch(console.error),250);
}

async function loadState(){
  const db=await openAppDb();
  const state=await new Promise((resolve,reject)=>{
    const tx=db.transaction(STORE_NAME,'readonly');
    const req=tx.objectStore(STORE_NAME).get(STATE_KEY);
    req.onsuccess=()=>resolve(req.result||null); req.onerror=()=>reject(req.error);
  });
  db.close();
  return state;
}

function checkedValues(groupId){
  return Array.from(document.querySelectorAll(`#${groupId} input:checked`)).map(x=>x.value);
}
function setCheckedValues(groupId, values=[]){
  document.querySelectorAll(`#${groupId} .chip`).forEach(chip=>{
    const input=chip.querySelector('input');
    input.checked=values.includes(input.value);
    chip.classList.toggle('checked',input.checked);
  });
}
function collectState(){
  const fields=['labelA','heightA','weightA','ageA','sexA','activityA','labelB','heightB','weightB','ageB','sexB','activityB','targetP','targetF','targetC','dislikeKeywords'];
  const values={}; fields.forEach(id=>values[id]=document.getElementById(id)?.value ?? '');
  return {
    schemaVersion:1,
    savedAt:new Date().toISOString(),
    values,
    conditionsA:checkedValues('condGroupA'),
    conditionsB:checkedValues('condGroupB'),
    wants:checkedValues('wantGroup'),
    dislikes:checkedValues('dislikeGroup'),
    dislikedNames:Array.from(dislikedDishNames),
    weekData,
    activeDay,
    shoppingData,
    shoppingChecked:Array.from(shoppingChecked),
  };
}
function applyState(state){
  if(!state || state.schemaVersion!==1) throw new Error('対応していないバックアップ形式です。');
  Object.entries(state.values||{}).forEach(([id,value])=>{const el=document.getElementById(id); if(el) el.value=value;});
  setCheckedValues('condGroupA',state.conditionsA);
  setCheckedValues('condGroupB',state.conditionsB);
  setCheckedValues('wantGroup',state.wants);
  setCheckedValues('dislikeGroup',state.dislikes);
  dislikedDishNames.clear(); (state.dislikedNames||[]).forEach(n=>dislikedDishNames.add(n));
  weekData=state.weekData||null;
  activeDay=Number.isInteger(state.activeDay)?state.activeDay:0;
  shoppingData=state.shoppingData||null;
  shoppingChecked.clear(); (state.shoppingChecked||[]).forEach(x=>shoppingChecked.add(x));
  updatePfcPerPerson(); updateReadout();
  if(weekData){document.getElementById('resultSection').style.display='block';renderResults();}
}

function setStatus(message){document.getElementById('statusMsg').textContent=message;}
function readPfcTargets(){
  const read=id=>{const n=Number(document.getElementById(id)?.value);return Number.isFinite(n)&&n>0?n:null;};
  return {p:read('targetP'),f:read('targetF'),c:read('targetC')};
}
function updatePfcPerPerson(){
  [['targetP','targetPPer'],['targetF','targetFPer'],['targetC','targetCPer']].forEach(([inputId,outId])=>{
    const n=Number(document.getElementById(inputId).value);
    document.getElementById(outId).textContent=Number.isFinite(n)&&n>0?`1人分：${(n/2).toFixed(n%2?1:0)}g`:'1人分：未設定';
  });
}
function formatTargetComparison(actual,target){
  const rows=[['P','p'],['F','f'],['C','c']].filter(([,k])=>target[k]);
  if(!rows.length) return '目標値は未設定です。';
  return '目標との差：'+rows.map(([label,k])=>`${label} ${actual[k]-target[k]>=0?'+':''}${Math.round(actual[k]-target[k])}g`).join(' / ')+'。';
}

['targetP','targetF','targetC'].forEach(id=>document.getElementById(id).addEventListener('input',()=>{updatePfcPerPerson();scheduleSave();if(weekData)renderResults();}));
document.querySelectorAll('input,select').forEach(el=>{if(el.id!=='restoreFile') el.addEventListener('change',scheduleSave);});
document.querySelectorAll('.chip-group').forEach(el=>el.addEventListener('change',scheduleSave));
document.getElementById('submitBtn').addEventListener('click',()=>setTimeout(scheduleSave,0));

// JSONバックアップ / 復元
document.getElementById('backupBtn').addEventListener('click',async()=>{
  const state=collectState();
  const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob);
  a.download=`futari-meal-planner-backup-${new Date().toISOString().slice(0,10)}.json`;
  a.click(); URL.revokeObjectURL(a.href); setStatus('JSONバックアップを保存しました。');
});
document.getElementById('restoreBtn').addEventListener('click',()=>document.getElementById('restoreFile').click());
document.getElementById('resetDislikesBtn').addEventListener('click',()=>{
  dislikedDishNames.clear();
  scheduleSave();
  setStatus('個別に登録した「苦手」料理をリセットしました。');
});
document.getElementById('restoreFile').addEventListener('change',async e=>{
  const file=e.target.files?.[0]; if(!file)return;
  try{const state=JSON.parse(await file.text());applyState(state);await saveStateNow();setStatus('バックアップを復元しました。');}
  catch(err){setStatus(`復元できませんでした：${err.message}`);} finally{e.target.value='';}
});

// ---------- PWA / 更新 ----------
let swRegistration=null;
if('serviceWorker' in navigator){
  window.addEventListener('load',async()=>{
    try{
      swRegistration=await navigator.serviceWorker.register('./service-worker.js');
      swRegistration.addEventListener('updatefound',()=>{
        const worker=swRegistration.installing;
        worker?.addEventListener('statechange',()=>{if(worker.state==='installed'&&navigator.serviceWorker.controller)setStatus('新しい版があります。「最新版へ更新」を押してください。');});
      });
    }catch(err){console.error('Service Worker registration failed',err);}
  });
}
navigator.serviceWorker?.addEventListener('controllerchange',()=>location.reload());
document.getElementById('updateBtn').addEventListener('click',async()=>{
  setStatus('最新版を確認しています。');
  try{
    const reg=swRegistration || await navigator.serviceWorker.getRegistration();
    if(reg){await reg.update(); const waiting=reg.waiting||reg.installing; waiting?.postMessage({type:'SKIP_WAITING'});}
    const keys=await caches.keys(); await Promise.all(keys.map(k=>caches.delete(k)));
    setStatus('更新データを取得しました。再読み込みします。');
    setTimeout(()=>location.reload(),300);
  }catch(err){setStatus(`更新確認に失敗しました：${err.message}`);}
});

// 初期復元
(async()=>{
  try{const state=await loadState();if(state)applyState(state);else updatePfcPerPerson();}
  catch(err){console.error(err);setStatus('保存データを読み込めませんでした。');}
})();

// iOSなどで未インストールの場合の控えめな案内
if(!window.matchMedia('(display-mode: standalone)').matches){document.getElementById('installHint').style.display='block';}
