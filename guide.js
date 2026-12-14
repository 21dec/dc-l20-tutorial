const modes = [
  {
    key:'P', name:'프로그램 자동', english:'PROGRAM AUTO',
    principle:'카메라가 주변 밝기에 맞춰 조리개와 셔터 속도를 함께 정합니다. 여행지에서 눈앞의 장면을 빠르게 담고 싶을 때 유용합니다.',
    steps:[
      '상단 모드 다이얼을 P로 돌리세요. 조리개와 셔터 속도는 카메라가 정합니다.',
      '셔터를 반쯤 누르면 약 10초 동안 두 값이 표시됩니다. 그동안 오른쪽 위 후면 다이얼이나 MENU/SET 바깥 휠을 돌리면 같은 밝기의 다른 조합으로 바뀝니다.',
      'ISO는 뒷면 휠 위쪽 ISO(▲)를 누르고 휠을 돌려 AUTO를 고른 뒤 반셔터로 확정하세요. 플래시 사용 중에는 프로그램 시프트가 작동하지 않습니다.'
    ],
    file:'street.jpg', scene:'여행지의 골목 풍경', alt:'일본 전통 건물과 탑이 보이는 골목',
    advice:'F5.6에 1/250초가 표시됐다고 해 볼까요? 지나가는 사람을 더 선명하게 잡으려면 같은 ISO에서 F4, 1/500초 조합으로 바꿔 보세요.',
    task:'프로그램 시프트를 움직여 보세요. 같은 밝기에서 조리개와 셔터 속도가 짝을 이뤄 바뀝니다.',
    start:[3,10,1]
  },
  {
    key:'A', name:'조리개 우선', english:'APERTURE PRIORITY',
    principle:'조리개를 정하면 카메라가 셔터 속도를 맞춥니다. 인물 뒤 배경을 흐리게 하거나 풍경 전체를 선명하게 담고 싶을 때 쓰세요.',
    steps:[
      '상단 모드 다이얼을 A에 맞추고, 렌즈에서 숫자가 적힌 조리개 링을 2.8에 맞추세요. 화면에 F2.8이 뜹니다.',
      '렌즈 링을 A에 놓았다면 오른쪽 위 후면 다이얼이나 MENU/SET 바깥 휠을 돌려 F값을 정하세요. 셔터 속도는 자동입니다.',
      '뒷면 ISO(▲)를 누르고 휠을 돌려 AUTO를 고른 뒤 반셔터로 확정하세요. 같은 구도에서 F2.8과 F8로 한 장씩 찍어 배경을 비교해 보세요.'
    ],
    file:'portrait.jpg', scene:'시선이 또렷한 인물 사진', alt:'카메라를 바라보는 인물의 얼굴',
    advice:'렌즈가 허용하는 가장 작은 F값을 고르고 인물을 배경에서 멀리 세워 보세요. 눈에 초점을 맞추면 인물이 배경에서 더 잘 드러납니다.',
    task:'호숫가 오두막에 초점을 맞췄습니다. F2.8에서 F8까지 조이면 뒤쪽 산이 선명해지고 셔터 속도가 느려집니다.',
    start:[1,9,1]
  },
  {
    key:'S', name:'셔터 우선', english:'SHUTTER PRIORITY',
    principle:'셔터 속도를 정하면 카메라가 조리개를 맞춥니다. 달리는 사람을 멈춘 듯 담거나 움직임의 흔적을 남길 때 유용합니다.',
    steps:[
      '상단 모드 다이얼을 S로 돌리세요. 조리개는 카메라가 정합니다.',
      '오른쪽 위 후면 다이얼이나 MENU/SET 바깥 휠을 돌려 화면에 1000이 뜨도록 맞추세요. 1/1000초라는 뜻입니다.',
      'ISO(▲)를 누르고 휠로 AUTO를 선택한 뒤 셔터를 반쯤 누르세요. 값이 빨갛게 깜박이고 사진이 어둡다면 1/500초로 늦춰 보세요.'
    ],
    file:'sport.jpg', scene:'달리는 순간 포착하기', alt:'야외에서 달리는 사람',
    advice:'해가 지고 조리개가 최대한 열려도 사진이 어두우면 ISO를 높이거나 1/500초로 늦춰 보세요. 1/30초로 피사체를 따라가며 찍으면 배경이 흐르는 효과를 낼 수 있습니다.',
    task:'1/1000초를 1/125초로 늦춰 보세요. 발의 움직임이 흐려지고 카메라는 조리개를 조여 밝기를 유지합니다.',
    start:[2,12,2]
  },
  {
    key:'M', name:'수동', english:'MANUAL EXPOSURE',
    principle:'조리개와 셔터 속도를 모두 직접 정합니다. ISO까지 고정하면 구도가 달라져도 설정이 유지되어 야경이나 일정한 조명 아래에서 편리합니다.',
    steps:[
      '상단 모드 다이얼을 M에 맞추세요. 렌즈 조리개 링으로 F값을 고릅니다. 링이 A라면 오른쪽 위 후면 다이얼을 돌리세요.',
      '뒷면 MENU/SET 주변의 원형 휠을 돌려 셔터 속도를 정하세요. 처음에는 F2.8과 1/125초로 연습해 보세요.',
      'M에서도 기본 ISO는 AUTO입니다. 세 값을 모두 고정하려면 ISO(▲)를 누르고 휠로 숫자를 선택한 뒤 반셔터로 확정하세요. 화면의 노출 눈금에서 ±0을 기준으로 밝기를 조절합니다.'
    ],
    file:'night.jpg', scene:'빛을 오래 담는 야경', alt:'해가 진 뒤의 풍경',
    advice:'F8, 2초로 시작해 어두우면 4초로 늘려 보세요. 빛을 두 배로 받아 한 단계 밝아집니다. 2초 셀프타이머를 쓰면 버튼을 누를 때 생기는 흔들림도 줄일 수 있습니다.',
    task:'셔터를 2초에서 4초로 늘린 뒤 F8을 F11로 바꿔 보세요. 두 변화가 서로 상쇄되어 원래 밝기로 돌아옵니다.',
    start:[4,1,0]
  }
]
const byId=id=>document.getElementById(id)
const fields=['조리개','셔터 속도','ISO']
const scales=[
  ['F2','F2.8','F4','F5.6','F8','F11','F16'],
  ['4초','2초','1초','1/2초','1/4초','1/8초','1/15초','1/30초','1/60초','1/125초','1/250초','1/500초','1/1000초','1/2000초','1/4000초'],
  ['100','200','400','800','1600','3200','6400']
]
const modeButtons=[...document.querySelectorAll('#modes button')]
let active=0
let values=[]
const clamp=(n,max)=>Math.min(Math.max(0,n),max)
const exposure=([aperture,speed,iso])=>iso-aperture-speed
const [back,front]=document.querySelectorAll('.preview img')
const movement=byId('movement')
const noise=byId('noise')
const texture=noise.getContext('2d')
const grain=texture.createImageData(noise.width,noise.height)
for(let pixel=0;pixel<grain.data.length;pixel+=4){
  const gray=Math.random()*255
  grain.data.set([gray,gray,gray,255],pixel)
}
texture.putImageData(grain,0,0)

