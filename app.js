const pages=['Home','Projects','Services','ADU','Contact','Samples'], paths=['index','projects','services','adu','contact','samples']
const navOrder=[0,1,2,3,5,4]
const link=(i,label=pages[i],cls='')=>`<a href="${paths[i]}.html" class="${cls}">${label}</a>`
const arrow='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45"><path d="M3 12h18m-7-7 7 7-7 7"/></svg>'
const brand=link(0,`<svg aria-hidden="true" viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M3 43V13L17 5v37l-14-8m14-14 14-8v30l-14-8m14-14 13-7v30L31 35"/></svg><span>Homee<small>Renovation</small></span>`,'brand')
const images=[
  {
    "title": "Pale wood kitchen",
    "alt": "Pale wood kitchen with a long island, two stools and full-height glazing.",
    "kind": "Photograph",
    "src": "images/pale-wood-kitchen.jpg"
  },
  {
    "title": "Open living room",
    "alt": "Caramel sofa beside an open staircase and a bright dining area.",
    "kind": "Rendering",
    "src": "images/open-living-room.jpg"
  },
  {
    "title": "Kitchen island",
    "alt": "White kitchen island facing a range with a copper-toned hood.",
    "kind": "Photograph",
    "src": "images/kitchen-island.jpg"
  },
  {
    "title": "Stair and gallery",
    "alt": "A white sofa below a timber staircase and an upper gallery.",
    "kind": "Photograph",
    "src": "images/stair-and-gallery.jpg"
  },
  {
    "title": "Two-story ADU",
    "alt": "A two-story accessory dwelling unit with a small balcony, seen from the street.",
    "kind": "Photograph",
    "src": "images/adu-c-exterior.jpg"
  },
  {
    "title": "Loft interior",
    "alt": "Spiral stair to a sleeping loft above a compact kitchen.",
    "kind": "Rendering",
    "src": "images/loft-interior.jpg"
  },
  {
    "title": "Daylit bath",
    "alt": "Freestanding white bathtub and glass shower beneath a wide window.",
    "kind": "Photograph",
    "src": "images/daylit-bath.jpg"
  },
  {
    "title": "House exterior",
    "alt": "Front of a two-story house with a covered porch, brick piers and a wood stair railing.",
    "kind": "Photograph",
    "src": "images/house-exterior.jpg"
  },
  {
    "title": "Kitchen with island",
    "alt": "White kitchen with a large island, marble-look counters and wood floors.",
    "kind": "Photograph",
    "src": "images/kitchen-island-wide.jpg"
  }
]
const photo=i=>`<img src="${images[i].src}" alt="${images[i].alt}">`
const projects=[3,6,2,4,1,0]
const services=['Design','Construction','Consulting']
const descriptions=['Architectural, structural and interior design. We measure the existing space, explore layouts with you and prepare drawings for permit applications.','From kitchen remodels to additions and new construction, the work begins with a defined scope and a construction estimate.','What would you change about your home? An initial conversation helps clarify priorities, explore design options and discuss your budget.']
const steps=[['Initial meeting','First, we meet to discuss and research your project. We offer suggestions and a project budget, and set out the design agreement.'],['Design','After signing, we collect your requirements, measure your house, and develop the design — architectural, structural and interior.'],['Permits & estimate','We finalize the design documents and the construction estimate, submit to the city, and revise the city’s comments until the permit is issued.'],['Construction','Licensed contractors build it. We manage the work and its quality throughout, and pass inspection — without you on site.']]
const svcrows=()=>services.map((s,i)=>`<a class="svc" href="services.html"><span class="no">0${i+1}</span><span class="nm">${s}</span><span class="ds">${descriptions[i]}</span>${arrow}</a>`).join('')
const steprows=()=>steps.map((s,i)=>`<div class="step"><span class="no">0${i+1}</span><h3>${s[0]}</h3><p>${s[1]}</p><span></span></div>`).join('')
const timelines=[['Simple renovation','Measurement — about 2 weeks on site, with the existing plans drawn. Documents are then wrapped up and submitted — about 1 week.'],['Complex renovation','Design exploration and architectural design — about 3 weeks — followed by structural design, then submission.'],['ADU & addition','Architecture and structural design, with planning and building permit applications — about 4 weeks.']]
const timerows=()=>timelines.map((s,i)=>`<div class="step"><span class="no">0${i+1}</span><h3>${s[0]}</h3><p>${s[1]}</p><span></span></div>`).join('')
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
// Abstract drafting marks for empty media slots. No project imagery.
function drawing(n){
 const lines=(x,y,w,h,dy,count)=>repeat(count+1,i=>`M${x+w*i/count} ${y+dy*i/count}v${h}`)
 const facade=`<path fill="currentColor" fill-opacity=".11" d="M80 253 550 60 1040 209V244L550 121 80 282Z"/>
 <path d="M80 253 550 60 1040 209M80 260 550 72 1040 216M80 282 550 121 1040 244M550 60v61M80 253v29l58 6v182M138 288 565 150 1010 254M550 121l15 29v340M565 160 1000 259M145 286v181M155 283v182M206 266v202M215 263v204M218 270 510 183V482M218 277 504 193V480M218 310 505 240M218 315 505 246M218 450 505 462M218 458 505 470M151 466 564 489 1020 447M151 479 564 508 1020 461M564 489v19M565 473 1010 437M579 164v307M750 202v256M760 205v251M768 207v248M771 217 993 266V434M772 261 990 299M772 266 990 303"/>
 <path stroke-width=".85" d="${repeat(35,i=>`M${580+4.9*i} ${165+1.1*i}V${472-.4*i}`)}${lines(511,170,54,317,-19,10)}"/>
 ${repeat(6,i=>`<path d="M${235+45*i} ${273-i*13}v${186+i*15}m4 0v-${187+i*15}"/>`)}
 <path d="M827 231v219m5-218v217m55-204v200m4-199v199m48-188v182M0 461 151 466M0 477 151 479M0 500 239 485M108 494 564 526 1020 474M108 494v9l455 36 457-53M564 526v13M60 507l506 45 460-56M60 507v9l506 48 460-57M566 552v12M0 521l568 60 460-63M0 531l568 63 460-65M568 581v13"/>
 <path opacity=".48" d="M220 400 496 373V252M224 406 490 380M332 299v91M340 298v91M389 287v96M396 286v97M140 288 550 121M295 238 550 121M445 189 550 121M565 150 550 121 780 199M45 578 381 557M155 627 509 572M850 544l190 42M690 564l337 96"/>`
 return `<svg class="draft d${n%3}" aria-hidden="true" viewBox="0 0 1000 650" fill="none" stroke="currentColor" stroke-width="1.35"><g opacity=".42" stroke-width=".85"><path d="M0 60H1000M0 253H1000M0 489H1000M80 110V610M550 0V650M750 60V600M0 286 710 -6M359 2 1000 197M0 456 1000 516M0 535 1000 449" stroke-dasharray="9 4"/><path d="M65 253h30m-15-15v30M535 60h30m-15-15v30M735 489h30m-15-15v30" stroke-width="2"/></g>${facade}</svg>`
}
function slot(i,type){
 return `<div class="slot tone${i%3}">${drawing(i)}<span class="tag">${type} placeholder</span></div>`
}
const cards=(count,mode)=>`<div class="grid">${projects.slice(0,count).map(i=>{const inner=`<div class="slot view v${i}">${photo(i)}<span class="tag">${images[i].kind}</span></div><h3>${images[i].title}</h3>${images[i].kind==='Rendering'?'<p>Design visualization</p>':''}`;const wrapped=mode==='page'?`<a class="card" href="projects.html">${inner}</a>`:mode==='image'?`<a class="card" href="${images[i].src}" target="_blank" rel="noopener noreferrer">${inner}</a>`:inner;return `<article>${wrapped}</article>`}).join('')}</div>`
const featured=()=>{const pick=(id,src)=>{const c=galleryCats.find(x=>x[0]===id);return [id,c[1],c[2].find(x=>!src||x[0]===src)]};const items=[pick('exterior','images/exterior-rendering-2.jpg'),pick('bathroom'),pick('kitchen'),['adu','Garage ADU',['images/adu-a-exterior.jpg','Joshua Tree ADU','Rendering']]];return `<div class="grid">${items.map(([id,name,[src,title,kind]])=>`<article><a class="card" href="projects.html#${id}"><div class="slot view"><img src="${src}" alt="${title}"><span class="tag">${kind}</span></div><h3>${name}</h3><p>${title}</p></a></article>`).join('')}</div>`}
const galleryCats=[
 ['interior','Interior Design',[['images/living-stair.jpg','Living room and stair','Photograph'],['images/open-plan.jpg','Open-plan living and dining','Photograph'],['images/open-living-room.jpg','Open living room','Rendering'],['images/stair-and-gallery.jpg','Stair and gallery','Photograph']]],
 ['kitchen','Kitchen Remodeling',[['images/kitchen-oak-waterfall.jpg','Oak and black kitchen with waterfall island','Photograph'],['images/kitchen-dark-skylights.jpg','Dark kitchen with skylights','Photograph'],['images/kitchen-white-shaker.jpg','White shaker kitchen with black counters','Photograph'],['images/kitchen-quartzite-island.jpg','Quartzite waterfall island','Photograph'],['images/kitchen-vaulted.jpg','Vaulted kitchen with skylights','Photograph'],['images/kitchen-gray-island.jpg','Gray kitchen with stone island','Photograph'],['images/kitchen-subway-tile.jpg','White kitchen with gray subway tile','Photograph'],['images/kitchen-black-island.jpg','White kitchen with black island','Photograph'],['images/kitchen-blue.jpg','Blue herringbone kitchen','Photograph'],['images/kitchen-island-wide.jpg','Kitchen with island','Photograph'],['images/kitchen-white.jpg','White kitchen','Photograph'],['images/kitchen-island.jpg','Kitchen island','Photograph'],['images/pale-wood-kitchen.jpg','Pale wood kitchen','Photograph'],['images/joinery-detail.jpg','Island joinery detail','Photograph']]],
 ['bathroom','Bathroom Remodeling',[['images/bath-marble-skylight.jpg','Marble bath with skylight','Photograph'],['images/bath-tub-oak-vanity.jpg','Freestanding tub and oak vanity','Photograph'],['images/bath-black-vanity.jpg','Black vanity with chandelier','Photograph'],['images/bath-powder-brass.jpg','Powder room with brass fixtures','Photograph'],['images/bath-marble-tub.jpg','Marble bath with freestanding tub','Photograph'],['images/bath-backlit-mirrors.jpg','Double vanity with backlit mirrors','Photograph'],['images/bath-long-tub.jpg','Long bath with freestanding tub','Photograph'],['images/bath-tub-wood-floor.jpg','Freestanding tub on wood-look floor','Photograph'],['images/bath-round-mirror.jpg','Round backlit mirror and glass shower','Photograph'],['images/bath-glass-enclosure.jpg','Freestanding tub behind glass','Photograph'],['images/bath-double.jpg','Double-vanity bath','Photograph'],['images/bath-vanity.jpg','Bath with glass shower','Photograph'],['images/bath-long.jpg','Long bath with dark vanity','Photograph'],['images/daylit-bath.jpg','Daylit bath','Photograph'],['images/bath-oak-shower.jpg','Oak vanity and glass shower','Photograph'],['images/bath-round-oak-mirror.jpg','Round mirror and walk-in shower','Photograph'],['images/bath-gray-vanity.jpg','Gray double vanity and freestanding tub','Photograph']]],
 ['stairs','Staircases',[['images/stair-glass-black.jpg','Glass stair rail with black posts','Photograph'],['images/stair-curved-iron.jpg','Curved stair with wrought iron','Photograph'],['images/stair-led-treads.jpg','Stair with lit treads','Photograph'],['images/stair-glass-rail.jpg','Glass and oak stair rail','Photograph'],['images/stair-iron-detail.jpg','Wrought iron balusters and curved first step','Photograph'],['images/stair-skylight.jpg','Stair with skylight and black balusters','Photograph']]],
 ['renovation','Home Renovation',[['images/reno-framing.jpg','Framing in progress','Photograph'],['images/reno-roof.jpg','Roofing in progress','Photograph'],['images/reno-roof-detail.jpg','Roof detail','Photograph']]],
 ['exterior','Addition & Exterior',[['images/hero-elevation.jpg','Front elevation','Rendering'],['images/sunnyvale-elevation.jpg','Sunnyvale Residence','Rendering'],['images/saratoga-elevation.jpg','Saratoga Residence','Rendering'],['images/atherton-elevation.jpg','Atherton Residence','Rendering'],['images/exterior-rendering-1.jpg','Two-story with hip roof','Rendering'],['images/exterior-rendering-2.jpg','Two-story with glass garage door','Rendering']]]
]
const gcard=([src,title,kind])=>`<article><a class="card" href="${src}" target="_blank" rel="noopener noreferrer"><div class="slot view"><img src="${src}" alt="${title}"><span class="tag">${kind}</span></div><h3>${title}</h3><p>${kind==='Rendering'?'Design visualization':'Photograph'}</p></a></article>`
const gsec=([id,name,items])=>`<section class="wrap" id="${id}"><div class="bar"><h2>${name}</h2></div><div class="grid">${items.map(gcard).join('')}</div></section>`
const rows=()=>services.map((s,i)=>`<details id="${s.toLowerCase()}"><summary><small>0${i+1}</small>${s}</summary><p>${descriptions[i]}</p></details>`).join('')
const heading=(note,title,copy)=>`<div class="intro"><small class="over">${note}</small><h1>${title}</h1><p>${copy}</p></div>`
function home(){
 return `<section class="statement"><small class="over">Homee Renovation</small><h1>Design, permit and construction — <span class="dim">one studio for your whole project.</span></h1></section>
 <section class="feature"><a class="flink" href="projects.html" aria-label="View projects"><div class="view"><img src="images/hero-elevation.jpg" alt="Front elevation of a cream stucco house with a dark standing-seam metal roof and wood doors"><span class="tag">Rendering</span></div></a></section>
 <section class="wrap"><div class="bar"><h2>Featured projects</h2>${link(1,'View all projects '+arrow,'more')}</div>${featured()}</section>
 <section class="wrap"><small class="over">About the studio</small><p class="bigline">Spaces for everyday life.</p><div class="cols"><p>Complete architectural services and green building design by licensed professionals — architectural, structural and interior design, using non-toxic or recycled materials wherever the project allows.</p><p>We aim to build beautiful, progressive homes that keep you comfortable while protecting the environment. Communication is the key to our work — we stay with you at every step, until your vision comes to fruition.</p></div></section>
 <section class="wrap"><div class="bar"><h2>Services</h2>${link(2,'All services '+arrow,'more')}</div>${svcrows()}</section>
 <section class="wrap split"><h2>ADU</h2><div><h3>Accessory dwelling units</h3><p class="adu-p">Garage conversions and new detached units — design, permits and construction.</p>${link(3,'Explore ADU concepts '+arrow,'more')}</div></section>
 <section class="cta"><small class="over">Free consultation</small><h2>Let’s talk about<br>your project.</h2>${link(4,'Get in touch '+arrow,'button')}</section>`
}
const concepts=['A','B','C']
const layouts=[
 {name:'Joshua Tree',exterior:'images/adu-a-exterior.jpg',plans:['images/adu-a-plan.jpg']},
 {name:'Yosemite',exterior:'images/adu-b-exterior.jpg',plans:['images/adu-b-plan.jpg']},
 {name:'Two-story',exterior:'images/adu-c-exterior.jpg',plans:['images/adu-c-plan-1.jpg','images/adu-c-plan-2.jpg']}
]
function adu(){
 return heading('ADU','Accessory dwelling units','Explore three concepts. Exteriors are renderings and floor plans are illustrative. Designs and dimensions are subject to verification.')+
 `<div class="jump">${concepts.map(a=>`<a href="#${a}">Concept ${a} \u2193</a>`).join('')}</div>`+
 layouts.map(({name,exterior,plans},i)=>{
  const a=concepts[i]
  return `<section id="${a}" class="concept">
   <div class="concept-head"><div><small class="over">Concept ${a}</small><h2>${name}</h2></div><p class="note">${i===2?'Two-story':'Single-story'} concept \u00b7 Exterior rendering \u00b7 Illustrative plans</p></div>
   <div class="concept-grid">
   <div class="exterior" data-image="${exterior}" data-alt="${name} exterior rendering">${slot(i,'Exterior rendering')}</div>
   <div class="plan-side"><small class="over">Floor plan</small>
   ${plans.map((path,j)=>{
    const label='Floor plan'+(plans.length>1?' '+(j+1):'')
    return `<div class="sheet"><h3>${label}</h3>
     <div class="plan-image" data-image="${path}" data-alt="${name} \u00b7 ${label} (illustrative)">
     <div class="paper"><small>Floor plan placeholder \u00b7 ${a}${plans.length>1?' / '+(j+1):''}</small></div></div></div>`
   }).join('')}<p class="plan-note">Illustrative plans only. Design and dimensions pending verification.</p></div></div></section>`
 }).join('')
}
// Each slot keeps its original fallback until its own local JPEG loads.
function loadConceptImages(){
 const targets=[...document.querySelectorAll('[data-image]')]
 let pending=targets.length
 const initial=location.hash.split('/').pop().replace('#','')
 const start=location.hash
 for(const box of targets){
  const image=new Image()
  image.alt=box.dataset.alt
  function done(){
   if(--pending===0 && box.isConnected && concepts.includes(initial) && location.hash===start)
    document.getElementById(initial).scrollIntoView()
  }
  image.onerror=done
  image.onload=()=>{
   if(box.classList.contains('exterior')){
    const frame=box.querySelector('.slot')
    frame.querySelector('svg').replaceWith(image)
    frame.querySelector('.tag').textContent='Exterior rendering'
   }else{
    const link=document.createElement('a')
    link.href=box.dataset.image
    link.target='_blank'
    link.rel='noopener noreferrer'
    link.className='full-plan'
    link.append(image)
    const hint=document.createElement('span')
    hint.textContent='Open full-size plan ↗'
    link.append(hint)
    box.replaceChildren(link)
   }
   done()
  }
  image.src=box.dataset.image
 }
}

