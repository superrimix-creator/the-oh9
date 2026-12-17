export const catalog=[
 {
  "name": "Beşiktaş",
  "id": 114,
  "aliases": [
   "Beşiktaş JK",
   "Besiktas Istanbul",
   "베식타시",
   "베식타스",
   "BJK"
  ]
 },
 {
  "name": "Çaykur Rizespor",
  "id": 126,
  "aliases": [
   "Rizespor",
   "리제스포르"
  ]
 },
 {
  "name": "Göztepe",
  "id": 1467,
  "aliases": [
   "Göztepe SK",
   "괴즈테페"
  ]
 },
 {
  "name": "Eyüpspor",
  "id": 7160,
  "aliases": [
   "Eyüp Spor",
   "에위프스포르"
  ]
 },
 {
  "name": "Alanyaspor",
  "id": 11282,
  "aliases": [
   "알라니아스포르"
  ]
 },
 {
  "name": "Çorumspor",
  "id": 37951,
  "aliases": [
   "Çorum FK",
   "Arca Çorum FK",
   "Çorum",
   "초룸스포르"
  ]
 },
 {
  "name": "Fenerbahçe",
  "id": 36,
  "aliases": [
   "Fenerbahçe SK",
   "페네르바체"
  ]
 },
 {
  "name": "Erzurumspor",
  "id": 39722,
  "aliases": [
   "Erzurumspor FK",
   "BB Erzurumspor"
  ]
 },
 {
  "name": "Amed Sportif Faaliyetler",
  "id": 12382,
  "aliases": [
   "Amed SK",
   "Amedspor",
   "Amed Sportif"
  ]
 },
 {
  "name": "Kocaelispor",
  "id": 120,
  "aliases": [
   "코자엘리스포르"
  ]
 },
 {
  "name": "Trabzonspor",
  "id": 449,
  "aliases": [
   "트라브존스포르"
  ]
 },
 {
  "name": "Başakşehir",
  "id": 6890,
  "aliases": [
   "İstanbul Başakşehir",
   "Başakşehir FK",
   "İstanbul Başakşehir FK",
   "바샥셰히르"
  ]
 },
 {
  "name": "Kasımpaşa",
  "id": 10484,
  "aliases": [
   "Kasımpaşa SK",
   "카슴파샤"
  ]
 },
 {
  "name": "Gençlerbirliği",
  "id": 820,
  "aliases": [
   "Gençlerbirliği SK",
   "Gençlerbirliği Ankara"
  ]
 },
 {
  "name": "Konyaspor",
  "id": 2293,
  "aliases": [
   "코니아스포르"
  ]
 },
 {
  "name": "Galatasaray",
  "id": 141,
  "aliases": [
   "Galatasaray SK",
   "갈라타사라이"
  ]
 },
 {
  "name": "Samsunspor",
  "id": 152,
  "aliases": [
   "삼순스포르"
  ]
 },
 {
  "name": "Gaziantep FK",
  "id": 2832,
  "aliases": [
   "Gaziantep",
   "가지안테프"
  ]
 },
 {
  "name": "Eskişehirspor",
  "id": 825,
  "aliases": [
   "에스키셰히르스포르"
  ]
 },
 {
  "name": "Union Saint-Gilloise",
  "id": 3948,
  "aliases": [
   "Union SG",
   "Royale Union Saint-Gilloise",
   "Union St Gilloise",
   "위니옹 생질루아즈"
  ]
 },
 {
  "name": "Omonia",
  "id": 829,
  "aliases": [
   "Omonia Nicosia",
   "AC Omonia",
   "오모니아"
  ]
 },
 {
  "name": "Korea Republic",
  "id": 3589,
  "aliases": [
   "South Korea",
   "Republic of Korea",
   "KOR",
   "대한민국",
   "한국"
  ]
 },
 {
  "name": "Yemen",
  "id": 15922,
  "aliases": [
   "YEM",
   "예멘"
  ]
 },
 {
  "name": "Vietnam",
  "id": 8778,
  "aliases": [
   "VIE",
   "Viet Nam",
   "베트남"
  ]
 },
 {
  "name": "UAE",
  "id": 5147,
  "aliases": [
   "United Arab Emirates",
   "아랍에미리트"
  ]
 }
]
export const normalize=(s:string)=>s.normalize('NFKD').toLowerCase().replace(/ı/g,'i').replace(/[^a-z0-9가-힣ㄱ-ㅎ\u1100-\u11ff]/g,'')
export type Team={name:string;aliases?:string[];logo?:string}
export function lookup(teams:Team[]){
 const logos=new Map<string,string>()
 const add=(name:string,url:string)=>{if(normalize(name))logos.set(normalize(name),url)}
 for(const t of catalog){
 const url='/crests/'+t.id+'.png'
 for(const n of [t.name,...t.aliases])add(n,url)
 }
 for(const t of teams){
 if(!t.logo||!t.name)continue
 const preset=catalog.find(c=>[c.name,...c.aliases].some(n=>normalize(n)===normalize(t.name)))
 for(const n of [t.name,...(t.aliases||[]),...(preset?[preset.name,...preset.aliases]:[])])add(n,t.logo)
 }
 return (name:string)=>logos.get(normalize(name))
}