function motionBlur(){
  if(active!==2 || !front.naturalWidth)return
  const brush=movement.getContext('2d')
  const {width,height}=movement
  const crop=front.naturalWidth*height/width
  const offset=(front.naturalHeight-crop)/2
  const distance=clamp((12-values[1])*6,60)
  brush.clearRect(0,0,width,height)
  for(let sample=0;sample<=distance;sample++){
    brush.globalAlpha=1/(sample+1)
    const shift=sample-distance/2
    brush.drawImage(front,0,offset,front.naturalWidth,crop,shift*.35,shift,width,height)
  }
}
front.onload=motionBlur

function simulate() {
  const mode=modes[active]
  const target=exposure(mode.start)
  if(mode.key==='S') values[0]=clamp(values[2]-values[1]-target,6)
  if(mode.key==='A'||mode.key==='P') values[1]=clamp(values[2]-values[0]-target,14)
  const difference=exposure(values)-target
  const ev=(difference>0?'+':'')+difference+' EV'
  byId('meter').textContent=mode.key+'　'+ev
  const light=Math.pow(2,Math.max(-5,Math.min(4,difference))*.65)
  const blur=[12,8,5,2,0,0,0,0][values[0]]
  back.style.filter='brightness('+light+') blur('+(active===2?0:blur)+'px)'
  front.style.filter='brightness('+light+')'
  noise.style.opacity=(values[2]/6)**2*.43
  movement.style.filter=front.style.filter
  motionBlur()
  values.forEach((value,index)=>{
    const input=byId('input'+index)
    const text=scales[index][value]
    input.value=value
    input.setAttribute('aria-valuetext',text)
    byId('value'+index).textContent=(input.disabled?'자동 · ':'')+text
  })
  const info=['F값을 낮추면 셔터가 더 빨라집니다.','F값을 낮출수록 배경이 더 흐려집니다.','셔터가 빨라질수록 움직임을 멈춰 담기 쉽습니다.','세 값을 모두 직접 조절하고 있습니다.']
  const dark=values[2]<6?'ISO를 높여 보세요.':'셔터 속도를 늦춰 보세요.'
  const bright=values[2]>0?'ISO를 낮춰 보세요.':'셔터 속도를 높여 보세요.'
  byId('result').textContent=difference===0?'기준 밝기입니다. '+info[active]:difference<0?'기준보다 어둡습니다. '+dark:'기준보다 밝습니다. '+bright
}
function resetLab() {
  const mode=modes[active]
  values=[...mode.start]
  movement.hidden=active!==2
  back.src=front.src=active===1?'lake.jpg':mode.file
  back.alt=active===1?'호숫가의 오두막과 뒤쪽 산':mode.alt
  byId('task').textContent=mode.task
  const editable=[[0,2],[0,2],[1,2],[0,1,2]][active]
  fields.forEach((name,i)=>{
    const input=byId('input'+i)
    input.disabled=!editable.includes(i)
    byId('name'+i).textContent=active===0 && i===0?'프로그램 시프트 · 조리개':name
  })
  document.querySelectorAll('#labModes button').forEach((button,i)=>button.setAttribute('aria-pressed',active===i))
  simulate()
}
function selectMode(index) {
  active=index
  const mode=modes[index]
  dial.turn(index)
  byId('wheel').setAttribute('aria-valuenow',index+1)
  byId('wheel').setAttribute('aria-valuetext',mode.key+' '+mode.name)
  modeButtons.forEach((button,i)=>button.setAttribute('aria-pressed',i===index))
  byId('letter').textContent=mode.key
  byId('english').textContent=mode.english
  byId('modeTitle').textContent=mode.name+' 모드'
  byId('principle').textContent=mode.principle
  byId('steps').innerHTML=mode.steps.map(step=>'<li>'+step+'</li>').join('')
  byId('settings').innerHTML=fields.map((field,i)=>{
    const manual=i!==2 && (index===3||index===i+1)
    const auto=i===2?'AUTO / 직접':'자동'
    return '<div><small>'+field+'</small><b class="'+(manual?'manual':'')+'">'+(manual?'직접 설정':auto)+'</b></div>'
  }).join('')
  byId('shot').src=mode.file
  byId('shot').alt=mode.alt
  byId('shot').style.objectPosition=index===1?'50% 34%':'50% 50%'
  byId('scene').textContent=mode.scene
  byId('advice').textContent=mode.advice
  const [aperture,speed,iso]=mode.start.map((v,i)=>scales[i][v])
  byId('exif').textContent=aperture+'　 '+speed.replace('초','s')+'　 ISO '+iso
  resetLab()
}
fields.forEach((name,i)=>{
  const row=document.createElement('div')
  row.innerHTML='<label for="input'+i+'"><span id="name'+i+'"></span><output id="value'+i+'"></output></label><input type="range" id="input'+i+'" min="0" max="'+(scales[i].length-1)+'">'
  byId('ranges').append(row)
  byId('input'+i).oninput=e=>{values[i]=Number(e.target.value);simulate()}
})
modeButtons.forEach((button,i)=>{
  button.onclick=()=>selectMode(i)
  const labButton=document.createElement('button')
  labButton.textContent=modes[i].key
  labButton.onclick=()=>selectMode(i)
  byId('labModes').append(labButton)
})
byId('reset').onclick=resetLab
byId('startPractice').onclick=resetLab
byId('dictionary').onclick=()=>byId('glossary').showModal()
document.querySelector('.photo').onclick=()=>{
  const image=document.querySelector('#zoom img')
  image.src=byId('shot').src
  image.alt=byId('shot').alt
  byId('zoom').showModal()
}
document.querySelectorAll('dialog').forEach(dialog=>{
  dialog.querySelector('.close').onclick=()=>dialog.close()
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
})
const presets=[
  {title:'인물',file:'portrait.jpg',mode:'A',setting:'F2.8',iso:'AUTO',tip:'한 사람의 눈에 초점을 맞추세요. 배경과 인물 사이를 넓게 띄우면 얼굴이 더 잘 드러납니다.'},
  {title:'움직임',file:'sport.jpg',mode:'S',setting:'1/1000초',iso:'AUTO',tip:'밝은 야외에서 달리는 아이를 찍을 때 써 보세요. 조리개 값이 빨갛게 깜박이고 사진이 어두우면 1/500초로 늦춰 보세요.'},
  {title:'풍경',file:'lake.jpg',mode:'A',setting:'F5.6',iso:'200',tip:'낮에 가까운 나무와 먼 산을 함께 담을 때 쓰세요. 셔터가 느려 손떨림이 보이면 ISO를 AUTO로 바꿔 보세요.'},
  {title:'야경',file:'night.jpg',mode:'M',setting:'F8 · 2초',iso:'100',tip:'삼각대에 카메라를 올려 두고 시작하세요. 간판이 너무 밝게 찍히면 셔터를 1초로 줄여 보세요.'},
  {title:'여행',file:'street.jpg',mode:'P',setting:'조리개·셔터 자동',iso:'AUTO',tip:'여행 스냅은 C5-1에, 다른 장면은 C5-2와 C5-3에 모아 두세요. C5 하나로 여러 설정을 꺼낼 수 있습니다.'}
]
const presetButtons=[...document.querySelectorAll('#presets button')]
let currentPreset=0
function showPreset(index){
  currentPreset=index
  const preset=presets[index]
  const slot=index===4?'C5-1':'C'+(index+1)
  dial.turn(index+4)
  byId('wheel').setAttribute('aria-valuenow',index+5)
  byId('wheel').setAttribute('aria-valuetext',slot+' '+preset.title)
  presetButtons.forEach((button,i)=>button.setAttribute('aria-pressed',i===index))
  byId('presetName').textContent=slot+'에 '+preset.title+' 설정 저장하기'
  byId('presetTip').textContent=preset.tip
  byId('presetValues').textContent=preset.mode+'　'+preset.setting+'　ISO '+preset.iso
  byId('presetPhoto').src=preset.file
  byId('presetPhoto').alt=preset.title+' 촬영 예시'
  byId('presetPhoto').style.objectPosition=index===0?'50% 35%':'center'
  const setup=['후면 다이얼로 F2.8','뒷면 원형 휠로 1/1000초','후면 다이얼로 F5.6','후면 다이얼로 F8, 뒷면 원형 휠로 2초','조리개와 셔터 속도는 자동']
  byId('prepare').textContent='사진 모드에서 상단 다이얼을 '+preset.mode+'로, 렌즈 조리개 링을 A로 맞추세요. '+setup[index]+', ISO는 '+preset.iso+'로 설정하세요.'
  byId('savePreset').textContent=slot+'을 선택하고 MENU/SET을 누르세요. 확인 화면에서 DISP.로 이름을 바꿀 수 있습니다. 기존 값이 있다면 덮어쓸 번호를 확인하고 저장하세요.'
  byId('recallPreset').textContent=index===4?'상단 다이얼을 C5로 돌리고 MENU/SET → ▲▼ → C5-1 → MENU/SET 순서로 불러오세요.':'다음 촬영 때 상단 다이얼을 '+slot+'에 맞추면 저장한 설정이 바로 적용됩니다.'
}
presetButtons.forEach((button,index)=>button.onclick=()=>showPreset(index))