const samples=[
 {id:'sunnyvale',name:'Sunnyvale Residence',city:'Sunnyvale, CA',stories:'Two-story',elevation:'images/sunnyvale-elevation.jpg',floors:[
  ['Ground floor','images/sunnyvale-plan-1.jpg',['Living room','Dining','Kitchen','Pantry','Family','Office / Library','Bedroom #1','Bath #1','Powder','WIC','Entry','Front porch','Garage']],
  ['Upper floor','images/sunnyvale-plan-2.jpg',['Bedroom #2','Bedroom #3','Bedroom #4','Bath #2','Bath #3','Bath #4','WIC','Laundry'] ]]},
 {id:'saratoga',name:'Saratoga Residence',city:'Saratoga, CA',stories:'Single-story',elevation:'images/saratoga-elevation.jpg',floors:[
  ['Floor plan','images/saratoga-plan.jpg',['Master bedroom','Bath','Closet','Master bath','Bedroom #2','Bedroom #3','Bedroom #4','Bathroom','Kitchen','Family room','Dining room','Pantry','Laundry','Office','Back hall','Entry','Covered porch','Garage']]]},
 {id:'atherton',name:'Atherton Residence',city:'Atherton, CA',stories:'Two-story',elevation:'images/atherton-elevation.jpg',floors:[
  ['Ground floor','images/atherton-plan-1.jpg',['Living room','Kitchen & dining','Master bedroom','Master bath','Bedroom 1','Bedroom 2','Office','Entry','Garage']],
  ['Upper floor','images/atherton-plan-2.jpg',['Bedroom','Bathroom','Closet','Open to below']]]}
]
function samplesPage(){
 return heading('Samples','Design samples','Three whole-house design schemes. Exteriors are renderings and floor plans are illustrative. Designs and dimensions are subject to verification.')+
 `<div class="jump">${samples.map(x=>`<a href="#${x.id}">${x.name} \u2193</a>`).join('')}</div>`+
 samples.map((x,i)=>`<section id="${x.id}" class="concept sample">
  <div class="concept-head"><div><small class="over">${x.city}</small><h2>${x.name}</h2></div><p class="note">${x.stories} \u00b7 Exterior rendering \u00b7 Illustrative plans</p></div>
  <a class="card elev" href="${x.elevation}" target="_blank" rel="noopener noreferrer"><div class="slot view"><img src="${x.elevation}" alt="${x.name} exterior rendering"><span class="tag">Rendering</span></div></a>
  <div class="scheme">
   <div class="floor-view">${x.floors.map(([f,src],j)=>`<a class="full-plan pane" href="${src}" target="_blank" rel="noopener noreferrer" data-f="${j}"${j?' hidden':''}><img src="${src}" alt="${x.name} \u00b7 ${f} (illustrative)" loading="lazy"><span>Open full-size plan \u2197</span></a>`).join('')}</div>
   <div class="floor-side">
    <small class="over">Floor plan</small>
    ${x.floors.length>1?`<div class="floors" role="tablist" aria-label="${x.name} floors">${x.floors.map(([f],j)=>`<button type="button" role="tab" data-f="${j}" aria-selected="${!j}">${f}</button>`).join('')}</div>`:`<h3 class="floor-name">${x.floors[0][0]}</h3>`}
    ${x.floors.map(([f,,rooms],j)=>`<ul class="rooms" data-f="${j}"${j?' hidden':''} aria-label="${f}">${rooms.map(r=>`<li>${r}</li>`).join('')}</ul>`).join('')}
    <p class="plan-note">Room names as labeled on the drawings. Illustrative plans only.</p>
   </div>
  </div>
 </section>`).join('')
}
function bindFloors(){
 document.querySelectorAll('.sample').forEach(sec=>{
  const tabs=[...sec.querySelectorAll('[role=tab]')]
  const pick=j=>{
   tabs.forEach(t=>t.setAttribute('aria-selected',t.dataset.f==j))
   sec.querySelectorAll('.pane,.rooms').forEach(el=>el.hidden=el.dataset.f!=j)
  }
  tabs.forEach((t,k)=>{
   t.onclick=()=>pick(t.dataset.f)
   t.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){const n=tabs[(k+d+tabs.length)%tabs.length];n.focus();pick(n.dataset.f)}}
  })
 })
}
function contact(){
 return `<section class="wrap split contact"><div><small class="over">Homee Renovation</small><h1>Contact</h1><p>Questions &amp; estimates</p><p><a class="more" href="tel:+14159611335">(415) 961-1335</a><br><a class="more" href="mailto:info@homeerenovation.com">info@homeerenovation.com</a></p><p>Monday – Friday, 8 am – 5 pm<br>Closed on weekends</p></div><form autocomplete="off"><h2>Project inquiry</h2><p>Opens your email app with a message to info@homeerenovation.com.</p><label>Name<input required maxlength="100" autocomplete="off"></label><label>Email<input required type="email" autocomplete="off"></label><label>Interest<select>${[...services,'ADU','Other'].map(x=>'<option>'+x+'</option>').join('')}</select></label><label>Project description<textarea required rows="4"></textarea></label><button class="button" type="button">Send by email ${arrow}</button><div role="status"></div></form></section>`
}
function render(page){
 document.title=pages[page]+' | Homee Renovation'
 const body=[home,()=>heading('Show case','Projects','Photographs and renderings from Homee Renovation projects. Choose a category to jump to it; select any view to open it full size.')+'<div class="cats">'+galleryCats.map(([id,name])=>`<a href="#${id}">${name}</a>`).join('')+'<a href="adu.html">Garage ADU</a></div>'+galleryCats.map(gsec).join('')+'<section class="wrap" id="adu"><div class="bar"><h2>Garage ADU</h2>'+link(3,'Explore ADU concepts '+arrow,'more')+'</div><div class="grid">'+[['images/adu-a-exterior.jpg','Joshua Tree ADU','Rendering'],['images/adu-b-exterior.jpg','Yosemite ADU','Rendering'],['images/adu-c-exterior.jpg','Two-story ADU','Photograph']].map(gcard).join('')+'</div></section>',()=>heading('Homee Renovation','Services','From the first conversation to construction, explore what each stage involves.')+'<section class="wrap services">'+rows()+link(3,'Explore ADU concepts '+arrow,'more')+'</section>',adu,contact,samplesPage][page]()
 document.body.innerHTML=`<a class="skip" href="#main">Skip to content</a><header>${brand}<button id="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main">${navOrder.map(i=>link(i,pages[i]+(i===4?arrow:''),i===4?'outline':'')).join('')}</nav></header><main id="main">${body}</main><footer><div class="frow">${brand}</div><div class="foot-word">Homee Renovation</div><div class="frow"><small>Design · Permit · Construction</small>${page===4?link(0,'Back home '+arrow,'more'):link(4,'Contact us '+arrow,'more')}</div></footer>`
 const $=s=>document.querySelector(s),menu=$('#menu')
 $(`nav a[href="${paths[page]}.html"]`).setAttribute('aria-current','page')
 function toggle(open){menu.setAttribute('aria-expanded',open);menu.textContent=open?'Close ×':'Menu';$('nav').classList.toggle('open',open)}
 menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')==='false')
 document.onkeydown=e=>{if(e.key==='Escape' && $('nav').classList.contains('open')){toggle(false);menu.focus()}}
 if(page===3)loadConceptImages()
 if(page===5)bindFloors()
 if(page===2)$('details').open=true
 if(page===4){
 const form=$('form'),status=$('[role=status]')
 form.onsubmit=e=>e.preventDefault()
 form.oninput=()=>status.textContent=''
 $('form button').onclick=()=>{if(!form.reportValidity())return;const [n,em,it,d]=Array.from(form.querySelectorAll('input,select,textarea'),x=>x.value.trim());const body='Name: '+n+'\nEmail: '+em+'\nInterest: '+it+'\n\n'+d;location.href='mailto:info@homeerenovation.com?subject='+encodeURIComponent('Project inquiry: '+it)+'&body='+encodeURIComponent(body);status.textContent='Your email app should open with the message ready to send.'}
 }
}

