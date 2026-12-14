const dial = (() => {
  const canvas = document.querySelector('#wheel')
  const body = document.querySelector('#body')
  const tau = Math.PI * 2
  const step = tau / 10
  const tilt = 0.81
  const angle = -Math.PI
  const ctx = body.getContext('2d')
  ctx.scale(2, 2)
  ctx.translate(437, 258)
  function gradient(c, coords, colors) {
    const g = coords.length === 4 ? c.createLinearGradient(...coords) : c.createRadialGradient(...coords)
    colors.forEach((color, index) => g.addColorStop(index / (colors.length - 1),color))
    return g
  }
  function circle(c,x,y,r,color) {
    c.beginPath()
    c.arc(x,y,r,0,tau)
    c.fillStyle = color
    c.fill()
  }
  function grain(c, scale) {
    const pixels=c.getImageData(0,0,c.canvas.width,c.canvas.height)
    const data=pixels.data
    for(let i=0;i<data.length;i+=4) {
      const v=(Math.random()+Math.random()-1)*scale*Math.min(1,data[i]/55)
      for(let channel=0;channel<3;channel++) data[i+channel]+=v
    }
    c.putImageData(pixels,0,0)
  }
  function metal(c,x,y,r,colors) {
    circle(c,x,y,r,gradient(c,[x-r,y-r,x+r,y+r],colors))
  }
  function screw(x,y) {
    ctx.save()
    ctx.translate(x,y)
    ctx.scale(1,tilt)
    metal(ctx,0,0,11,['#020204','#707174'])
    circle(ctx,0,0,10,'#070709')
    metal(ctx,0,0,8,['#414347','#151517'])
    ctx.rotate(.46)
    ctx.fillStyle='#050507'
    ctx.fillRect(-6,-1.3,12,2.6)
    ctx.fillRect(-1.3,-6,2.6,12)
    ctx.restore()
  }
  function housing() {
    const c=ctx
    c.save()
    c.rotate(-.11)
    c.fillStyle=gradient(c,[-160,-270,140,220],['#171819','#55575a','#151618','#090a0b'])
    c.beginPath()
    c.moveTo(-365,380)
    c.lineTo(-365,-56)
    c.quadraticCurveTo(-366,-190,-234,-210)
    c.lineTo(164,-261)
    c.quadraticCurveTo(204,-264,225,-310)
    c.lineTo(570,-350)
    c.lineTo(570,380)
    c.fill()
    c.clip()
    c.fillStyle=gradient(c,[-260,-270,-200,320],['#75777a','#393b3e','#28292c','#101112','#040406'])
    c.fillRect(-364,-267,890,650)
    c.lineWidth=5
    c.strokeStyle='#0a0b0d'
    c.beginPath()
    c.moveTo(-370,119)
    c.bezierCurveTo(-205,143,-241,246,2,245)
    c.lineTo(540,245)
    c.stroke()
    c.beginPath()
    c.moveTo(285,-300)
    c.lineTo(275,-180)
    c.quadraticCurveTo(273,-137,334,-122)
    c.lineTo(536,-60)
    c.lineTo(530,-350)
    c.fillStyle=gradient(c,[278,-220,410,-100],['#0c0d0f','#55575a','#191a1d'])
    c.stroke()
    c.fill()
    c.restore()
    screw(-253,-111)
    screw(249,169)
    c.save()
    c.translate(339,-27)
    c.rotate(-.18)
    c.scale(1,.83)
    metal(c,0,0,59,['#0c0c0d','#55575a'])
    circle(c,0,0,56,'#060607')
    metal(c,0,-6,48,['#919395','#222325','#101113'])
    metal(c,0,-7,46,['#48494b','#17181a'])
    c.fillStyle='#ccc'
    c.font='bold 20px Arial'
    c.textAlign='center'
    metal(c,0,-7,30,['#87898c','#282a2c','#141517'])
    c.restore()
    c.save()
    c.scale(1,tilt)
    c.shadowColor='#000'
    c.shadowBlur=75
    c.shadowOffsetY=45
    circle(c,0,18,231,'#030304')
    c.shadowBlur=0
    c.shadowOffsetY=0
    metal(c,0,16,234,['#77797b','#0b0c0e','#393a3d'])
    circle(c,0,16,231,'#070709')
    c.rotate(angle)
    c.fillStyle='#fa3c20'
    c.fillRect(239,-4,29,8)
    c.restore()
    grain(c,38)
  }
  housing()
  function faceTexture() {
    const face=document.createElement('canvas')
    face.width=face.height=1600
    const c=face.getContext('2d')
    c.translate(800,800)
    c.scale(4,4)
    metal(c,0,0,200,['#878889','#303133','#080809','#494a4e'])
    circle(c,0,0,197,'#101113')
    metal(c,0,0,195,['#6b6c6e','#17181a','#090a0b'])
    circle(c,0,0,193,gradient(c,[-105,-178,0,-32,-38,260],['#47484b','#303134','#1a1b1e','#111214']))
    metal(c,0,0,103,['#0c0c0c','#383a3d','#555658'])
    circle(c,0,0,101.7,'#101113')
    metal(c,0,0,99,['#646568','#151618','#26272a'])
    metal(c,0,0,97,['#37383a','#16171a','#0e0f11'])
    for(let i=0;i<155;i++){
      c.beginPath()
      c.arc(0,0,50+i*.3,0,tau)
      c.strokeStyle=i%2?'#ffffff0b':'#00000022'
      c.lineWidth=.2
      c.stroke()
    }
    c.textAlign='center'
    c.textBaseline='middle'
    const labels=['P','A','S','M','C1','C2','C3','C4','C5','iA']
    labels.forEach((label,index)=>{
      c.save()
      c.rotate(angle+index*step+Math.PI)
      c.fillStyle='#f2f2ee'
      c.fillRect(-182,-1.7,10,3.4)
      c.font='bold '+(index<4?48:33)+'px Arial'
      c.fillText(label,-142,2)
      c.restore()
    })
    grain(c,32)
    return face
  }
  const face = faceTexture()
  function lock(c) {
    metal(c,0,0,49,['#08090a','#595a5d'])
    circle(c,0,0,47,'#080809')
    metal(c,0,-3,42,['#aaa','#454649','#0f1011'])
    metal(c,0,-4,40,['#333437','#141517','#08090a'])
    metal(c,0,-5,38,['#56585b','#303134','#202124'])
  }
  const lockCanvas=document.createElement('canvas')
  lockCanvas.width=lockCanvas.height=440
  const lc=lockCanvas.getContext('2d')
  lc.translate(220,220)
  lc.scale(4,4)
  lock(lc)
  grain(lc,22)

  function flatRenderer() {
    canvas.width=canvas.height=1040
    const c=canvas.getContext('2d')
    c.scale(2,2)
    c.translate(260,260)
    return rotation=>{
      c.clearRect(-260,-260,520,520)
      c.save()
      c.scale(1,tilt)
      for(let i=53;i>=0;i--)circle(c,0,i,217,'#16171a')
      for(let i=0;i<180;i++) {
        const a=i*tau/180+rotation
        if(Math.sin(a)<0) continue
        const x=Math.cos(a)*217
        c.fillStyle=gradient(c,[x-3,0,x+3,0],['#060607','#535457','#17181a','#08090a'])
        c.fillRect(x-3,Math.sin(a)*217-3,6,53)
      }
      c.translate(0,-5)
      c.rotate(rotation)
      c.drawImage(face,-216,-216,432,432)
      c.rotate(-rotation)
      lock(c)
      c.restore()
    }
  }
  function threeRenderer() {
    const gl=window.THREE && canvas.getContext('webgl2',{alpha:true,antialias:true})
    if(!gl) return flatRenderer()
    const renderer=new THREE.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
    renderer.setSize(1040,1040,false)
    const scene=new THREE.Scene()
    const camera=new THREE.OrthographicCamera(-260,260,260,-260,1,2000)
    camera.position.set(0,900*tilt,900*Math.sqrt(1-tilt*tilt))
    camera.lookAt(0,0,0)
    const rotor=new THREE.Group()
    scene.add(rotor)
    function mesh(geometry,material,y) {
      const obj=new THREE.Mesh(geometry,material)
      obj.position.y=y
      rotor.add(obj)
      return obj
    }
    function finish(color,shine=34) {
      return new THREE.MeshPhongMaterial({color,specular:0x58585b,shininess:shine})
    }
    mesh(new THREE.CylinderGeometry(216,214,68,192),finish(0x17181a),-31)
    mesh(new THREE.CylinderGeometry(217,220,6,192),finish(0x38393b),4)
    mesh(new THREE.CylinderGeometry(220,216,6,192),finish(0x151618),-64)
    const count=176
    const ridge=new THREE.InstancedMesh(new THREE.CylinderGeometry(3.35,3.35,60,8),finish(0x27282b,20),count)
    for(let i=0;i<count;i++){
      const a=i*tau/count
      ridge.setMatrixAt(i,new THREE.Matrix4().makeTranslation(Math.cos(a)*216,-31,Math.sin(a)*216))
    }
    rotor.add(ridge)
    function surface(source,r,y) {
      const tex=new THREE.CanvasTexture(source)
      tex.colorSpace=THREE.SRGBColorSpace
      tex.anisotropy=4
      const plane=mesh(new THREE.CircleGeometry(r,192),new THREE.MeshBasicMaterial({map:tex,transparent:true}),y)
      plane.rotation.x=-Math.PI/2
      return plane
    }
    surface(face,217,7.1)
    const cap=surface(lockCanvas,60,7.3)
    scene.add(cap)
    scene.add(new THREE.AmbientLight(0xffffff,.5))
    for(const [x,y,z,power] of [[-4,3,2,2],[1,2,-4,3],[4,2,1,.65]]){
      const light=new THREE.DirectionalLight(0xffffff,power)
      light.position.set(x,y,z)
      scene.add(light)
    }
    return rotation=>{
      rotor.rotation.y=-rotation
      renderer.render(scene,camera)
    }
  }
  const render=threeRenderer()
  let rotation=0, frame, origin, selected=0
  function turn(index) {
    selected=index
    cancelAnimationFrame(frame)
    const target=rotation+normalize(-index*step-rotation)
    function draw() {
      rotation+=(target-rotation)*.2
      if(Math.abs(target-rotation)<.001 || matchMedia('(prefers-reduced-motion: reduce)').matches) rotation=target
      render(rotation)
      if(rotation!==target) frame=requestAnimationFrame(draw)
    }
    draw()
  }
  function point(e) {
    const rect=canvas.getBoundingClientRect()
    const x=(e.clientX-rect.left)/rect.width*520-260
    const y=((e.clientY-rect.top)/rect.height*520-256)/tilt
    return {x,y,a:Math.atan2(y,x)}
  }
  function normalize(a){return Math.atan2(Math.sin(a),Math.cos(a))}
  canvas.onpointerdown=e=>{
    if(e.button!==0)return
    cancelAnimationFrame(frame)
    canvas.setPointerCapture(e.pointerId)
    origin={...point(e),start:rotation}
  }
  canvas.onpointermove=e=>{
    if(!origin)return
    const p=point(e)
    const delta=Math.abs(p.x-origin.x)>Math.abs(p.y-origin.y)*2?(p.x-origin.x)/125:normalize(p.a-origin.a)
    rotation=origin.start+delta
    render(rotation)
  }
  canvas.onpointerup=e=>{
    if(!origin)return
    const p=point(e)
    let index=Math.round(-rotation/step)
    if(Math.hypot(p.x-origin.x,p.y-origin.y)<7) {
      index=Math.round(normalize(p.a-angle-rotation)/step)
      if(Math.hypot(p.x,p.y)<96) index=(selected+1)%9
    }
    origin=null
    index=(index%10+10)%10
    if(index===9) index=selected===0?8:0
    chooseDial(index)
  }
  canvas.onpointercancel=()=>{origin=null;turn(selected)}
  canvas.onkeydown=e=>{
    const delta={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key]
    if(delta){e.preventDefault();chooseDial((selected+delta+9)%9)}
  }
  return {turn}
})()