const positions=[...document.querySelectorAll('#positions button')]
const functions=[...document.querySelectorAll('.switchTypes button')]
const switchExamples=[
  {options:['4:3','3:2','16:9','1:1'],ratios:[4/3,3/2,16/9,1]},
  {options:['24mm','28mm','50mm','75mm'],zoom:[1,28/24,50/24,75/24]}
]
let switchType=0
let position=0
function updateSwitch(){
  const example=switchExamples[switchType]
  const ratio=example.ratios?.[position]??1.5
  const crop=byId('crop')
  crop.style.width=Math.min(100,ratio*100/1.5)+'%'
  crop.style.aspectRatio=ratio
  crop.querySelector('img').style.transform='scale('+(example.zoom?.[position]??1)+')'
  positions.forEach((button,i)=>button.setAttribute('aria-pressed',position===i))
  functions.forEach((button,i)=>button.setAttribute('aria-pressed',switchType===i))
  byId('switchValue').textContent=(position?'위치 '+position:'● 메뉴 설정')+'　'+example.options[position]
  byId('mapping').textContent=example.options.slice(1).map((value,i)=>(i+1)+'번 '+value).join('　·　')
}
positions.forEach((button,i)=>button.onclick=()=>{position=i;updateSwitch()})
functions.forEach((button,i)=>button.onclick=()=>{switchType=i;updateSwitch()})
updateSwitch()