// ---- Presentation layer: interactions only. No copy, pages or images are added here. ----
function enhance(page){
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)]
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches

 // Header turns solid once the page scrolls
 const header=$('header'),onScroll=()=>header.classList.toggle('scrolled',scrollY>12)
 addEventListener('scroll',onScroll,{passive:true});onScroll()

 // Sections ease into place as they enter (always visible, transform only)
 const blocks=$$('main > section, main > .intro, .concept, footer')
 blocks.forEach(b=>b.classList.add('rv'))
 const settle=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');settle.unobserve(x.target)}}),{threshold:.12})
 blocks.forEach(b=>{const r=b.getBoundingClientRect();if(r.top<innerHeight*.9)b.classList.add('in');else settle.observe(b)})

 // Missing local images keep the site's own drafting placeholder
 $$('.slot.view img').forEach((img,i)=>{
  const miss=()=>{
   const slot=img.closest('.slot'),tag=slot.querySelector('.tag')
   slot.classList.add('tone'+(i%3),'missing')
   img.replaceWith(document.createRange().createContextualFragment(drawing(i)))
   if(tag&&!/placeholder$/.test(tag.textContent))tag.textContent+=' placeholder'
   const a=slot.closest('a.card[target]');if(a){a.removeAttribute('href');a.removeAttribute('target');a.setAttribute('aria-disabled','true')}
   if(page===1){
    const card=slot.closest('article'),sec=card&&card.closest('section[id]')
    if(card)card.remove()
    if(sec&&!sec.querySelector('article')){sec.hidden=true;const chip=document.querySelector(`.cats a[href="#${sec.id}"]`);if(chip)chip.hidden=true}
   }
  }
  if(img.complete&&img.naturalWidth===0)miss();else img.addEventListener('error',miss,{once:true})
 })

 // Homepage hero: drag across the elevation to compare a line drawing with the rendering
 const view=$('.feature .view'),hero=view&&view.querySelector('img')
 if(hero){
  document.body.insertAdjacentHTML('beforeend','<svg class="defs" aria-hidden="true" focusable="false"><filter id="bp" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/><feGaussianBlur stdDeviation=".7"/><feConvolveMatrix order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" preserveAlpha="true"/><feComponentTransfer><feFuncR type="linear" slope="6" intercept="-.04"/><feFuncG type="linear" slope="6.4" intercept="-.03"/><feFuncB type="linear" slope="7" intercept="-.02"/></feComponentTransfer><feComposite result="lines"/><feFlood flood-color="#0f2740"/><feBlend in="lines" mode="screen"/></filter></svg>')
  const start=()=>{
   hero.draggable=false
   const fl=view.closest('a');fl.draggable=false;fl.addEventListener('dragstart',e=>e.preventDefault())
   const sketch=document.createElement('div');sketch.className='sketch'
   const copy=hero.cloneNode();copy.alt='';copy.removeAttribute('src');copy.src=hero.currentSrc||hero.src;sketch.append(copy)
   const line=document.createElement('span');line.className='split-line'
   const knob=document.createElement('button');knob.type='button';knob.className='handle'
   knob.setAttribute('role','slider');knob.setAttribute('aria-label','Drawing and rendering');knob.setAttribute('aria-valuemin','0');knob.setAttribute('aria-valuemax','100')
   knob.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 6 3 12l6 6M15 6l6 6-6 6"/></svg>'
   view.prepend(sketch);sketch.after(line,knob)
   let p=50,drag=null,auto=true
   const set=v=>{p=Math.max(0,Math.min(100,v));view.style.setProperty('--p',p+'%');knob.setAttribute('aria-valuenow',Math.round(p))}
   const at=e=>{const r=view.getBoundingClientRect();set((e.clientX-r.left)/r.width*100)}
   // Only the handle moves the divider: press on it, drag left or right, release to stop
   knob.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();auto=false;drag=e.pointerId;knob.setPointerCapture(e.pointerId);knob.classList.add('grabbing')})
   knob.addEventListener('pointermove',e=>{if(drag===e.pointerId)at(e)})
   const up=e=>{if(drag!==e.pointerId)return;drag=null;knob.classList.remove('grabbing');if(knob.hasPointerCapture(e.pointerId))knob.releasePointerCapture(e.pointerId)}
   knob.addEventListener('pointerup',up);knob.addEventListener('pointercancel',up);knob.addEventListener('lostpointercapture',()=>{drag=null;knob.classList.remove('grabbing')})
   fl.addEventListener('click',e=>{if(e.target.closest('.handle'))e.preventDefault()})
   knob.addEventListener('keydown',e=>{const k={ArrowLeft:-5,ArrowRight:5}[e.key];if(k){auto=false;set(p+k);e.preventDefault()}})
   set(still?50:94)
   if(!still)setTimeout(()=>{const t0=performance.now(),run=now=>{if(!auto)return;const k=Math.min(1,(now-t0)/2400);set(94-44*(1-(1-k)**3));if(k<1)requestAnimationFrame(run)};requestAnimationFrame(run)},600)
  }
  if(hero.complete&&hero.naturalWidth)start();else hero.addEventListener('load',start,{once:true})
 }

 // Category and concept links follow the section in view
 const spy=$$('.cats a[href^="#"], .jump a[href^="#"]')
 if(spy.length){
  const map=new Map(spy.map(a=>[a.getAttribute('href').slice(1),a]))
  const watch=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){spy.forEach(a=>a.removeAttribute('aria-current'));map.get(x.target.id)?.setAttribute('aria-current','true')}}),{rootMargin:'-35% 0px -55% 0px'})
  map.forEach((a,id)=>{const s=document.getElementById(id);if(s)watch.observe(s)})
 }

 // Full-screen viewer for project photos and ADU plans (links still open the file without script)
 const lb=document.createElement('dialog');lb.className='lb'
 lb.innerHTML='<img alt=""><div class="lb-bar"><button type="button" data-d="-1" aria-label="Previous">\u2039</button><p></p><div><button type="button" data-d="1" aria-label="Next">\u203a</button><button type="button" data-x aria-label="Close">\u00d7</button></div></div>'
 document.body.append(lb)
 const big=lb.querySelector('img'),cap=lb.querySelector('p')
 let set=[],at=0
 const items=()=>$$('a.card[target] img, a.full-plan img').filter(i=>i.naturalWidth)
 const label=img=>{const c=img.closest('article');if(!c)return img.alt;const h=c.querySelector('h3'),t=c.querySelector('.tag');return [h&&h.textContent,t&&t.textContent].filter(Boolean).join(' \u00b7 ')}
 const show=i=>{at=(i+set.length)%set.length;const img=set[at];big.src=img.currentSrc||img.src;big.alt=img.alt;cap.textContent=label(img)}
 document.addEventListener('click',e=>{
  const a=e.target.closest('a.card[target], a.full-plan');if(!a)return
  const img=a.querySelector('img');if(!img||!img.naturalWidth)return
  e.preventDefault();set=items();show(set.indexOf(img));if(!lb.open)lb.showModal()
 })
 lb.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.dataset.d)show(at+ +b.dataset.d);else if(b||e.target===lb)lb.close()})
 lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(at-1);if(e.key==='ArrowRight')show(at+1)})
}

const current=Math.max(0,paths.indexOf(location.pathname.split('/').pop().split('.')[0]))
render(current)
enhance(current)