let links=[]
const advancedLinks=['#custom','#fn-switch','#shortcuts']
function chooseDial(index){
  const custom=index>=4
  if(custom) currentPreset=index-4
  else active=index
  if(custom!==advancedLinks.includes(location.hash)){
    location.hash=custom?'custom':'guide'
  }else if(custom)showPreset(currentPreset)
  else selectMode(active)
}
function showChapter(){
  const custom=advancedLinks.includes(location.hash)
  byId('advanced').hidden=byId('customIntro').hidden=byId('customNav').hidden=!custom
  byId('basicContent').hidden=byId('basicIntro').hidden=byId('basicNav').hidden=custom
  links=[...document.querySelectorAll('nav:not([hidden]) a:not(.chapter)')]
  document.title=custom?'LUMIX L10 커스텀 설정 — FOCAL Journal':'LUMIX L10 촬영 모드 가이드 — FOCAL Journal'
  if(custom)showPreset(currentPreset)
  else if(!values.length||byId('wheel').getAttribute('aria-valuenow')>4)selectMode(active)
  const target=byId(location.hash.slice(1))??byId('guide')
  target.scrollIntoView({behavior:'instant'})
  updateNavigation()
}
function updateNavigation(){
  let index=0
  links.forEach((link,i)=>{
    if(i>0 && document.querySelector(link.hash).getBoundingClientRect().top<innerHeight*.4)index=i
  })
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-2)index=links.length-1
  links.forEach((link,i)=>link.classList.toggle('current',i===index))
}
addEventListener('scroll',updateNavigation,{passive:true})
addEventListener('hashchange',showChapter)
showChapter()
