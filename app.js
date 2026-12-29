"use strict";
/* FrameForge Animation — Dhaka animation studio. Accounts, quotes, orders and
   saved work live only in this browser (localStorage, ff_ keys). */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem("ff_"+k);return v?JSON.parse(v):d}catch(e){return d}},
set(k,v){try{localStorage.setItem("ff_"+k,JSON.stringify(v))}catch(e){}}};
const taka=n=>"৳"+Math.round(n).toLocaleString("en-IN");
const uid=p=>p+"-"+Math.random().toString(36).slice(2,8).toUpperCase();
const emailOk=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
const phoneOk=p=>/^01[3-9]\d{8}$/.test(String(p).replace(/[\s-]/g,""));
const fmtDate=d=>new Date(d).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
const qs=k=>new URLSearchParams(location.search).get(k);
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}
t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3600)}
async function hashPw(pw,salt){
  try{const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+"::"+pw));
  return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}
  catch(e){let h=5381;const s=salt+"::"+pw;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return "fb"+h.toString(16)}}
const users=()=>store.get("users",[]);
const session=()=>store.get("session",null);
const me=()=>{const s=session();return s?users().find(u=>u.email===s)||null:null};
const savedIds=()=>store.get("saved",[]);
const basket=()=>store.get("basket",[]);

/* ---------------- studio data ---------------- */
const STUDIO={name:"FrameForge Animation",founded:2016,
address:"Level 7, House 42, Road 11, Banani, Dhaka 1213",phone:"+880 1712-884510",
email:"hello@frameforge.studio",hours:"Sun–Thu, 10:00 AM – 7:00 PM"};
const CATS=["2D Animation","3D Animation","Motion Graphics","Explainer","TV Commercial","Kids Series","VFX"];
const PROJECTS=[
{id:"tuntuni-tales",title:"Tuntuni Tales",client:"Rongdhonu Kids TV",cat:"Kids Series",style:"2D cut-out",year:2026,dur:660,img:"images/kids-reading.jpg",frames:"24 fps · 13 episodes",
brief:"A gentle Bangla story-time series for ages 4–7, built around a brave little tailor bird and the river village she calls home.",
approach:"Hand-drawn character rigs in Toon Boom Harmony, watercolour backgrounds painted in-house, and a 13-episode pipeline that delivered one finished episode every nine days.",
credits:"Director Nusrat Jahan · Lead animator Arif Chowdhury · Voice Riya Sen · Music Tanvir Audio Lab",
results:"2.1M views in the first month, a second season commissioned, and a Bangladesh Shishu Academy commendation for children's storytelling."},
{id:"sneaker-launch",title:"Velocity One Launch Film",client:"StrideFoot BD",cat:"TV Commercial",style:"3D product",year:2026,dur:45,img:"images/sneaker.jpg",frames:"25 fps · 45 sec cut",
brief:"A high-energy launch film for a running shoe, shot and animated to feel like one continuous sprint through Dhaka at dawn.",
approach:"Photogrammetry scan of the shoe, Houdini cloth and particle work for the lace trails, finished with a full CG city fly-through matched to live plates.",
credits:"Creative director Farhan Kabir · 3D lead Priya Das · Compositing FrameForge VFX unit",
results:"Aired on four national channels during the Eid campaign; the shoe sold out its first production run in eleven days."},
{id:"fintech-explainer",title:"How PocketBank Works",client:"PocketBank Ltd",cat:"Explainer",style:"Flat vector",year:2026,dur:90,img:"images/network.jpg",frames:"24 fps · 90 sec",
brief:"Ninety seconds to explain mobile savings, instant transfers and micro-loans to first-time smartphone users, in Bangla and English.",
approach:"A friendly flat-vector world with one recurring character, large readable type, and every screen interaction redrawn frame by frame from the real app.",
credits:"Script FrameForge writers' room · Design Sadia Rahman · Voice Bangla: Riya Sen, English: Daniel Gomes",
results:"Onboarding completion rose 38% in the quarter after launch; the film now runs in 1,400 agent outlets nationwide."},
{id:"cassette-days",title:"Cassette Days",client:"RetroWave Records",cat:"Motion Graphics",style:"Retro collage",year:2025,dur:180,img:"images/cassette.jpg",frames:"24 fps · music video",
brief:"An animated music video celebrating the mixtape era — rewind pencils, handwritten tracklists and all.",
approach:"Stop-motion textures scanned from real cassettes, collage animation in After Effects, and a colour script that moves from monsoon grey to festival yellow.",
credits:"Director Arif Chowdhury · Collage artist Mitu Akter · Edit FrameForge post unit",
results:"Premiered at the Dhaka International Film Festival shorts programme and passed 900K streams in six weeks."},
{id:"padma-bridge",title:"Crossing the Padma",client:"National Documentary Unit",cat:"3D Animation",style:"Arch-viz 3D",year:2025,dur:240,img:"images/city-aerial.jpg",frames:"25 fps · 4 min sequence",
brief:"A four-minute animated sequence showing how a great river bridge is engineered, for a prime-time documentary special.",
approach:"Engineering drawings rebuilt as accurate 3D models, phased construction animation, and river-flow simulation for the monsoon current shots.",
credits:"3D lead Priya Das · Technical direction Imran Hossain · Narration recorded at FrameForge Sound",
results:"Broadcast to an estimated 6M viewers; the sequence is now used in BUET civil-engineering lectures."},
{id:"star-ferry",title:"The Star Ferry",client:"Rongdhonu Kids TV",cat:"Kids Series",style:"2D hand-drawn",year:2025,dur:540,img:"images/milkyway.jpg",frames:"24 fps · 9 min pilot",
brief:"A bedtime pilot about a little ferry that carries sleepy stars across the night sky to the river below.",
approach:"Frame-by-frame hand-drawn animation on digital paper, a limited indigo-and-gold palette, and a lullaby score recorded with a children's choir.",
credits:"Director Nusrat Jahan · Backgrounds Mitu Akter · Music Tanvir Audio Lab",
results:"Selected for two international children's film festivals; series order signed for 2027."},
{id:"guitar-hero",title:"Strings of the City",client:"BaulBeat Festival",cat:"Motion Graphics",style:"Kinetic type",year:2025,dur:60,img:"images/guitar.jpg",frames:"24 fps · 60 sec opener",
brief:"A festival opener that turns dotara strings into city streets and guitar riffs into rickshaw bells.",
approach:"Kinetic typography locked to the headline track's tempo, hand-inked transitions, and a 12-metre LED wall version rendered at 4K.",
credits:"Motion lead Sadia Rahman · Sound design FrameForge Sound",
results:"Played to 18,000 festival-goers; the opener was licensed by two regional music channels."},
{id:"paint-brand",title:"Colour Outside",client:"RongTuli Paints",cat:"TV Commercial",style:"Mixed media",year:2025,dur:30,img:"images/abstract-paint.jpg",frames:"25 fps · 30 sec",
brief:"Thirty seconds of pure colour for a paint brand that wanted to own the festival season.",
approach:"Real paint filmed at 240 fps, then extended with simulated pigment in Houdini so every splash lands exactly on the beat.",
credits:"Director Farhan Kabir · Simulation Priya Das · Grade FrameForge post unit",
results:"Brand recall up 24 points in post-campaign tracking; shortlisted for a national advertising award."},
{id:"health-series",title:"Doctor Apa Explains",client:"ShasthoSheba Foundation",cat:"Explainer",style:"2D character",year:2024,dur:300,img:"images/mother-baby.jpg",frames:"24 fps · 6 films",
brief:"Six short films on maternal health, designed for clinic waiting rooms and community health workers' tablets.",
approach:"Warm character animation, Bangla voiceover tested with rural audiences, and subtitles in large type for low-literacy viewers.",
credits:"Director Nusrat Jahan · Medical review ShasthoSheba clinical team · Voice Riya Sen",
results:"Shown in 320 clinics; the foundation reports a measurable rise in antenatal visit bookings in covered districts."},
{id:"dice-quest",title:"Dice Quest Trailer",client:"PixelPlay Games",cat:"3D Animation",style:"Stylised 3D",year:2024,dur:75,img:"images/dice.jpg",frames:"30 fps · game trailer",
brief:"A cinematic trailer for a board-game-meets-RPG mobile title, built from the game's own character models.",
approach:"Game assets re-rigged for film-quality acting, dynamic dice physics for the hero roll, and a grade matched to the in-game art.",
credits:"3D lead Priya Das · Animation Arif Chowdhury · Sound FrameForge Sound",
results:"400K wishlists in launch week; the trailer was featured on the app store's games page."},
{id:"vfx-city",title:"Neon Monsoon",client:"Chhaya Films",cat:"VFX",style:"CG environments",year:2024,dur:1500,img:"images/vfx-overlay.jpg",frames:"24 fps · 214 shots",
brief:"214 VFX shots for a near-future Dhaka thriller — flooded streets, holographic signage and one very large storm.",
approach:"Full CG environment extensions, rain and flood simulation, and an on-set VFX supervision team across 38 shooting days.",
credits:"VFX supervisor Imran Hossain · Compositing FrameForge VFX unit · DI FrameForge post unit",
results:"The film opened at number one nationally; our storm sequence was singled out in every major review."},
{id:"school-count",title:"Count With Chumki",client:"Pathshala Learning",cat:"Kids Series",style:"2D cut-out",year:2024,dur:420,img:"images/classroom.jpg",frames:"24 fps · 26 episodes",
brief:"Twenty-six numeracy episodes for pre-primary classrooms, aligned to the national curriculum.",
approach:"A repeatable cut-out rig system that let a small team finish an episode a week without losing the hand-made warmth teachers asked for.",
credits:"Director Nusrat Jahan · Education consultant Pathshala Learning · Songs Tanvir Audio Lab",
results:"Adopted by 2,300 schools; independent assessment showed counting confidence up across all pilot districts."},
{id:"bank-security",title:"Safe Hands",client:"PocketBank Ltd",cat:"Explainer",style:"Flat vector",year:2024,dur:60,img:"images/code-screen.jpg",frames:"24 fps · 60 sec",
brief:"A fraud-awareness film teaching customers to spot fake calls and messages asking for PIN codes.",
approach:"Real scam scripts dramatised with vector characters, ending on one memorable rule repeated three ways.",
credits:"Script FrameForge writers' room · Design Sadia Rahman",
results:"Customer-reported fraud attempts fell 31% in the following two quarters."},
{id:"tea-garden",title:"From Leaf to Cup",client:"Sylhet Tea Co.",cat:"2D Animation",style:"Watercolour",year:2023,dur:120,img:"images/paint-swirl.jpg",frames:"24 fps · 2 min brand film",
brief:"A two-minute brand film following a tea leaf from Sylhet's gardens to a Dhaka breakfast table.",
approach:"Watercolour backgrounds scanned at 600 dpi, gentle parallax camera moves, and steam animated frame by frame.",
credits:"Director Arif Chowdhury · Backgrounds Mitu Akter",
results:"The film anchors the brand's export presentations in nine countries."},
{id:"clapper-doc",title:"Making Of: River City",client:"Chhaya Films",cat:"Motion Graphics",style:"Title design",year:2023,dur:95,img:"images/clapper.jpg",frames:"25 fps · titles + graphics",
brief:"Main titles and documentary graphics package for a behind-the-scenes series on Bangladeshi cinema.",
approach:"A clapperboard motif that opens into each episode's world, with archival stills treated as animated collage.",
credits:"Motion lead Sadia Rahman · Archive research Chhaya Films",
results:"The package won Best Title Design at a regional broadcast awards ceremony."},
{id:"blocks-world",title:"Build It, Bhaiya!",client:"Rongdhonu Kids TV",cat:"Kids Series",style:"3D toon",year:2023,dur:600,img:"images/kids-blocks.jpg",frames:"25 fps · 13 episodes",
brief:"A construction-themed 3D series where two siblings solve neighbourhood problems one block at a time.",
approach:"Toon-shaded 3D with squash-and-stretch rigs, rendered on our in-house farm at a steady one episode per twelve days.",
credits:"Director Farhan Kabir · 3D lead Priya Das · Voice cast FrameForge Sound",
results:"Renewed twice; toy line launched with a national retailer in 2025."},
{id:"arch-flythrough",title:"Banani Tower Fly-Through",client:"Nirman Developers",cat:"3D Animation",style:"Arch-viz 3D",year:2023,dur:110,img:"images/storyboard-wall.jpg",frames:"30 fps · 4K master",
brief:"A sales-gallery fly-through for a Banani residential tower, from street level to rooftop garden.",
approach:"Architectural models lit for three times of day, animated residents for scale, and a 4K master for the gallery video wall.",
credits:"3D lead Priya Das · Lighting Imran Hossain",
results:"The gallery reported its fastest sell-out of three-bedroom units in the developer's history."},
{id:"sound-logo",title:"Sonic Identity Suite",client:"Dhaka FM 91.2",cat:"Motion Graphics",style:"Audio-reactive",year:2023,dur:30,img:"images/sound-mixer.jpg",frames:"24 fps · 12 idents",
brief:"Twelve audio-reactive idents that give a radio station a moving face for social video.",
approach:"Waveform-driven geometry in After Effects, a strict two-colour system, and templates the station's own team can reuse.",
credits:"Motion lead Sadia Rahman · Audio identity Tanvir Audio Lab",
results:"Social video engagement doubled within a month of the new identity."}];
const SERVICES=[
{id:"2d",name:"2D Animation",img:"images/pencils.jpg",from:4500,unit:"per finished second",time:"3–8 weeks",
desc:"Hand-drawn and cut-out character animation with the warmth only a pencil line carries — series, shorts and brand films.",
points:["Character design & rigging","Storyboard & animatic","Bangla & English voiceover","Broadcast & social masters"]},
{id:"3d",name:"3D Animation",img:"images/render-desk.jpg",from:9000,unit:"per finished second",time:"5–12 weeks",
desc:"Stylised or photoreal 3D for product films, arch-viz, game trailers and series, rendered on our in-house farm.",
points:["Modelling, rigging & texturing","Lighting & render farm","Product & arch-viz films","Game cinematics"]},
{id:"motion",name:"Motion Graphics",img:"images/abstract-paint.jpg",from:2500,unit:"per finished second",time:"1–4 weeks",
desc:"Kinetic type, logo animation, title design and social-first motion systems that make brands move with intent.",
points:["Logo & identity animation","Title sequences","Social video toolkits","Infographic animation"]},
{id:"explainer",name:"Explainer Videos",img:"images/storyboard.jpg",from:3500,unit:"per finished second",time:"2–5 weeks",
desc:"Script-to-screen explainers that turn complicated products into ninety seconds anyone can follow.",
points:["Script & voice casting","Flat vector or character style","Subtitles in Bangla & English","Versioning for every platform"]},
{id:"tvc",name:"TV Commercials",img:"images/clapper.jpg",from:12000,unit:"per finished second",time:"4–10 weeks",
desc:"Full animated commercials from first board to broadcast master, including channel delivery paperwork.",
points:["Concept & storyboard","Animation & compositing","Sound design & mix","Broadcast masters & clearance"]},
{id:"kids",name:"Kids Series",img:"images/kids-craft.jpg",from:6000,unit:"per finished second",time:"Season pipelines",
desc:"Original children's series with curriculum-aware writing, lovable rigs and a pipeline built for weekly episodes.",
points:["Series bible & character design","Episode pipeline & direction","Songs & voice cast","Educational consultancy"]},
{id:"vfx",name:"VFX & Compositing",img:"images/camera-silhouette.jpg",from:15000,unit:"per finished second",time:"Shot-based",
desc:"CG environments, simulations and seamless compositing for film and streaming, supervised on set when needed.",
points:["On-set VFX supervision","CG environments & simulation","Clean-up & compositing","DI & final grade"]},
{id:"sound",name:"Voice & Sound",img:"images/voice-mic.jpg",from:18000,unit:"per session",time:"2–7 days",
desc:"Casting, recording and mixing in our Banani studio — Bangla, English and regional voices with direction included.",
points:["Voice casting & direction","Studio recording","Sound design & foley","Final mix & mastering"]}];
const PACKAGES=[
{id:"launch",name:"Launch Film",price:185000,img:"images/tablet-desk.jpg",tag:"For startups & new products",
points:["60-second explainer or brand film","Script, storyboard & voiceover","2 revision rounds included","Bangla + English versions","Delivery in 4 weeks"]},
{id:"campaign",name:"Campaign Suite",price:420000,img:"images/team-table.jpg",tag:"For brands that advertise",pop:true,
points:["30-second TV commercial","6 social cut-downs (15s / 6s)","Logo animation & sonic ident","3 revision rounds included","Broadcast masters & clearance"]},
{id:"series",name:"Series Pilot",price:950000,img:"images/kids-blocks.jpg",tag:"For channels & streamers",
points:["9–11 minute pilot episode","Series bible & character design","Original theme song","Voice cast & full sound mix","Season production plan"]}];
const TEAM=[
{name:"Nusrat Jahan",role:"Co-founder · Animation Director",img:"images/artist-desk.jpg",bio:"Fifteen years directing children's series across South Asia; believes every frame should earn its place."},
{name:"Farhan Kabir",role:"Co-founder · Creative Director",img:"images/team-laugh.jpg",bio:"Former agency creative who now boards every commercial himself before a single frame is drawn."},
{name:"Priya Das",role:"Head of 3D",img:"images/render-desk.jpg",bio:"Runs the render farm and the 3D team; specialises in product films that make hardware look heroic."},
{name:"Arif Chowdhury",role:"Lead 2D Animator",img:"images/hero-studio.jpg",bio:"Hand-drawn specialist whose pencil tests are studio legend; mentors our junior animators."},
{name:"Sadia Rahman",role:"Motion Design Lead",img:"images/whiteboard.jpg",bio:"Kinetic type obsessive; builds motion systems brands can run themselves after handover."},
{name:"Imran Hossain",role:"VFX Supervisor",img:"images/edit-desk.jpg",bio:"On-set supervisor and simulation artist; flooded a CG Dhaka three times and counting."},
{name:"Mitu Akter",role:"Background & Colour Artist",img:"images/sketchbook.jpg",bio:"Watercolour backgrounds scanned at 600 dpi; keeper of the studio's colour scripts."},
{name:"Riya Sen",role:"Voice Director",img:"images/voice-mic.jpg",bio:"Casts and directs every voice session; the voice of Tuntuni herself."}];
const ROLES=[
{id:"anim2d",title:"2D Animator (Mid-level)",dept:"Animation",type:"Full-time · Banani studio",pay:"৳55,000–75,000 / month",
desc:"Animate character scenes for our kids series pipeline in Toon Boom Harmony, working from director-approved layouts.",
needs:["3+ years production experience","Strong drawing & acting sense","Toon Boom Harmony proficiency"]},
{id:"anim3d",title:"3D Generalist",dept:"3D",type:"Full-time · Banani studio",pay:"৳70,000–95,000 / month",
desc:"Model, light and render product and arch-viz films in Blender and Houdini alongside our Head of 3D.",
needs:["Blender + one DCC of choice","Portfolio of finished films","Render-farm awareness"]},
{id:"motion",title:"Motion Designer",dept:"Motion Graphics",type:"Full-time · Hybrid",pay:"৳50,000–70,000 / month",
desc:"Design and animate brand motion systems, titles and social toolkits in After Effects.",
needs:["After Effects + Illustrator fluency","Typography-first portfolio","Fast, clean versioning"]},
{id:"story",title:"Storyboard Artist",dept:"Pre-production",type:"Contract · 6 months",pay:"৳45,000–60,000 / month",
desc:"Board commercials and explainer films from scripts, pitching boards directly to clients with our directors.",
needs:["Fast, readable drawing","Camera & staging knowledge","Storyboard Pro a plus"]},
{id:"producer",title:"Production Coordinator",dept:"Production",type:"Full-time · Banani studio",pay:"৳40,000–55,000 / month",
desc:"Keep schedules, artists and clients in sync across three concurrent productions; own the weekly client update.",
needs:["Studio or agency experience","Spreadsheet fluency","Calm under deadline pressure"]},
{id:"sound",title:"Sound Designer",dept:"Sound",type:"Full-time · Banani studio",pay:"৳45,000–65,000 / month",
desc:"Design, record and mix sound for animation in our studio — foley, effects and final broadcast mixes.",
needs:["Pro Tools or Reaper fluency","Foley recording experience","Broadcast loudness standards"]}];
const POSTS=[
{id:"cost-guide",title:"What does animation actually cost in Bangladesh?",cat:"Pricing",date:"2026-12-18",mins:6,img:"images/storyboard.jpg",
body:["Every week a client asks us for a price before they have a script. The honest answer: animation is priced by the finished second, and the second's price depends on how much moves, how many characters act, and how detailed the world is.","A flat-vector explainer second might cost ৳3,500. A hand-drawn character second with dialogue can pass ৳6,000. Photoreal 3D product work starts around ৳9,000 and climbs with simulation. None of these numbers are mysterious once you see the crew list behind a single second: board artist, designer, animator, clean-up, colour, compositing, sound.","Our advice is always the same — fix the message first, then the duration, then the style. A tight 45 seconds beats a rambling 90 every time, and it costs half as much. Use the estimator on our pricing page for a realistic range before you brief any studio, including us."]},
{id:"storyboard-first",title:"Why we storyboard everything (even 6-second ads)",cat:"Process",date:"2026-11-27",mins:4,img:"images/storyboard-wall.jpg",
body:["A storyboard is the cheapest place to change your mind. Moving a character in a pencil board costs minutes; moving her after animation costs days.","Even for six-second social cut-downs we board every shot. The board becomes the contract between client and studio: this framing, this action, this logo moment. Approvals happen on paper, where they belong.","Clients sometimes worry boards slow things down. In nine years we have found the opposite — projects with approved boards finish on schedule; projects without them finish in revision rounds."]},
{id:"kids-writing",title:"Writing for kids who watch on phones",cat:"Kids Series",date:"2026-11-09",mins:5,img:"images/kids-reading.jpg",
body:["Most of our young audience meets Tuntuni on a parent's phone, in a rickshaw, with the sound half down. That changes how we write: bigger expressions, clearer silhouettes, stories that read without dialogue.","We test every episode muted before it ships. If the joke lands silently, it lands anywhere. Songs carry the teaching points because rhythm survives bad speakers.","None of this means dumbing down. Children are the most honest critics in the world — they simply leave. Our job is to be worth staying for."]},
{id:"render-farm",title:"Inside our render farm: 40 machines, one deadline",cat:"3D",date:"2026-10-21",mins:5,img:"images/render-desk.jpg",
body:["Our farm is forty machines in a cooled room behind the studio, and it renders while Dhaka sleeps. A single 3D commercial frame can take eleven minutes; at 25 frames a second, arithmetic becomes destiny.","We schedule renders like flights — priority lanes for client deadlines, overnight slots for series episodes, and a strict rule that no shot enters the farm without a lighting approval.","The farm also changed our creative choices. When rendering is predictable, directors ask for braver shots."]},
{id:"voice-casting",title:"Casting Bangla voices: a director's notes",cat:"Sound",date:"2026-10-02",mins:4,img:"images/voice-mic.jpg",
body:["A great animation voice is an actor first and a voice second. We cast for timing and warmth, then record with the storyboard on screen so every line has a face to play to.","For children's series we record the cast together whenever possible. Children can hear the difference between people talking to each other and people talking at a microphone.","And yes — we always record three takes of the laugh. The third one is usually the keeper."]},
{id:"explainer-mistakes",title:"Five explainer mistakes that cost you customers",cat:"Explainer",date:"2026-09-14",mins:6,img:"images/whiteboard.jpg",
body:["Mistake one: starting with your company history. Nobody's problem is your founding year. Start with the viewer's problem, in their words.","Mistake two: reading the website aloud. If the script works as a brochure, it fails as a film. Write for ears, then design for eyes.","Mistakes three to five: too many features, no single memorable rule, and a call to action that asks for everything at once. Ninety seconds, one problem, one rule, one next step — that is the whole recipe."]},
{id:"hand-drawn",title:"Hand-drawn in a render-farm world",cat:"2D Animation",date:"2026-08-26",mins:5,img:"images/pencils.jpg",
body:["Every few months someone asks if hand-drawn animation is finished. Then a client sees a pencil test and goes quiet in the good way.","Digital tools changed our pipeline — paperless drawing, instant playback, colour at a click — but the acting still comes from a hand deciding where a line goes. Audiences feel that decision.","We run both pipelines under one roof and choose per story. The question is never which technique is newer; it is which one the story wants."]},
{id:"brief-guide",title:"How to brief an animation studio (and get a real quote)",cat:"Process",date:"2026-08-05",mins:5,img:"images/client-meeting.jpg",
body:["A good brief fits on one page: who is it for, what must they feel or do, where will it run, how long, and what is the deadline. Add two references you love and one you hate — the hate is often more useful.","Budget honesty helps everyone. A studio that knows your range will design to it instead of guessing and disappointing you.","Our quote form asks exactly these questions, in this order, because nine years of projects taught us they are the ones that matter."]}];
const FAQS=[
{q:"How much does an animated video cost?",a:"It depends on style and duration. As a guide: motion graphics from ৳2,500 per finished second, explainers from ৳3,500, 2D character animation from ৳4,500, 3D from ৳9,000 and TV commercials from ৳12,000. A typical 60-second explainer lands between ৳1,80,000 and ৳2,60,000 including script and voiceover. Use the estimator on our pricing page for a range tailored to your project."},
{q:"How long does production take?",a:"A 60-second explainer takes 3–5 weeks from approved script. A 30-second TV commercial takes 4–10 weeks depending on technique. Kids series run on season pipelines — one finished episode every 9–12 days once production is rolling. Rush schedules are possible for some styles; tell us your deadline in the quote form and we will be honest about feasibility."},
{q:"What do you need from us to start?",a:"A one-page brief: audience, message, where the film will run, duration, deadline and budget range. References you love (and one you hate) help enormously. If you only have an idea, book a free 30-minute call and we will shape the brief together."},
{q:"Do you write the script and cast voices?",a:"Yes. Scriptwriting, Bangla and English voice casting, recording and mixing all happen in-house. You approve the script and hear voice options before we record a single line."},
{q:"How many revisions are included?",a:"Every project includes structured approval stages — script, storyboard, design, animatic, animation — so surprises are rare. Packages include 2–3 revision rounds at the animation stage; extra rounds are quoted transparently before we start them."},
{q:"Who owns the finished film and characters?",a:"You own the finished film and its use in the agreed media. Character and series IP for original commissions is transferred on final payment unless we agree a co-production. Our working files stay with the studio; project archives are kept for five years."},
{q:"Can you match our existing brand style?",a:"Yes — send your brand guidelines and we will build the motion language around them, including logo animation and a reusable social toolkit your team can run after handover."},
{q:"What are your payment terms?",a:"A 30% booking deposit reserves your production slot, 40% is due at animatic approval, and the final 30% on delivery of masters. We accept bank transfer, bKash and Nagad for deposits, and issue VAT-compliant invoices."},
{q:"Do you work with clients outside Bangladesh?",a:"Regularly. About a third of our work is for clients in the Gulf, Malaysia and the UK, with reviews over video call and delivery through secure links. Time-zone overlap with Dhaka makes same-day feedback easy."},
{q:"Can we visit the studio?",a:"Please do. We are on Level 7, House 42, Road 11, Banani, Dhaka 1213, open Sunday to Thursday, 10 AM to 7 PM. Book through the contact page so a director can walk you through current productions."}];
const CLIENTS=["Rongdhonu Kids TV","PocketBank Ltd","StrideFoot BD","Chhaya Films","Pathshala Learning","Sylhet Tea Co.","Dhaka FM 91.2","Nirman Developers","ShasthoSheba Foundation","PixelPlay Games"];
const AWARDS=[
["Best Children's Series","Bangladesh Shishu Academy Commendation","2026"],
["Best Title Design","Regional Broadcast Awards","2023"],
["Official Selection — Shorts","Dhaka International Film Festival","2025"],
["Shortlisted — Film Craft","National Advertising Awards","2025"]];
const TESTIMONIALS=[
{q:"FrameForge turned our onboarding into a film customers actually finish. Completion jumped 38% and our agents ask for the Bangla version by name.",n:"Head of Product, PocketBank Ltd"},
{q:"They boarded the whole commercial before animating a frame, so approval meetings were calm and the film landed exactly as promised — on the Eid deadline.",n:"Marketing Director, StrideFoot BD"},
{q:"Tuntuni Tales is the first local series our young viewers ask for by character name. Season two was an easy yes.",n:"Programming Head, Rongdhonu Kids TV"}];

/* ---------------- layout ---------------- */
const NAV=[["work.html","Work"],["services.html","Services"],["pricing.html","Pricing"],["process.html","Process"],["about.html","About"],["careers.html","Careers"],["blog.html","Insights"],["contact.html","Contact"]];
function layout(page,html){
  const u=me(),b=basket().length;
  const nav=NAV.map(([h,t])=>`<a href="${h}" class="${page===h?"on":""}">${t}</a>`).join("");
  const ticker="NOW BOOKING · EID CAMPAIGN SLOTS OPEN · 2D / 3D / MOTION / VFX · BANANI, DHAKA · SHOWREEL 2026 READY · ";
  return `<div class="filmstrip"></div>
  <header class="site"><div class="wrap nav">
    <a class="logo" href="index.html"><span class="logo-mark">FF</span><span>FrameForge<small>ANIMATION STUDIO</small></span></a>
    <nav class="main" id="mainNav">${nav}</nav>
    <div class="nav-actions">
      <a class="icon-btn" href="quote.html" aria-label="Quote basket" title="Quote basket">🧺${b?`<span class="badge-dot">${b}</span>`:""}</a>
      <button class="icon-btn" id="themeBtn" aria-label="Toggle theme" title="Light / dark">${document.documentElement.dataset.theme==="light"?"🌙":"☀️"}</button>
      ${u?`<a class="btn sm" href="dashboard.html">${esc(u.name.split(" ")[0])}'s Studio</a>`
         :`<a class="btn sm ghost" href="login.html">Log in</a><a class="btn sm" href="quote.html">Start a project</a>`}
      <button class="icon-btn burger" id="burger" aria-label="Menu">☰</button>
    </div></div></header>
  <div class="ticker"><span class="ticker-track">${ticker.repeat(4)}</span></div>
  <main>${html}</main>
  <div class="filmstrip"></div>
  <footer class="site"><div class="wrap"><div class="cols">
    <div><a class="logo" href="index.html" style="color:#fff"><span class="logo-mark">FF</span><span>FrameForge<small>ANIMATION STUDIO</small></span></a>
      <p style="margin-top:16px">Dhaka's storyboard-first animation studio. 2D, 3D, motion graphics, explainers, TV commercials, kids series and VFX — drawn, rendered and mixed in Banani since ${STUDIO.founded}.</p>
      <p class="small">${STUDIO.address}<br>${STUDIO.phone} · ${STUDIO.email}<br>${STUDIO.hours}</p></div>
    <div><h4>Studio</h4><ul class="foot-links">
      <li><a href="work.html">Our work</a></li><li><a href="about.html">About the studio</a></li>
      <li><a href="team.html">Meet the team</a></li><li><a href="careers.html">Careers</a></li>
      <li><a href="blog.html">Insights</a></li><li><a href="faq.html">FAQ</a></li></ul></div>
    <div><h4>Services</h4><ul class="foot-links">${SERVICES.slice(0,6).map(s=>`<li><a href="services.html#${s.id}">${s.name}</a></li>`).join("")}</ul></div>
    <div><h4>Frame by Frame</h4><p class="small">Our monthly studio letter — new work, open slots and craft notes. No noise, one email a month.</p>
      <form id="newsForm" class="news-row"><input type="email" id="newsEmail" aria-label="Email address" autocomplete="email"><button class="btn sm sun" type="submit">Join</button></form>
      <p class="small" style="margin-top:14px"><a href="quote.html">Start a project →</a><br><a href="pricing.html">Estimate your budget →</a></p></div>
  </div>
  <div class="foot-bottom"><span>© 2026 FrameForge Animation, Dhaka. All films and brands shown are studio productions.</span>
  <span class="frame-chip">SC.01 · FR.0001 · 24 FPS</span></div></div></footer>
  <div class="modal-bg" id="modalBg"><div class="modal" id="modalBox" role="dialog" aria-modal="true"></div></div>`;
}
function mount(page,html,init){
  document.title=document.title;$("#app").innerHTML=layout(page,html);
  $("#burger").onclick=()=>$("#mainNav").classList.toggle("open");
  $("#themeBtn").onclick=()=>{const t=document.documentElement.dataset.theme==="light"?"dark":"light";
    document.documentElement.dataset.theme=t;store.set("theme",t);$("#themeBtn").textContent=t==="light"?"🌙":"☀️"};
  $("#newsForm").onsubmit=e=>{e.preventDefault();const em=$("#newsEmail").value.trim();
    if(!emailOk(em)){toast("Please enter a valid email address.");return}
    const list=store.get("news",[]);if(!list.includes(em))list.push(em);store.set("news",list);
    $("#newsEmail").value="";toast("Welcome to Frame by Frame — first letter arrives next month.")};
  $("#modalBg").addEventListener("click",e=>{if(e.target.id==="modalBg")closeModal()});
  if(init)init();
}
function openModal(html){$("#modalBox").innerHTML=html;$("#modalBg").classList.add("open")}
function closeModal(){$("#modalBg").classList.remove("open");if(window._reelStop)window._reelStop()}
const durFmt=s=>s>=60?Math.floor(s/60)+" min "+(s%60?s%60+" sec":""):s+" sec";
function projectCard(p,i){
  const saved=savedIds().includes(p.id);
  return `<article class="pcard reveal">
    <div class="thumb"><a href="project.html?id=${p.id}"><img src="${p.img}" alt="${esc(p.title)} — ${esc(p.cat)}" loading="lazy"></a>
      <span class="frame-chip">SC.${String(i+1).padStart(2,"0")} · ${esc(p.frames.split("·")[0].trim().toUpperCase())}</span>
      <span class="dur">${durFmt(p.dur)}</span>
      <button class="save-btn ${saved?"saved":""}" data-save="${p.id}" aria-label="Save ${esc(p.title)}" title="Save to your studio">${saved?"♥":"♡"}</button></div>
    <div class="body"><div class="meta"><span class="chip coral">${esc(p.cat)}</span><span class="chip">${esc(p.style)}</span><span class="chip sun">${p.year}</span></div>
      <h3><a href="project.html?id=${p.id}">${esc(p.title)}</a></h3>
      <p class="mut small" style="margin:0">for ${esc(p.client)}</p>
      <p class="mut" style="margin:0">${esc(p.brief)}</p>
      <p style="margin-top:auto"><a href="project.html?id=${p.id}" style="font-weight:780;color:var(--coral)">View case study →</a></p></div></article>`;
}
function bindSave(scope){
  (scope||document).querySelectorAll("[data-save]").forEach(btn=>btn.onclick=()=>{
    const id=btn.dataset.save;let list=savedIds();
    if(list.includes(id)){list=list.filter(x=>x!==id);btn.classList.remove("saved");btn.textContent="♡";toast("Removed from your saved projects.")}
    else{list.push(id);btn.classList.add("saved");btn.textContent="♥";toast("Saved — find it in your studio dashboard.")}
    store.set("saved",list)});
}
function addToBasket(item){
  const b=basket();
  if(b.some(x=>x.id===item.id)){toast(item.name+" is already in your quote basket.");return}
  b.push(item);store.set("basket",b);toast(item.name+" added to your quote basket.");
  const dot=$(".nav-actions .icon-btn .badge-dot");
  if(dot)dot.textContent=b.length;else{const a=$(".nav-actions .icon-btn");if(a)a.insertAdjacentHTML("beforeend",`<span class="badge-dot">${b.length}</span>`)}
}
const ctaBand=()=>`<section class="sec-tight"><div class="wrap"><div class="card" style="background:linear-gradient(120deg,var(--coral),#ff8a5c);border:none;color:#fff;padding:38px">
  <div style="display:flex;gap:24px;flex-wrap:wrap;align-items:center;justify-content:space-between">
  <div><h2 style="color:#fff;margin:0">Have a story that needs frames?</h2>
  <p style="margin:6px 0 0;max-width:560px">Tell us the brief in four short steps. A director — not a salesperson — replies within one working day with a plan and a price range.</p></div>
  <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn sun" href="quote.html">Start a project</a>
  <a class="btn ghost" href="pricing.html" style="color:#fff;border-color:rgba(255,255,255,.7)">Estimate budget</a></div></div></div></div></section>`;

/* ---------------- home ---------------- */
function pageHome(){
  const featured=PROJECTS.slice(0,6);
  mount("index.html",`
  <section class="hero"><div class="wrap hero-grid">
    <div><p class="eyebrow">Animation studio · Banani, Dhaka · since ${STUDIO.founded}</p>
      <h1>We draw the frames.<br><span class="hl">You own</span> the <span class="hl2">story.</span></h1>
      <p class="lead">FrameForge is a 34-artist animation studio making 2D and 3D films, TV commercials, explainers and kids series for brands and broadcasters across Bangladesh and beyond — storyboard first, always.</p>
      <div class="hero-cta"><button class="btn" id="reelBtn">▶ Watch the showreel</button>
      <a class="btn ghost" href="work.html">See our work</a><a class="btn teal" href="quote.html">Start a project</a></div>
      <div class="hero-stats">
        <div class="hstat"><b>480+</b><span>films delivered</span></div>
        <div class="hstat"><b>34</b><span>artists in-house</span></div>
        <div class="hstat"><b>120+</b><span>clients served</span></div>
        <div class="hstat"><b>9 yrs</b><span>drawing in Dhaka</span></div></div></div>
    <div class="storyboard"><img class="main" src="images/hero-studio.jpg" alt="FrameForge artist drawing on a tablet surrounded by sketches">
      <button class="play-fab" id="reelBtn2" aria-label="Play showreel">▶</button>
      <div class="sb-row"><span>SC.01 · STUDIO FLOOR</span><span class="frame-chip">FR.0001 / 24 FPS</span></div>
      <div class="sb-thumbs"><img src="images/storyboard.jpg" alt="Storyboard sketches in a notebook">
      <img src="images/pencils.jpg" alt="Coloured pencils for 2D animation">
      <img src="images/voice-mic.jpg" alt="Studio condenser microphone for voice recording"></div></div>
  </div></section>
  <section class="sec-tight"><div class="wrap"><p class="eyebrow">Trusted by</p>
    <div class="client-row" style="margin-top:14px">${CLIENTS.map(c=>`<span class="client-logo">${esc(c)}</span>`).join("")}</div></div></section>
  <section class="sec"><div class="wrap">
    <p class="eyebrow">Selected work</p><h2>Recent frames from the studio</h2>
    <p class="lead">Kids series, commercials, explainers and VFX — every project boarded, animated and mixed under one Banani roof.</p>
    <div class="grid g3" style="margin-top:30px">${featured.map(projectCard).join("")}</div>
    <p style="margin-top:28px"><a class="btn ghost" href="work.html">Browse all ${PROJECTS.length} case studies →</a></p></div></section>
  <section class="sec" style="background:var(--bg2)"><div class="wrap">
    <p class="eyebrow">What we make</p><h2>Eight crafts, one pipeline</h2>
    <div class="grid g4" style="margin-top:28px">${SERVICES.map(s=>`<a class="scard" href="services.html#${s.id}">
      <img src="${s.img}" alt="${esc(s.name)}" loading="lazy"><div class="body"><h3 style="margin:0">${s.name}</h3>
      <p class="mut small" style="margin:0">${esc(s.desc)}</p>
      <p style="margin-top:auto"><span class="price" style="font-size:1.05rem">from ${taka(s.from)}</span> <span class="mut small">${s.unit}</span></p></div></a>`).join("")}</div></div></section>
  <section class="sec"><div class="wrap two-col">
    <div><p class="eyebrow">How we work</p><h2>Storyboard first.<br>Surprises never.</h2>
      <p class="lead">Every film — even a six-second social cut — is boarded and approved on paper before animation begins. You always know the framing, the joke and the logo moment before we spend your budget on frames.</p>
      <ul class="tick-list"><li>Director-led briefing within one working day</li>
      <li>Script, board and design approvals before animation</li>
      <li>Weekly progress reels while production runs</li>
      <li>Bangla and English voice, subtitles and masters</li></ul>
      <p style="margin-top:18px"><a class="btn" href="process.html">See the full process</a></p></div>
    <div class="storyboard" style="transform:rotate(-1.1deg)"><img class="main" src="images/storyboard-wall.jpg" alt="Team reviewing storyboard boards on the studio wall">
      <div class="sb-row"><span>SC.04 · BOARD REVIEW</span><span class="frame-chip">APPROVED ✓</span></div></div>
  </div></section>
  <section class="sec" style="background:var(--bg2)"><div class="wrap">
    <p class="eyebrow">Client words</p><h2>What the credits don't say</h2>
    <div class="grid g3" style="margin-top:28px">${TESTIMONIALS.map(t=>`<div class="card"><div class="quote-mark">“</div>
      <p>${esc(t.q)}</p><p class="mut small" style="margin-top:12px">— ${esc(t.n)}</p></div>`).join("")}</div>
    <div class="grid g4" style="margin-top:26px">${AWARDS.map(a=>`<div class="card" style="text-align:center">
      <div style="font-size:1.8rem">🏆</div><h3 style="margin:6px 0 2px">${esc(a[0])}</h3>
      <p class="mut small" style="margin:0">${esc(a[1])} · ${a[2]}</p></div>`).join("")}</div></div></section>
  ${ctaBand()}`,()=>{
    bindSave();
    const open=()=>showReel();
    $("#reelBtn").onclick=open;$("#reelBtn2").onclick=open;
  });
}

/* ---------------- showreel (canvas) ---------------- */
function showReel(){
  openModal(`<div style="display:flex;justify-content:space-between;align-items:center;gap:14px">
    <h3 style="margin:0">FrameForge Showreel 2026</h3><button class="icon-btn" id="reelClose" aria-label="Close">✕</button></div>
    <p class="mut small">A twelve-second studio ident, animated live in your browser — pencil, paint, pixels and sound.</p>
    <canvas id="reel" width="960" height="540"></canvas>
    <div style="display:flex;gap:12px;align-items:center;margin-top:16px;flex-wrap:wrap">
      <button class="btn sm" id="reelPlay">⏸ Pause</button>
      <span class="frame-chip" id="reelFrame">FR.0000</span>
      <span class="mut small" id="reelScene">Scene 1 · The pencil</span>
      <a class="btn sm ghost" href="work.html" style="margin-left:auto">See full case studies</a></div>`);
  const cv=$("#reel"),ctx=cv.getContext("2d");
  let t=0,playing=true,raf=null,last=performance.now();
  const scenes=["Scene 1 · The pencil","Scene 2 · Colour","Scene 3 · The city","Scene 4 · FrameForge"];
  function draw(){
    const W=960,H=540,p=(t%12)/12,scene=Math.min(3,Math.floor(p*4)),sp=(p*4)%1;
    ctx.fillStyle="#0c1120";ctx.fillRect(0,0,W,H);
    ctx.fillStyle="rgba(247,242,227,.16)";
    for(let x=18;x<W;x+=44){ctx.fillRect(x,10,24,14);ctx.fillRect(x,H-24,24,14)}
    if(scene===0){ctx.strokeStyle="#ffc531";ctx.lineWidth=5;ctx.beginPath();
      for(let i=0;i<=60;i++){const x=140+i*11.5,y=H/2+Math.sin(i/6+sp*9)*86*(i/60);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();
      ctx.fillStyle="#ff6b4a";ctx.beginPath();ctx.arc(140+sp*690,H/2+Math.sin(sp*60/6+sp*9)*86,17,0,7);ctx.fill();
      ctx.fillStyle="#f7f2e3";ctx.font="700 44px system-ui";ctx.fillText("Every film starts as a line.",120,120)}
    if(scene===1){const cols=["#ff6b4a","#ffc531","#17c3b2","#ff5d8f","#7c6cff"];
      cols.forEach((c,i)=>{ctx.fillStyle=c;ctx.beginPath();
        ctx.arc(190+i*145,H/2+Math.sin(sp*6.28+i)*70,58+Math.sin(sp*12+i*2)*13,0,7);ctx.fill()});
      ctx.fillStyle="#f7f2e3";ctx.font="700 44px system-ui";ctx.fillText("Then colour finds it.",120,120)}
    if(scene===2){for(let i=0;i<14;i++){const bw=52,bh=120+((i*73)%190),x=60+i*64;
        ctx.fillStyle=i%3?"#1b2447":"#2a3560";ctx.fillRect(x,H-70-bh,bw,bh);
        ctx.fillStyle="#ffc531";for(let wy=0;wy<bh-24;wy+=26)for(let wx=8;wx<bw-10;wx+=16)
          if((i*7+wy+wx)%5<2)ctx.fillRect(x+wx,H-70-bh+14+wy,8,11)}
      ctx.fillStyle="#ff6b4a";ctx.beginPath();ctx.arc(120+sp*720,150-Math.sin(sp*3.14)*52,26,0,7);ctx.fill();
      ctx.fillStyle="#f7f2e3";ctx.font="700 44px system-ui";ctx.fillText("Dhaka, frame by frame.",120,92)}
    if(scene===3){ctx.textAlign="center";ctx.fillStyle="#f7f2e3";
      ctx.font="900 96px system-ui";ctx.fillText("FrameForge",W/2,H/2-6);
      ctx.font="700 30px system-ui";ctx.fillStyle="#ffc531";
      ctx.fillText("A N I M A T I O N   S T U D I O   ·   D H A K A",W/2,H/2+58);ctx.textAlign="left"}
    $("#reelFrame").textContent="FR."+String(Math.floor((t%12)*24)).padStart(4,"0")+" / 0288";
    $("#reelScene").textContent=scenes[scene];
  }
  function loop(now){const dt=(now-last)/1000;last=now;if(playing)t+=dt;draw();raf=requestAnimationFrame(loop)}
  raf=requestAnimationFrame(loop);
  window._reelStop=()=>{if(raf)cancelAnimationFrame(raf);raf=null};
  $("#reelPlay").onclick=e=>{playing=!playing;e.target.textContent=playing?"⏸ Pause":"▶ Play";last=performance.now()};
  $("#reelClose").onclick=closeModal;
}

/* ---------------- work ---------------- */
function pageWork(){
  mount("work.html",`<section class="sec"><div class="wrap">
    <p class="eyebrow">Case studies</p><h1 style="font-size:clamp(2rem,4.6vw,3.2rem)">Work that earned its frames</h1>
    <p class="lead">${PROJECTS.length} productions from the last four years — search, filter by craft and style, and save the ones that feel like your brief.</p>
    <div class="toolbar">
      <input class="grow" id="wSearch" type="search" aria-label="Search projects" autocomplete="off">
      <select id="wCat" style="width:auto" aria-label="Category"><option value="">All categories</option>${CATS.map(c=>`<option>${c}</option>`).join("")}</select>
      <select id="wStyle" style="width:auto" aria-label="Style"><option value="">All styles</option>${[...new Set(PROJECTS.map(p=>p.style))].sort().map(s=>`<option>${esc(s)}</option>`).join("")}</select>
      <select id="wSort" style="width:auto" aria-label="Sort">
        <option value="new">Newest first</option><option value="old">Oldest first</option>
        <option value="title">Title A–Z</option><option value="dur">Longest first</option></select>
      <span class="seg"><button id="vGrid" class="on">Grid</button><button id="vList">List</button></span>
    </div>
    <p class="mut small" id="wCount"></p>
    <div class="grid g3" id="wGrid"></div>
    <div class="empty" id="wEmpty" style="display:none"><div style="font-size:2.4rem">🎞️</div>
      <h3>No frames match that search</h3><p>Try a different category, or clear the search to see the full slate.</p>
      <button class="btn sm" id="wClear">Clear filters</button></div>
  </div></section>${ctaBand()}`,()=>{
    let view="grid";
    const render=()=>{
      const q=$("#wSearch").value.trim().toLowerCase(),cat=$("#wCat").value,st=$("#wStyle").value,sort=$("#wSort").value;
      let list=PROJECTS.filter(p=>(!cat||p.cat===cat)&&(!st||p.style===st)&&
        (!q||(p.title+" "+p.client+" "+p.cat+" "+p.style+" "+p.brief).toLowerCase().includes(q)));
      if(sort==="new")list.sort((a,b)=>b.year-a.year||a.title.localeCompare(b.title));
      if(sort==="old")list.sort((a,b)=>a.year-b.year||a.title.localeCompare(b.title));
      if(sort==="title")list.sort((a,b)=>a.title.localeCompare(b.title));
      if(sort==="dur")list.sort((a,b)=>b.dur-a.dur);
      $("#wGrid").innerHTML=list.map(projectCard).join("");
      $("#wGrid").className="grid "+(view==="grid"?"g3":"g2 list-view");
      $("#wEmpty").style.display=list.length?"none":"block";
      $("#wCount").textContent=list.length+" of "+PROJECTS.length+" productions shown";
      bindSave($("#wGrid"));
    };
    ["wSearch","wCat","wStyle","wSort"].forEach(id=>$("#"+id).addEventListener("input",render));
    $("#vGrid").onclick=()=>{view="grid";$("#vGrid").classList.add("on");$("#vList").classList.remove("on");render()};
    $("#vList").onclick=()=>{view="list";$("#vList").classList.add("on");$("#vGrid").classList.remove("on");render()};
    $("#wClear").onclick=()=>{$("#wSearch").value="";$("#wCat").value="";$("#wStyle").value="";render()};
    render();
  });
}

/* ---------------- project detail ---------------- */
function pageProject(){
  const p=PROJECTS.find(x=>x.id===qs("id"))||PROJECTS[0];
  const idx=PROJECTS.indexOf(p);
  const similar=PROJECTS.filter(x=>x.id!==p.id&&(x.cat===p.cat||x.style===p.style)).slice(0,3);
  const fill=similar.length<3?PROJECTS.filter(x=>x.id!==p.id&&!similar.includes(x)).slice(0,3-similar.length):[];
  const saved=savedIds().includes(p.id);
  mount("work.html",`<section class="sec"><div class="wrap">
    <p class="small"><a href="work.html" style="color:var(--coral);font-weight:720">← All work</a></p>
    <div class="two-col" style="margin-top:14px">
      <div><p class="eyebrow">${esc(p.cat)} · ${p.year}</p>
        <h1 style="font-size:clamp(2rem,4.6vw,3.3rem)">${esc(p.title)}</h1>
        <p class="lead">for ${esc(p.client)} — ${esc(p.style)}, ${durFmt(p.dur)}.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:16px 0">
          <span class="chip coral">${esc(p.cat)}</span><span class="chip">${esc(p.style)}</span>
          <span class="chip teal">${esc(p.frames)}</span><span class="chip sun">${durFmt(p.dur)}</span></div>
        <h3>The brief</h3><p>${esc(p.brief)}</p>
        <h3>Our approach</h3><p>${esc(p.approach)}</p>
        <h3>Results</h3><p>${esc(p.results)}</p>
        <h3>Credits</h3><p class="mut">${esc(p.credits)}</p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px">
          <a class="btn" href="quote.html?ref=${p.id}">Start a project like this</a>
          <button class="btn ghost" id="pSave">${saved?"♥ Saved to your studio":"♡ Save this project"}</button></div></div>
      <div><div class="storyboard"><img class="main" src="${p.img}" alt="${esc(p.title)} key visual">
        <div class="sb-row"><span>SC.${String(idx+1).padStart(2,"0")} · KEY VISUAL</span><span class="frame-chip">${esc(p.frames.split("·")[0].trim().toUpperCase())}</span></div>
        <div class="sb-thumbs"><img src="images/storyboard.jpg" alt="Storyboard stage">
        <img src="images/animator-desk.jpg" alt="Animator at dual monitors">
        <img src="images/sound-mixer.jpg" alt="Sound mixing stage"></div></div>
        <div class="card" style="margin-top:20px"><h3 style="margin-top:0">Production facts</h3>
          <table><tr><th>Client</th><td>${esc(p.client)}</td></tr>
          <tr><th>Category</th><td>${esc(p.cat)}</td></tr>
          <tr><th>Style</th><td>${esc(p.style)}</td></tr>
          <tr><th>Runtime</th><td>${durFmt(p.dur)}</td></tr>
          <tr><th>Delivered</th><td>${p.year}</td></tr></table></div></div>
    </div>
    <h2 style="margin-top:56px">Similar productions</h2>
    <div class="grid g3" style="margin-top:22px">${similar.concat(fill).map(projectCard).join("")}</div>
  </div></section>${ctaBand()}`,()=>{
    bindSave();
    $("#pSave").onclick=()=>{let list=savedIds();
      if(list.includes(p.id)){list=list.filter(x=>x!==p.id);$("#pSave").textContent="♡ Save this project";toast("Removed from your saved projects.")}
      else{list.push(p.id);$("#pSave").textContent="♥ Saved to your studio";toast("Saved — find it in your studio dashboard.")}
      store.set("saved",list)};
  });
}

/* ---------------- services ---------------- */
function pageServices(){
  mount("services.html",`<section class="sec"><div class="wrap">
    <p class="eyebrow">Services</p><h1 style="font-size:clamp(2rem,4.6vw,3.2rem)">Eight crafts, one roof</h1>
    <p class="lead">Add services to your quote basket and brief us once — a director replies with a combined plan, schedule and price range within one working day.</p>
    <div class="grid g2" style="margin-top:34px">${SERVICES.map(s=>`
      <article class="scard" id="${s.id}"><img src="${s.img}" alt="${esc(s.name)} at FrameForge" loading="lazy">
      <div class="body"><div style="display:flex;justify-content:space-between;gap:12px;align-items:start;flex-wrap:wrap">
        <h3 style="margin:0;font-size:1.4rem">${s.name}</h3><span class="chip teal">${esc(s.time)}</span></div>
        <p class="mut" style="margin:0">${esc(s.desc)}</p>
        <ul class="tick-list">${s.points.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:auto">
          <span><span class="price">from ${taka(s.from)}</span> <span class="mut small">${s.unit}</span></span>
          <span style="margin-left:auto;display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn sm ghost" data-add="${s.id}">＋ Quote basket</button>
          <a class="btn sm" href="quote.html?service=${s.id}">Brief this service</a></span></div>
      </div></article>`).join("")}</div>
  </div></section>${ctaBand()}`,()=>{
    $$("[data-add]").forEach(b=>b.onclick=()=>{const s=SERVICES.find(x=>x.id===b.dataset.add);
      addToBasket({id:"svc-"+s.id,name:s.name,detail:"from "+taka(s.from)+" "+s.unit})});
  });
}

/* ---------------- pricing + estimator ---------------- */
const RATES={"2D Animation":4500,"3D Animation":9000,"Motion Graphics":2500,"Explainer":3500,"TV Commercial":12000,"Kids Series":6000,"VFX":15000};
function estimateCalc(v){
  let base=RATES[v.type]*v.seconds;
  base*=v.complexity; base*=1+Math.max(0,v.characters-1)*0.08;
  base+=v.voice; base*=1+Math.max(0,v.revisions-2)*0.04;
  if(v.rush)base*=1.35;
  const weeks=Math.max(2,Math.round((v.seconds/30)*(v.type==="3D Animation"||v.type==="VFX"?2.2:v.type==="Motion Graphics"?0.8:1.4)*(v.rush?0.65:1)));
  return{low:base*0.88,high:base*1.14,weeks};
}
function pagePricing(){
  mount("pricing.html",`<section class="sec"><div class="wrap">
    <p class="eyebrow">Pricing</p><h1 style="font-size:clamp(2rem,4.6vw,3.2rem)">Honest ranges, before you brief</h1>
    <p class="lead">Animation is priced by the finished second. These packages and the estimator below use the same rate card our producers quote from — no surprises later.</p>
    <div class="grid g3" style="margin-top:34px">${PACKAGES.map(p=>`
      <article class="scard" ${p.pop?'style="border-color:var(--coral);box-shadow:var(--shadow)"':""}>
      <img src="${p.img}" alt="${esc(p.name)} package" loading="lazy"><div class="body">
        <div style="display:flex;gap:8px;flex-wrap:wrap"><span class="chip coral">${esc(p.tag)}</span>${p.pop?'<span class="chip sun">Most booked</span>':""}</div>
        <h3 style="margin:0;font-size:1.45rem">${p.name}</h3>
        <p style="margin:0"><span class="price" style="font-size:1.8rem">${taka(p.price)}</span> <span class="mut small">fixed package price</span></p>
        <ul class="tick-list">${p.points.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:auto">
          <button class="btn sm ghost" data-pkg-add="${p.id}">＋ Quote basket</button>
          <a class="btn sm" href="checkout.html?pkg=${p.id}">Book with 30% deposit</a></div>
      </div></article>`).join("")}</div>

    <div class="two-col" style="margin-top:56px">
      <div class="card"><p class="eyebrow">Budget estimator</p><h2 style="margin-top:0">Price your film in a minute</h2>
        <label for="eType">Animation type</label>
        <select id="eType">${Object.keys(RATES).map(t=>`<option>${t}</option>`).join("")}</select>
        <label for="eSec">Finished duration — <span id="eSecVal">60</span> seconds</label>
        <input type="range" id="eSec" min="6" max="600" step="6" value="60">
        <label for="eComp">Style complexity</label>
        <select id="eComp"><option value="0.8">Simple / flat vector</option>
          <option value="1" selected>Standard studio finish</option>
          <option value="1.45">Rich detail / cinematic</option></select>
        <label for="eChar">Acting characters — <span id="eCharVal">2</span></label>
        <input type="range" id="eChar" min="0" max="8" step="1" value="2">
        <label for="eVoice">Voiceover & sound</label>
        <select id="eVoice"><option value="0">No voiceover (music only)</option>
          <option value="25000" selected>Bangla voiceover + sound design</option>
          <option value="45000">Bangla + English versions</option>
          <option value="80000">Full cast + original song</option></select>
        <label for="eRev">Revision rounds — <span id="eRevVal">2</span> (2 included)</label>
        <input type="range" id="eRev" min="1" max="6" step="1" value="2">
        <div class="checkrow"><input type="checkbox" id="eRush"><label for="eRush" style="margin:0">Rush schedule (priority lane, +35%)</label></div>
      </div>
      <div class="card sticky" style="background:var(--bg2)"><p class="eyebrow">Your estimate</p>
        <p class="mut small" id="eSummary" style="margin:0"></p>
        <p style="margin:14px 0 2px"><span class="price" id="eRange" style="font-size:2rem"></span></p>
        <p class="mut" id="eWeeks"></p>
        <ul class="tick-list"><li>Script, storyboard & design approvals included</li>
        <li>30% booking deposit reserves your slot</li>
        <li>Final quote confirmed after a free director call</li></ul>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
          <button class="btn" id="eSave">Save estimate</button>
          <button class="btn ghost" id="eBasket">Add to quote basket</button>
          <a class="btn teal" href="quote.html">Brief this film</a></div>
        <p class="mut small" style="margin-top:14px">Saved estimates appear in your studio dashboard. Estimates are planning ranges, not invoices.</p>
      </div>
    </div>
    <div class="card" style="margin-top:40px"><h3 style="margin-top:0">Rate card at a glance</h3>
      <div class="table-scroll"><table><tr><th>Craft</th><th>From (per finished second)</th><th>Typical 60s film</th></tr>
      ${Object.entries(RATES).map(([t,r])=>`<tr><td>${t}</td><td>${taka(r)}</td><td>${taka(r*60*0.9)} – ${taka(r*60*1.25)}</td></tr>`).join("")}
      </table></div>
      <p class="mut small">Voice & sound sessions from ${taka(18000)}. All prices exclude VAT; invoices are VAT-compliant.</p></div>
  </div></section>${ctaBand()}`,()=>{
    const read=()=>({type:$("#eType").value,seconds:+$("#eSec").value,complexity:+$("#eComp").value,
      characters:+$("#eChar").value,voice:+$("#eVoice").value,revisions:+$("#eRev").value,rush:$("#eRush").checked});
    const paint=()=>{const v=read(),e=estimateCalc(v);
      $("#eSecVal").textContent=v.seconds;$("#eCharVal").textContent=v.characters;$("#eRevVal").textContent=v.revisions;
      $("#eRange").textContent=taka(e.low)+" – "+taka(e.high);
      $("#eSummary").textContent=v.type+" · "+v.seconds+" seconds · "+v.characters+" character(s)"+(v.rush?" · rush":"");
      $("#eWeeks").textContent="Indicative schedule: about "+e.weeks+" week"+(e.weeks>1?"s":"")+" from approved script.";
      return{v,e}};
    ["eType","eSec","eComp","eChar","eVoice","eRev","eRush"].forEach(id=>$("#"+id).addEventListener("input",paint));
    paint();
    $("#eSave").onclick=()=>{const{v,e}=paint();const list=store.get("estimates",[]);
      list.unshift({id:uid("EST"),date:new Date().toISOString(),...v,low:Math.round(e.low),high:Math.round(e.high),weeks:e.weeks});
      store.set("estimates",list);toast("Estimate saved to your studio dashboard.")};
    $("#eBasket").onclick=()=>{const{v,e}=paint();
      addToBasket({id:uid("est"),name:v.type+" film ("+v.seconds+"s)",detail:"estimate "+taka(e.low)+" – "+taka(e.high)})};
    $$("[data-pkg-add]").forEach(b=>b.onclick=()=>{const p=PACKAGES.find(x=>x.id===b.dataset.pkgAdd);
      addToBasket({id:"pkg-"+p.id,name:p.name+" package",detail:taka(p.price),amount:p.price})});
  });
}

/* ---------------- process ---------------- */
function pageProcess(){
  const steps=[
  ["01","Brief & director call","var(--coral)","Tell us the audience, message, deadline and budget range. A director — not a salesperson — calls within one working day to shape the brief and confirm feasibility.","images/client-meeting.jpg"],
  ["02","Script & voice casting","var(--sun)","Our writers draft for ears first. You approve the script and hear voice options before recording begins.","images/voice-mic.jpg"],
  ["03","Storyboard & design","var(--teal)","Every shot boarded, every character designed. This is the cheapest place to change your mind — and the stage clients love most.","images/storyboard.jpg"],
  ["04","Animatic","var(--pink)","Boards cut to the recorded voice with music, so timing and jokes are proven before animation starts.","images/edit-desk.jpg"],
  ["05","Animation & production","var(--violet)","The crew animates scene by scene with weekly progress reels in your inbox. 2D, 3D, motion or VFX — one pipeline, one producer.","images/animator-desk.jpg"],
  ["06","Sound, grade & delivery","var(--coral)","Final mix, colour grade, subtitles and masters for broadcast, cinema and social — delivered with clearance paperwork.","images/sound-mixer.jpg"]];
  mount("process.html",`<section class="sec"><div class="wrap">
    <p class="eyebrow">Process</p><h1 style="font-size:clamp(2rem,4.6vw,3.2rem)">From brief to broadcast, in six scenes</h1>
    <p class="lead">Approvals happen on paper, where changes are cheap. By the time we animate, you have already seen your film three times.</p>
    <div style="margin-top:40px;display:grid;gap:26px">${steps.map((s,i)=>`
      <div class="two-col" style="align-items:center;${i%2?"direction:rtl":""}">
        <div style="direction:ltr"><div class="step-num" style="background:${s[2]}">${s[0]}</div>
          <h2 style="margin-top:0">${s[1]}</h2><p class="lead" style="font-size:1.05rem">${s[3]}</p></div>
        <div class="storyboard" style="direction:ltr;transform:rotate(${i%2?1:-1}deg)">
          <img class="main" src="${s[4]}" alt="${esc(s[1])}" loading="lazy">
          <div class="sb-row"><span>SC.${s[0]} · ${esc(s[1].toUpperCase())}</span><span class="frame-chip">STAGE ${i+1} / 6</span></div></div>
      </div>`).join("")}</div>
    <div class="grid g3" style="margin-top:48px">
      <div class="card"><h3 style="margin-top:0">Payment rhythm</h3><p class="mut">30% booking deposit, 40% at animatic approval, 30% on delivery. You never pay for a stage you have not seen.</p></div>
      <div class="card"><h3 style="margin-top:0">Weekly progress reels</h3><p class="mut">Every Friday your producer sends a reel of finished scenes and the week ahead — no chasing, no silence.</p></div>
      <div class="card"><h3 style="margin-top:0">Five-year archive</h3><p class="mut">Project files are archived for five years, so cut-downs, re-versions and sequels start from the real materials.</p></div>
    </div></div></section>${ctaBand()}`);
}

/* ---------------- about / team ---------------- */
function pageAbout(){
  mount("about.html",`<section class="sec"><div class="wrap">
    <p class="eyebrow">About FrameForge</p><h1 style="font-size:clamp(2rem,4.6vw,3.2rem)">A Banani studio with a pencil-first heart</h1>
    <div class="two-col" style="margin-top:24px">
      <div><p class="lead">Founded in ${STUDIO.founded} by animation director Nusrat Jahan and creative director Farhan Kabir, FrameForge began as six desks and a borrowed render machine. Nine years on we are 34 artists, a 40-machine render farm and a sound studio — still boarding every film on paper first.</p>
      <p>We make children's series watched in rickshaws, commercials that sell out shoe runs, explainers that teach a country to save, and VFX that floods a CG Dhaka. The craft changes; the rule does not: the story decides the technique, never the other way round.</p>
      <p>About a third of our work now comes from clients in the Gulf, Malaysia and the UK, who brief us over video call and review boards the same day. The rest is proudly local — Bangla voices, Dhaka streets, monsoon light.</p>
      <div class="kpi-row" style="grid-template-columns:repeat(2,1fr);margin-top:26px">
        <div class="kpi"><b>480+</b><span class="mut">films delivered</span></div>
        <div class="kpi"><b>34</b><span class="mut">artists in-house</span></div>
        <div class="kpi"><b>120+</b><span class="mut">clients, 6 countries</span></div>
        <div class="kpi"><b>40</b><span class="mut">render-farm machines</span></div></div></div>
      <div><div class="storyboard"><img class="main" src="images/team-table.jpg" alt="FrameForge team working around the studio table">
        <div class="sb-row"><span>SC.01 · THE STUDIO FLOOR</span><span class="frame-chip">BANANI, DHAKA</span></div>
        <div class="sb-thumbs"><img src="images/team-meeting.jpg" alt="Production meeting">
        <img src="images/tablet-desk.jpg" alt="Artist drawing on tablet">
        <img src="images/studio-room.jpg" alt="Sound studio control room"></div></div>
        <div class="card" style="margin-top:20px"><h3 style="margin-top:0">Milestones</h3>
        <table><tr><th>Year</th><th>Moment</th></tr>
        <tr><td>2016</td><td>Studio founded in Banani with six artists</td></tr>
        <tr><td>2019</td><td>Sound studio and voice casting brought in-house</td></tr>
        <tr><td>2022</td><td>Render farm reaches 40 machines; VFX unit opens</td></tr>
        <tr><td>2024</td><td>First prime-time documentary and feature VFX credits</td></tr>
        <tr><td>2026</td><td>Tuntuni Tales commended; 480th film delivered</td></tr></table></div></div>
    </div>
    <h2 style="margin-top:52px">Awards & recognition</h2>
    <div class="grid g4" style="margin-top:22px">${AWARDS.map(a=>`<div class="card" style="text-align:center">
      <div style="font-size:1.8rem">🏆</div><h3 style="margin:6px 0 2px">${esc(a[0])}</h3>
      <p class="mut small" style="margin:0">${esc(a[1])} · ${a[2]}</p></div>`).join("")}</div>
    <h2 style="margin-top:52px">Corners of the studio</h2>
    <div class="grid g4" style="margin-top:22px">
      <div class="storyboard"><img class="main" src="images/whiteboard-team.jpg" alt="Planning at the glass whiteboard" loading="lazy"><div class="sb-row"><span>PLANNING WALL</span></div></div>
      <div class="storyboard"><img class="main" src="images/calligraphy.jpg" alt="Hand lettering on the studio chalkboard" loading="lazy"><div class="sb-row"><span>LETTERING CORNER</span></div></div>
      <div class="storyboard"><img class="main" src="images/headphones.jpg" alt="Studio headphones in the sound room" loading="lazy"><div class="sb-row"><span>SOUND ROOM</span></div></div>
      <div class="storyboard"><img class="main" src="images/handshake.jpg" alt="Welcoming a new client to the studio" loading="lazy"><div class="sb-row"><span>CLIENT TABLE</span></div></div>
    </div>
    <p style="margin-top:30px"><a class="btn" href="team.html">Meet the team</a> <a class="btn ghost" href="careers.html">Join us</a></p>
  </div></section>${ctaBand()}`);
}
function pageTeam(){
  mount("about.html",`<section class="sec"><div class="wrap">
    <p class="eyebrow">The crew</p><h1 style="font-size:clamp(2rem,4.6vw,3.2rem)">Directors, drawers & render wranglers</h1>
    <p class="lead">Thirty-four artists work at FrameForge. These are the department leads who will board, animate, mix and deliver your film.</p>
    <div class="grid g4" style="margin-top:34px">${TEAM.map(m=>`<article class="card" style="padding:16px">
      <img class="avatar" src="${m.img}" alt="${esc(m.name)}" loading="lazy">
      <h3 style="margin:14px 0 2px">${esc(m.name)}</h3><p class="small" style="color:var(--coral);font-weight:750;margin:0">${esc(m.role)}</p>
      <p class="mut small">${esc(m.bio)}</p></article>`).join("")}</div>
    <div class="card" style="margin-top:36px;display:flex;gap:20px;flex-wrap:wrap;align-items:center;justify-content:space-between">
      <div><h3 style="margin:0">Want your name in these credits?</h3>
      <p class="mut" style="margin:4px 0 0">We are hiring animators, a 3D generalist, a motion designer and more.</p></div>
      <a class="btn" href="careers.html">See open roles</a></div>
  </div></section>${ctaBand()}`);
}

/* ---------------- careers ---------------- */
function pageCareers(){
  mount("careers.html",`<section class="sec"><div class="wrap">
    <p class="eyebrow">Careers</p><h1 style="font-size:clamp(2rem,4.6vw,3.2rem)">Draw your next chapter here</h1>
    <p class="lead">A storyboard-first studio in Banani with a render farm, a sound stage and a strict no-weekend-crunch policy. Apply below — applications are saved to your studio dashboard.</p>
    <div class="grid g2" style="margin-top:34px">${ROLES.map(r=>`
      <article class="card"><div style="display:flex;gap:8px;flex-wrap:wrap">
        <span class="chip coral">${esc(r.dept)}</span><span class="chip">${esc(r.type)}</span><span class="chip teal">${esc(r.pay)}</span></div>
        <h3 style="font-size:1.35rem;margin-top:12px">${esc(r.title)}</h3>
        <p class="mut">${esc(r.desc)}</p>
        <ul class="tick-list">${r.needs.map(n=>`<li>${esc(n)}</li>`).join("")}</ul>
        <button class="btn sm" data-apply="${r.id}">Apply for this role</button></article>`).join("")}</div>
    <div class="grid g3" style="margin-top:36px">
      <div class="card"><h3 style="margin-top:0">Studio life</h3><p class="mut">Sun–Thu week, festival bonuses, annual art-supply allowance and a Friday film club with very strong opinions.</p></div>
      <div class="card"><h3 style="margin-top:0">Growth</h3><p class="mut">Department leads mentor every junior; two of our current leads joined as interns.</p></div>
      <div class="card"><h3 style="margin-top:0">Portfolio first</h3><p class="mut">We read reels before CVs. Show us finished work and one piece you would redo differently.</p></div>
    </div></div></section>`,()=>{
    $$("[data-apply]").forEach(b=>b.onclick=()=>{
      const r=ROLES.find(x=>x.id===b.dataset.apply),u=me();
      openModal(`<div style="display:flex;justify-content:space-between;align-items:center">
        <h3 style="margin:0">Apply — ${esc(r.title)}</h3><button class="icon-btn" onclick="closeModal()" aria-label="Close">✕</button></div>
        <p class="mut small">${esc(r.type)} · ${esc(r.pay)}</p>
        <form id="applyForm" novalidate>
          <label for="aName">Full name</label><input id="aName" value="${u?esc(u.name):""}" autocomplete="name">
          <label for="aEmail">Email</label><input id="aEmail" type="email" value="${u?esc(u.email):""}" autocomplete="email">
          <label for="aPhone">Mobile number</label><input id="aPhone" autocomplete="tel">
          <label for="aLink">Portfolio / reel link</label><input id="aLink" type="url">
          <label for="aYears">Years of experience</label>
          <select id="aYears"><option>0–1</option><option>1–3</option><option>3–5</option><option>5+</option></select>
          <label for="aNote">Why FrameForge? (a few honest lines)</label><textarea id="aNote" rows="4"></textarea>
          <p class="field-err" id="aErr"></p>
          <button class="btn" type="submit" style="margin-top:16px">Send application</button>
        </form>`);
      $("#applyForm").onsubmit=e=>{e.preventDefault();
        const name=$("#aName").value.trim(),em=$("#aEmail").value.trim(),ph=$("#aPhone").value.trim(),
              link=$("#aLink").value.trim(),note=$("#aNote").value.trim(),err=$("#aErr");
        const bad=(m,id)=>{err.textContent=m;err.style.display="block";if(id)$("#"+id).classList.add("bad");return false};
        $$("#applyForm .bad").forEach(x=>x.classList.remove("bad"));err.style.display="none";
        if(name.length<3)return bad("Please enter your full name.","aName");
        if(!emailOk(em))return bad("Please enter a valid email address.","aEmail");
        if(!phoneOk(ph))return bad("Enter a valid Bangladeshi mobile number (01XXXXXXXXX).","aPhone");
        if(!/^https?:\/\/.+\..+/.test(link))return bad("Add a portfolio or reel link starting with http.","aLink");
        if(note.length<20)return bad("Tell us a little more — at least a sentence or two.","aNote");
        const apps=store.get("apps",[]);
        apps.unshift({id:uid("APP"),role:r.title,name,email:em,phone:ph,link,years:$("#aYears").value,note,
          date:new Date().toISOString(),status:"Under review"});
        store.set("apps",apps);closeModal();
        toast("Application sent for "+r.title+". We reply within two weeks.")};
    });
  });
}

/* ---------------- blog ---------------- */
function pageBlog(){
  mount("blog.html",`<section class="sec"><div class="wrap">
    <p class="eyebrow">Insights</p><h1 style="font-size:clamp(2rem,4.6vw,3.2rem)">Notes from the studio floor</h1>
    <p class="lead">Pricing honesty, process craft and lessons from nine years of frames — written by the directors who do the work.</p>
    <div class="toolbar"><input class="grow" id="bSearch" type="search" aria-label="Search articles" autocomplete="off">
      <select id="bCat" style="width:auto" aria-label="Category"><option value="">All topics</option>
      ${[...new Set(POSTS.map(p=>p.cat))].map(c=>`<option>${esc(c)}</option>`).join("")}</select></div>
    <div class="grid g3" id="bGrid"></div>
    <div class="empty" id="bEmpty" style="display:none"><h3>No articles match</h3><p>Try another topic or clear the search.</p></div>
  </div></section>${ctaBand()}`,()=>{
    const render=()=>{const q=$("#bSearch").value.trim().toLowerCase(),c=$("#bCat").value;
      const list=POSTS.filter(p=>(!c||p.cat===c)&&(!q||(p.title+" "+p.cat+" "+p.body.join(" ")).toLowerCase().includes(q)));
      $("#bGrid").innerHTML=list.map(p=>`<article class="scard"><a href="article.html?id=${p.id}">
        <img src="${p.img}" alt="${esc(p.title)}" loading="lazy"></a><div class="body">
        <div style="display:flex;gap:8px;flex-wrap:wrap"><span class="chip coral">${esc(p.cat)}</span>
        <span class="chip">${fmtDate(p.date)}</span><span class="chip sun">${p.mins} min read</span></div>
        <h3 style="margin:0"><a href="article.html?id=${p.id}">${esc(p.title)}</a></h3>
        <p class="mut small" style="margin:0">${esc(p.body[0].slice(0,130))}…</p>
        <p style="margin-top:auto"><a href="article.html?id=${p.id}" style="font-weight:780;color:var(--coral)">Read article →</a></p>
        </div></article>`).join("");
      $("#bEmpty").style.display=list.length?"none":"block"};
    $("#bSearch").addEventListener("input",render);$("#bCat").addEventListener("input",render);render();
  });
}
function pageArticle(){
  const p=POSTS.find(x=>x.id===qs("id"))||POSTS[0];
  const more=POSTS.filter(x=>x.id!==p.id).slice(0,3);
  mount("blog.html",`<section class="sec"><div class="wrap" style="max-width:860px">
    <p class="small"><a href="blog.html" style="color:var(--coral);font-weight:720">← All insights</a></p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><span class="chip coral">${esc(p.cat)}</span>
      <span class="chip">${fmtDate(p.date)}</span><span class="chip sun">${p.mins} min read</span></div>
    <h1 style="font-size:clamp(1.9rem,4.4vw,3rem);margin-top:16px">${esc(p.title)}</h1>
    <div class="storyboard" style="margin:24px 0"><img class="main" src="${p.img}" alt="${esc(p.title)}">
      <div class="sb-row"><span>FRAMEFORGE INSIGHTS</span><span class="frame-chip">${esc(p.cat.toUpperCase())}</span></div></div>
    ${p.body.map(t=>`<p style="font-size:1.08rem">${esc(t)}</p>`).join("")}
    <div class="card" style="margin-top:34px;display:flex;gap:18px;flex-wrap:wrap;align-items:center;justify-content:space-between">
      <div><h3 style="margin:0">Planning a film of your own?</h3>
      <p class="mut" style="margin:4px 0 0">Estimate the budget in a minute, then brief a director.</p></div>
      <span style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn ghost" href="pricing.html">Estimator</a>
      <a class="btn" href="quote.html">Start a project</a></span></div>
    <h2 style="margin-top:48px">Keep reading</h2>
    <div class="grid g3" style="margin-top:20px">${more.map(m=>`<article class="scard">
      <a href="article.html?id=${m.id}"><img src="${m.img}" alt="${esc(m.title)}" loading="lazy"></a>
      <div class="body"><span class="chip coral" style="align-self:flex-start">${esc(m.cat)}</span>
      <h3 style="margin:0"><a href="article.html?id=${m.id}">${esc(m.title)}</a></h3></div></article>`).join("")}</div>
  </div></section>`);
}

/* ---------------- contact ---------------- */
function pageContact(){
  const u=me();
  mount("contact.html",`<section class="sec"><div class="wrap">
    <p class="eyebrow">Contact</p><h1 style="font-size:clamp(2rem,4.6vw,3.2rem)">Visit, call, or write</h1>
    <div class="two-col" style="margin-top:26px">
      <div class="card"><h3 style="margin-top:0">Send a message</h3>
        <form id="cForm" novalidate>
          <label for="cName">Your name</label><input id="cName" value="${u?esc(u.name):""}" autocomplete="name">
          <label for="cEmail">Email</label><input id="cEmail" type="email" value="${u?esc(u.email):""}" autocomplete="email">
          <label for="cTopic">Topic</label><select id="cTopic">
            <option>New project enquiry</option><option>Press & festivals</option>
            <option>Careers question</option><option>Studio visit</option><option>Something else</option></select>
          <label for="cMsg">Message</label><textarea id="cMsg" rows="6"></textarea>
          <p class="field-err" id="cErr"></p>
          <button class="btn" type="submit" style="margin-top:16px">Send message</button>
        </form></div>
      <div><div class="storyboard"><img class="main" src="images/team-laugh.jpg" alt="FrameForge team in the studio">
        <div class="sb-row"><span>SC.01 · BANANI STUDIO</span><span class="frame-chip">SUN–THU 10–7</span></div></div>
        <div class="card" style="margin-top:20px"><h3 style="margin-top:0">Studio details</h3>
          <table><tr><th>Address</th><td>${STUDIO.address}</td></tr>
          <tr><th>Phone</th><td><a href="tel:+8801712884510" style="color:var(--coral);font-weight:720">${STUDIO.phone}</a></td></tr>
          <tr><th>Email</th><td><a href="mailto:${STUDIO.email}" style="color:var(--coral);font-weight:720">${STUDIO.email}</a></td></tr>
          <tr><th>Hours</th><td>${STUDIO.hours}</td></tr></table>
          <p class="mut small">For a priced plan rather than a general message, the four-step brief gets you a director's reply fastest.</p>
          <a class="btn sm" href="quote.html">Start a project brief</a></div></div>
    </div></div></section>`,()=>{
    $("#cForm").onsubmit=e=>{e.preventDefault();
      const name=$("#cName").value.trim(),em=$("#cEmail").value.trim(),msg=$("#cMsg").value.trim(),err=$("#cErr");
      const bad=(m,id)=>{err.textContent=m;err.style.display="block";$("#"+id).classList.add("bad")};
      $$("#cForm .bad").forEach(x=>x.classList.remove("bad"));err.style.display="none";
      if(name.length<3)return bad("Please enter your name.","cName");
      if(!emailOk(em))return bad("Please enter a valid email address.","cEmail");
      if(msg.length<15)return bad("Your message is a little short — tell us a bit more.","cMsg");
      const list=store.get("messages",[]);
      list.unshift({id:uid("MSG"),name,email:em,topic:$("#cTopic").value,msg,date:new Date().toISOString()});
      store.set("messages",list);e.target.reset();
      toast("Message sent — we reply within one working day.")};
  });
}

/* ---------------- quote (multi-step brief) ---------------- */
function pageQuote(){
  const u=me(),refP=PROJECTS.find(p=>p.id===qs("ref")),svc=SERVICES.find(s=>s.id===qs("service"));
  const b=basket();
  mount("quote.html",`<section class="sec"><div class="wrap" style="max-width:920px">
    <p class="eyebrow">Start a project</p><h1 style="font-size:clamp(2rem,4.6vw,3.2rem)">Brief us in four scenes</h1>
    <p class="lead">Four short steps. A director replies within one working day with a plan, schedule and price range.</p>
    ${refP?`<p><span class="chip coral">Inspired by: ${esc(refP.title)} (${esc(refP.cat)})</span></p>`:""}
    ${svc?`<p><span class="chip teal">Service: ${esc(svc.name)} — from ${taka(svc.from)} ${svc.unit}</span></p>`:""}
    <div class="steps" id="qSteps">${["The film","Budget & timing","Your basket","Contact"].map((t,i)=>
      `<div class="step-pill ${i===0?"on":""}" data-pill="${i}">${i+1}. ${t}</div>`).join("")}</div>
    <form id="qForm" novalidate><div class="card">
      <div data-step="0">
        <label for="qType">What are we making?</label>
        <select id="qType">${CATS.concat(["Voice & Sound","Not sure yet"]).map(t=>
          `<option ${svc&&svc.name===t?"selected":refP&&refP.cat===t?"selected":""}>${t}</option>`).join("")}</select>
        <label for="qTitle">Working title</label><input id="qTitle" autocomplete="off">
        <label for="qAudience">Who is it for?</label><input id="qAudience" autocomplete="off">
        <label for="qDesc">The idea, in your words</label><textarea id="qDesc" rows="5"></textarea>
        <label for="qDur">Approximate duration</label>
        <select id="qDur"><option>Under 30 seconds</option><option selected>30–60 seconds</option>
          <option>1–3 minutes</option><option>3–11 minutes</option><option>Series / multiple episodes</option></select>
      </div>
      <div data-step="1" style="display:none">
        <label for="qBudget">Budget range (BDT)</label>
        <select id="qBudget"><option>Under ৳1,00,000</option><option selected>৳1,00,000 – ৳3,00,000</option>
          <option>৳3,00,000 – ৳8,00,000</option><option>৳8,00,000 – ৳20,00,000</option><option>Over ৳20,00,000</option></select>
        <label for="qDeadline">Delivery deadline</label><input id="qDeadline" type="date">
        <label for="qWhere">Where will it run?</label>
        <select id="qWhere"><option>TV broadcast</option><option>Social media</option><option>Website / app</option>
          <option>Cinema</option><option>Streaming platform</option><option>Classroom / internal</option><option>Several of these</option></select>
        <div class="checkrow"><input type="checkbox" id="qRush"><label for="qRush" style="margin:0">This is a rush — priority lane if possible</label></div>
      </div>
      <div data-step="2" style="display:none">
        <h3 style="margin-top:0">Quote basket</h3>
        <div id="qBasket"></div>
        <p class="mut small">Basket items are included in your brief. Add services or packages from the
          <a href="services.html" style="color:var(--coral);font-weight:720">services</a> and
          <a href="pricing.html" style="color:var(--coral);font-weight:720">pricing</a> pages any time.</p>
      </div>
      <div data-step="3" style="display:none">
        <label for="qName">Your name</label><input id="qName" value="${u?esc(u.name):""}" autocomplete="name">
        <label for="qCompany">Company / channel</label><input id="qCompany" autocomplete="organization">
        <label for="qEmail">Email</label><input id="qEmail" type="email" value="${u?esc(u.email):""}" autocomplete="email">
        <label for="qPhone">Mobile number</label><input id="qPhone" autocomplete="tel">
        <div class="checkrow"><input type="checkbox" id="qCall"><label for="qCall" style="margin:0">Book me a free 30-minute director call</label></div>
      </div>
      <p class="field-err" id="qErr"></p>
      <div style="display:flex;gap:12px;margin-top:22px;flex-wrap:wrap">
        <button class="btn ghost" type="button" id="qBack" style="display:none">← Back</button>
        <button class="btn" type="button" id="qNext">Continue →</button>
        <button class="btn teal" type="submit" id="qSubmit" style="display:none">Send brief to a director</button>
      </div>
    </div></form>
    <div id="qDone"></div>
  </div></section>`,()=>{
    let step=0;
    const paintBasket=()=>{const items=basket();
      $("#qBasket").innerHTML=items.length?`<div class="table-scroll"><table>
        <tr><th>Item</th><th>Detail</th><th></th></tr>
        ${items.map((x,i)=>`<tr><td><b>${esc(x.name)}</b></td><td class="mut">${esc(x.detail||"")}</td>
          <td><button type="button" class="btn sm ghost" data-rm="${i}">Remove</button></td></tr>`).join("")}</table></div>`
        :`<p class="mut">Your basket is empty — that is fine. The brief itself is what matters.</p>`;
      $$("#qBasket [data-rm]").forEach(btn=>btn.onclick=()=>{const items=basket();
        items.splice(+btn.dataset.rm,1);store.set("basket",items);paintBasket();toast("Removed from basket.")})};
    paintBasket();
    const show=n=>{step=n;$$("[data-step]").forEach(d=>d.style.display=+d.dataset.step===n?"block":"none");
      $$("[data-pill]").forEach(p=>{const i=+p.dataset.pill;
        p.className="step-pill"+(i===n?" on":i<n?" done":"")});
      $("#qBack").style.display=n?"inline-flex":"none";
      $("#qNext").style.display=n<3?"inline-flex":"none";
      $("#qSubmit").style.display=n===3?"inline-flex":"none";
      $("#qErr").style.display="none";window.scrollTo({top:0,behavior:"smooth"})};
    const err=m=>{const e=$("#qErr");e.textContent=m;e.style.display="block";return false};
    const valid=n=>{
      if(n===0){if($("#qTitle").value.trim().length<3)return err("Give the film a working title (3+ characters).");
        if($("#qAudience").value.trim().length<3)return err("Tell us who the film is for.");
        if($("#qDesc").value.trim().length<30)return err("Describe the idea in a few sentences (30+ characters).")}
      if(n===1){const d=$("#qDeadline").value;
        if(!d)return err("Pick a delivery deadline.");
        if(new Date(d)<new Date(new Date().toDateString()))return err("The deadline is in the past — pick a future date.")}
      if(n===3){if($("#qName").value.trim().length<3)return err("Please enter your name.");
        if(!emailOk($("#qEmail").value.trim()))return err("Please enter a valid email address.");
        if(!phoneOk($("#qPhone").value))return err("Enter a valid Bangladeshi mobile number (01XXXXXXXXX).")}
      return true};
    $("#qNext").onclick=()=>{if(valid(step))show(step+1)};
    $("#qBack").onclick=()=>show(step-1);
    $("#qForm").onsubmit=e=>{e.preventDefault();if(!valid(3))return;
      const quote={id:uid("FFQ"),date:new Date().toISOString(),status:"With a director",
        type:$("#qType").value,title:$("#qTitle").value.trim(),audience:$("#qAudience").value.trim(),
        desc:$("#qDesc").value.trim(),duration:$("#qDur").value,budget:$("#qBudget").value,
        deadline:$("#qDeadline").value,where:$("#qWhere").value,rush:$("#qRush").checked,
        items:basket(),name:$("#qName").value.trim(),company:$("#qCompany").value.trim(),
        email:$("#qEmail").value.trim(),phone:$("#qPhone").value.trim(),call:$("#qCall").checked,
        ref:refP?refP.title:"",service:svc?svc.name:""};
      const list=store.get("quotes",[]);list.unshift(quote);store.set("quotes",list);
      store.set("basket",[]);
      $("#qForm").style.display="none";$("#qSteps").style.display="none";
      $("#qDone").innerHTML=`<div class="card" style="text-align:center;padding:42px">
        <div style="font-size:2.6rem">🎬</div><h2>Brief received, ${esc(quote.name.split(" ")[0])}.</h2>
        <p>Your reference is <b class="frame-chip" style="font-size:.95rem">${quote.id}</b></p>
        <p class="mut" style="max-width:560px;margin:10px auto">A director will reply to ${esc(quote.email)} within one working day
        with a plan, schedule and price range for “${esc(quote.title)}”${quote.call?", and times for your free director call":""}.
        Track it any time in your studio dashboard.</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:18px">
          <a class="btn" href="dashboard.html">Open my studio</a>
          <a class="btn ghost" href="work.html">Browse more work</a></div></div>`;
      window.scrollTo({top:0,behavior:"smooth"});
      toast("Brief "+quote.id+" sent to a director.")};
  });
}

/* ---------------- checkout (booking deposit) ---------------- */
function pageCheckout(){
  const u=me(),pkg=PACKAGES.find(p=>p.id===qs("pkg"));
  const quotes=store.get("quotes",[]);
  const b=basket();
  let subject,total;
  if(pkg){subject=pkg.name+" package";total=pkg.price}
  else if(b.some(x=>x.amount)){subject="Quote basket booking";total=b.reduce((s,x)=>s+(x.amount||0),0)}
  else if(quotes.length){subject="Booking deposit — "+quotes[0].title+" ("+quotes[0].id+")";total=250000}
  else{subject="Studio booking deposit";total=185000}
  mount("quote.html",`<section class="sec"><div class="wrap">
    <p class="eyebrow">Booking deposit</p><h1 style="font-size:clamp(2rem,4.6vw,3.2rem)">Reserve your production slot</h1>
    <p class="lead">A 30% deposit locks your crew and schedule. The balance follows the milestone rhythm: 40% at animatic, 30% on delivery.</p>
    <div class="two-col" style="margin-top:28px">
      <div class="card"><h3 style="margin-top:0">Payment details</h3>
        <form id="payForm" novalidate>
          <label for="pName">Name on booking</label><input id="pName" value="${u?esc(u.name):""}" autocomplete="name">
          <label for="pEmail">Email for invoice</label><input id="pEmail" type="email" value="${u?esc(u.email):""}" autocomplete="email">
          <label>Payment method</label>
          <div class="seg" id="paySeg"><button type="button" data-m="bKash" class="on">bKash</button>
            <button type="button" data-m="Nagad">Nagad</button><button type="button" data-m="Card">Card</button></div>
          <div id="walletFields">
            <label for="pWallet" id="walletLabel">bKash mobile number</label><input id="pWallet" autocomplete="tel">
            <label for="pTrx">Transaction ID (from your payment confirmation)</label><input id="pTrx" autocomplete="off">
          </div>
          <div id="cardFields" style="display:none">
            <label for="pCard">Card number</label><input id="pCard" inputmode="numeric" autocomplete="cc-number">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
              <div><label for="pExp">Expiry (MM/YY)</label><input id="pExp" autocomplete="cc-exp"></div>
              <div><label for="pCvv">CVV</label><input id="pCvv" inputmode="numeric" autocomplete="cc-csc"></div></div>
          </div>
          <label for="pPromo">Promo code</label>
          <div style="display:flex;gap:10px"><input id="pPromo" autocomplete="off">
            <button class="btn ghost" type="button" id="promoBtn">Apply</button></div>
          <p class="mut small">Studio friends use <b>FRAME10</b> for 10% off the deposit.</p>
          <p class="field-err" id="pErr"></p>
          <button class="btn" type="submit" id="payBtn" style="margin-top:16px;width:100%;justify-content:center"></button>
        </form></div>
      <div class="card sticky" style="background:var(--bg2)"><h3 style="margin-top:0">Order summary</h3>
        <table><tr><th>Item</th><td><b>${esc(subject)}</b></td></tr>
        <tr><th>Project value</th><td>${taka(total)}</td></tr>
        <tr><th>Deposit (30%)</th><td id="sumDeposit"></td></tr>
        <tr id="sumPromoRow" style="display:none"><th>Promo FRAME10</th><td id="sumPromo" style="color:var(--teal)"></td></tr>
        <tr><th>Due today</th><td><b class="price" id="sumDue"></b></td></tr></table>
        <ul class="tick-list" style="margin-top:16px">
          <li>Crew and schedule reserved on payment</li>
          <li>VAT-compliant invoice by email</li>
          <li>Full refund if we cannot meet your deadline</li></ul>
        <p class="mut small">Prefer bank transfer? Write to ${STUDIO.email} and we will send account details with your quote reference.</p>
      </div>
    </div><div id="payDone"></div>
  </div></section>`,()=>{
    let method="bKash",promo=false;
    const amounts=()=>{const dep=Math.round(total*0.3),off=promo?Math.round(dep*0.1):0;
      return{dep,off,due:dep-off}};
    const paint=()=>{const a=amounts();
      $("#sumDeposit").textContent=taka(a.dep);
      $("#sumPromoRow").style.display=promo?"table-row":"none";
      $("#sumPromo").textContent="− "+taka(a.off);
      $("#sumDue").textContent=taka(a.due);
      $("#payBtn").textContent="Pay "+taka(a.due)+" deposit via "+method};
    $$("#paySeg button").forEach(btn=>btn.onclick=()=>{method=btn.dataset.m;
      $$("#paySeg button").forEach(x=>x.classList.toggle("on",x===btn));
      $("#walletFields").style.display=method==="Card"?"none":"block";
      $("#cardFields").style.display=method==="Card"?"block":"none";
      if(method!=="Card")$("#walletLabel").textContent=method+" mobile number";
      paint()});
    $("#promoBtn").onclick=()=>{const code=$("#pPromo").value.trim().toUpperCase();
      if(code==="FRAME10"){promo=true;paint();toast("FRAME10 applied — 10% off your deposit.")}
      else toast("That promo code is not recognised.")};
    paint();
    $("#payForm").onsubmit=e=>{e.preventDefault();const err=$("#pErr");
      const bad=(m,id)=>{err.textContent=m;err.style.display="block";if(id)$("#"+id).classList.add("bad")};
      $$("#payForm .bad").forEach(x=>x.classList.remove("bad"));err.style.display="none";
      if($("#pName").value.trim().length<3)return bad("Please enter the name on the booking.","pName");
      if(!emailOk($("#pEmail").value.trim()))return bad("Please enter a valid email for the invoice.","pEmail");
      if(method!=="Card"){
        if(!phoneOk($("#pWallet").value))return bad("Enter the "+method+" mobile number you paid from (01XXXXXXXXX).","pWallet");
        if($("#pTrx").value.trim().length<6)return bad("Enter the transaction ID from your "+method+" confirmation.","pTrx");
      }else{
        const num=$("#pCard").value.replace(/[\s-]/g,"");
        if(!/^\d{16}$/.test(num))return bad("Card number must be 16 digits.","pCard");
        const m=$("#pExp").value.trim().match(/^(\d{2})\/(\d{2})$/);
        if(!m||+m[1]<1||+m[1]>12)return bad("Expiry must be MM/YY.","pExp");
        const exp=new Date(2000+ +m[2],+m[1],0);
        if(exp<new Date())return bad("That card has expired.","pExp");
        if(!/^\d{3,4}$/.test($("#pCvv").value.trim()))return bad("CVV must be 3 or 4 digits.","pCvv");
      }
      const a=amounts();
      const order={id:uid("FFO"),date:new Date().toISOString(),subject,total,deposit:a.dep,
        promo:promo?"FRAME10":"",due:a.due,method,status:"Deposit received",
        name:$("#pName").value.trim(),email:$("#pEmail").value.trim()};
      const list=store.get("orders",[]);list.unshift(order);store.set("orders",list);
      if(!pkg)store.set("basket",[]);
      document.querySelector(".two-col").style.display="none";
      $("#payDone").innerHTML=`<div class="card" style="text-align:center;padding:42px;max-width:760px;margin:0 auto">
        <div style="font-size:2.6rem">🎉</div><h2>Slot reserved, ${esc(order.name.split(" ")[0])}.</h2>
        <p>Order <b class="frame-chip" style="font-size:.95rem">${order.id}</b> · ${esc(subject)}</p>
        <p class="mut" style="max-width:560px;margin:10px auto">${taka(a.due)} deposit received via ${method}.
        Your invoice is on its way to ${esc(order.email)}, and your producer will confirm the crew schedule within one working day.</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:18px">
          <a class="btn" href="dashboard.html">Open my studio</a>
          <a class="btn ghost" href="process.html">What happens next</a></div></div>`;
      window.scrollTo({top:0,behavior:"smooth"});
      toast("Deposit received — order "+order.id)};
  });
}

/* ---------------- accounts ---------------- */
function authShell(title,sub,formHtml){
  return `<section class="sec"><div class="wrap"><div class="card auth-card">
    <p class="eyebrow">Client studio</p><h1 style="font-size:2rem;margin-top:4px">${title}</h1>
    <p class="mut">${sub}</p>${formHtml}</div></div></section>`;
}
function pageSignup(){
  mount("login.html",authShell("Create your studio account",
    "Track quotes, deposits, saved projects and estimates in one place. Your password is hashed in this browser and never sent anywhere.",
    `<form id="suForm" novalidate>
      <label for="suName">Full name</label><input id="suName" autocomplete="name">
      <label for="suEmail">Email</label><input id="suEmail" type="email" autocomplete="email">
      <label for="suPhone">Mobile number</label><input id="suPhone" autocomplete="tel">
      <label for="suCompany">Company / channel (optional)</label><input id="suCompany" autocomplete="organization">
      <label for="suPw">Password (8+ characters)</label><input id="suPw" type="password" autocomplete="new-password">
      <label for="suPw2">Repeat password</label><input id="suPw2" type="password" autocomplete="new-password">
      <p class="field-err" id="suErr"></p>
      <button class="btn" type="submit" style="width:100%;justify-content:center;margin-top:16px">Create account</button>
      <p class="mut small" style="text-align:center;margin-top:16px">Already have an account? <a href="login.html" style="color:var(--coral);font-weight:720">Log in</a></p>
    </form>`),()=>{
    $("#suForm").onsubmit=async e=>{e.preventDefault();const err=$("#suErr");
      const bad=(m,id)=>{err.textContent=m;err.style.display="block";$("#"+id).classList.add("bad")};
      $$("#suForm .bad").forEach(x=>x.classList.remove("bad"));err.style.display="none";
      const name=$("#suName").value.trim(),em=$("#suEmail").value.trim().toLowerCase(),
            ph=$("#suPhone").value.trim(),pw=$("#suPw").value;
      if(name.length<3)return bad("Please enter your full name.","suName");
      if(!emailOk(em))return bad("Please enter a valid email address.","suEmail");
      if(!phoneOk(ph))return bad("Enter a valid Bangladeshi mobile number (01XXXXXXXXX).","suPhone");
      if(pw.length<8)return bad("Password must be at least 8 characters.","suPw");
      if(pw!==$("#suPw2").value)return bad("Passwords do not match.","suPw2");
      const list=users();
      if(list.some(u=>u.email===em))return bad("An account with this email already exists — log in instead.","suEmail");
      const salt=Math.random().toString(36).slice(2,12);
      list.push({name,email:em,phone:ph,company:$("#suCompany").value.trim(),salt,
        hash:await hashPw(pw,salt),joined:new Date().toISOString()});
      store.set("users",list);store.set("session",em);
      toast("Welcome to FrameForge, "+name.split(" ")[0]+".");
      location.href="dashboard.html"};
  });
}
function pageLogin(){
  mount("login.html",authShell("Welcome back",
    "Log in to your client studio to track quotes, deposits and saved work.",
    `<form id="liForm" novalidate>
      <label for="liEmail">Email</label><input id="liEmail" type="email" autocomplete="email">
      <label for="liPw">Password</label><input id="liPw" type="password" autocomplete="current-password">
      <p class="field-err" id="liErr"></p>
      <button class="btn" type="submit" style="width:100%;justify-content:center;margin-top:16px">Log in</button>
      <p class="mut small" style="text-align:center;margin-top:16px">
        <a href="forgot.html" style="color:var(--coral);font-weight:720">Forgot password?</a> ·
        New here? <a href="signup.html" style="color:var(--coral);font-weight:720">Create an account</a></p>
    </form>`),()=>{
    $("#liForm").onsubmit=async e=>{e.preventDefault();const err=$("#liErr");
      const em=$("#liEmail").value.trim().toLowerCase(),pw=$("#liPw").value;
      const u=users().find(x=>x.email===em);
      if(!u||await hashPw(pw,u.salt)!==u.hash){
        err.textContent="Email or password not recognised. Check both and try again.";
        err.style.display="block";return}
      store.set("session",em);toast("Welcome back, "+u.name.split(" ")[0]+".");
      location.href="dashboard.html"};
  });
}
function pageForgot(){
  mount("login.html",authShell("Reset your password",
    "Enter your account email and we will show a reset code here in your browser. Enter the code with a new password to finish.",
    `<form id="fgForm" novalidate>
      <label for="fgEmail">Account email</label><input id="fgEmail" type="email" autocomplete="email">
      <button class="btn ghost" type="button" id="fgSend" style="margin-top:14px">Show my reset code</button>
      <div id="fgStep2" style="display:none">
        <p class="card" style="margin-top:18px;text-align:center">Your reset code<br>
          <b class="frame-chip" id="fgCode" style="font-size:1.3rem"></b></p>
        <label for="fgCodeIn">Enter the code</label><input id="fgCodeIn" autocomplete="off">
        <label for="fgPw">New password (8+ characters)</label><input id="fgPw" type="password" autocomplete="new-password">
        <label for="fgPw2">Repeat new password</label><input id="fgPw2" type="password" autocomplete="new-password">
        <button class="btn" type="submit" style="width:100%;justify-content:center;margin-top:16px">Set new password</button>
      </div>
      <p class="field-err" id="fgErr"></p>
      <p class="mut small" style="text-align:center;margin-top:16px">Remembered it? <a href="login.html" style="color:var(--coral);font-weight:720">Log in</a></p>
    </form>`),()=>{
    let code="";
    const err=$("#fgErr");
    $("#fgSend").onclick=()=>{const em=$("#fgEmail").value.trim().toLowerCase();
      err.style.display="none";
      if(!users().some(u=>u.email===em)){
        err.textContent="No account found for that email. Check the address or create an account.";
        err.style.display="block";return}
      code=String(Math.floor(100000+Math.random()*900000));
      store.set("reset",{email:em,code});
      $("#fgCode").textContent=code;$("#fgStep2").style.display="block";
      toast("Reset code shown below — enter it to continue.")};
    $("#fgForm").onsubmit=async e=>{e.preventDefault();err.style.display="none";
      const em=$("#fgEmail").value.trim().toLowerCase(),saved=store.get("reset",null);
      const bad=m=>{err.textContent=m;err.style.display="block"};
      if(!saved||saved.email!==em)return bad("Request a reset code first.");
      if($("#fgCodeIn").value.trim()!==saved.code)return bad("That code does not match. Check and try again.");
      const pw=$("#fgPw").value;
      if(pw.length<8)return bad("New password must be at least 8 characters.");
      if(pw!==$("#fgPw2").value)return bad("Passwords do not match.");
      const list=users(),u=list.find(x=>x.email===em);
      u.salt=Math.random().toString(36).slice(2,12);u.hash=await hashPw(pw,u.salt);
      store.set("users",list);store.set("reset",null);store.set("session",em);
      toast("Password updated — welcome back, "+u.name.split(" ")[0]+".");
      location.href="dashboard.html"};
  });
}

/* ---------------- dashboard ---------------- */
function csvDownload(name,rows){
  const csv=rows.map(r=>r.map(c=>'"'+String(c==null?"":c).replace(/"/g,'""')+'"').join(",")).join("\n");
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
function pageDashboard(){
  const u=me();
  if(!u){mount("login.html",`<section class="sec"><div class="wrap"><div class="card auth-card" style="text-align:center">
    <div style="font-size:2.4rem">🎞️</div><h2>Your studio is behind a login</h2>
    <p class="mut">Log in to see quotes, deposits, saved projects and estimates.</p>
    <p style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:18px">
    <a class="btn" href="login.html">Log in</a><a class="btn ghost" href="signup.html">Create account</a></p>
    </div></div></section>`);return}
  const quotes=store.get("quotes",[]),orders=store.get("orders",[]),
        estimates=store.get("estimates",[]),apps=store.get("apps",[]),
        saved=PROJECTS.filter(p=>savedIds().includes(p.id));
  const tabs=[["overview","Overview"],["quotes","My quotes ("+quotes.length+")"],["orders","Deposits ("+orders.length+")"],
    ["saved","Saved projects ("+saved.length+")"],["estimates","Estimates ("+estimates.length+")"],
    ["apps","Applications ("+apps.length+")"],["profile","Profile"]];
  mount("login.html",`<section class="sec"><div class="wrap">
    <p class="eyebrow">Client studio</p>
    <h1 style="font-size:clamp(1.9rem,4.4vw,2.9rem)">Assalamu alaikum, ${esc(u.name.split(" ")[0])}</h1>
    <div class="dash-grid" style="margin-top:26px">
      <aside class="card" style="padding:16px"><div class="side-nav" id="dashNav">
        ${tabs.map((t,i)=>`<button data-tab="${t[0]}" class="${i===0?"on":""}">${t[1]}</button>`).join("")}
        <button id="dashLogout">Log out</button></div></aside>
      <div id="dashBody"></div>
    </div></div></section>`,()=>{
    const empty=(icon,title,msg,href,label)=>`<div class="card empty"><div style="font-size:2.2rem">${icon}</div>
      <h3>${title}</h3><p>${msg}</p>${href?`<a class="btn sm" href="${href}">${label}</a>`:""}</div>`;
    const views={
      overview:()=>`<div class="kpi-row">
          <div class="kpi"><b>${quotes.length}</b><span class="mut">briefs sent</span></div>
          <div class="kpi"><b>${orders.length}</b><span class="mut">deposits paid</span></div>
          <div class="kpi"><b>${saved.length}</b><span class="mut">saved projects</span></div>
          <div class="kpi"><b>${estimates.length}</b><span class="mut">saved estimates</span></div></div>
        <div class="card" style="margin-top:22px"><h3 style="margin-top:0">Next steps</h3>
          <ul class="tick-list">
          <li>${quotes.length?"Your latest brief <b>"+esc(quotes[0].id)+"</b> is with a director — reply within one working day.":"Send your first brief and a director replies within one working day."}</li>
          <li>Estimate a budget any time on the pricing page; saved estimates live here.</li>
          <li>Studio hours ${STUDIO.hours} — call <a href="tel:+8801712884510" style="color:var(--coral);font-weight:720">${STUDIO.phone}</a>.</li></ul>
          <p style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn sm" href="quote.html">Start a project</a>
          <a class="btn sm ghost" href="pricing.html">Estimate budget</a>
          <button class="btn sm teal" id="expAll">Export my data (CSV)</button></p></div>`,
      quotes:()=>quotes.length?`<div class="card"><h3 style="margin-top:0">My briefs & quotes</h3>
          <div class="table-scroll"><table><tr><th>Reference</th><th>Film</th><th>Budget</th><th>Deadline</th><th>Status</th><th></th></tr>
          ${quotes.map(q=>`<tr><td><span class="frame-chip">${q.id}</span><br><span class="mut small">${fmtDate(q.date)}</span></td>
            <td><b>${esc(q.title)}</b><br><span class="mut small">${esc(q.type)} · ${esc(q.duration)}${q.items&&q.items.length?" · "+q.items.length+" basket item(s)":""}</span></td>
            <td>${esc(q.budget)}</td><td>${fmtDate(q.deadline)}</td>
            <td><span class="status wait">${esc(q.status)}</span></td>
            <td><a class="btn sm ghost" href="checkout.html">Pay deposit</a></td></tr>`).join("")}</table></div>
          <p style="margin-top:16px"><button class="btn sm teal" id="expQuotes">Export quotes (CSV)</button></p></div>`
        :empty("🎬","No briefs yet","Your first brief takes four short steps.","quote.html","Start a project"),
      orders:()=>orders.length?`<div class="card"><h3 style="margin-top:0">Deposits & orders</h3>
          <div class="table-scroll"><table><tr><th>Order</th><th>Subject</th><th>Paid</th><th>Method</th><th>Status</th></tr>
          ${orders.map(o=>`<tr><td><span class="frame-chip">${o.id}</span><br><span class="mut small">${fmtDate(o.date)}</span></td>
            <td><b>${esc(o.subject)}</b>${o.promo?'<br><span class="mut small">Promo '+esc(o.promo)+'</span>':""}</td>
            <td>${taka(o.due)}</td><td>${esc(o.method)}</td>
            <td><span class="status ok">${esc(o.status)}</span></td></tr>`).join("")}</table></div>
          <p style="margin-top:16px"><button class="btn sm teal" id="expOrders">Export deposits (CSV)</button></p></div>`
        :empty("🧾","No deposits yet","Book a package or pay a quote deposit to reserve your slot.","pricing.html","See packages"),
      saved:()=>saved.length?`<div class="grid g2">${saved.map(projectCard).join("")}</div>`
        :empty("♥","Nothing saved yet","Tap the heart on any case study to keep it here.","work.html","Browse work"),
      estimates:()=>estimates.length?`<div class="card"><h3 style="margin-top:0">Saved estimates</h3>
          <div class="table-scroll"><table><tr><th>Reference</th><th>Film</th><th>Range</th><th>Schedule</th><th></th></tr>
          ${estimates.map(e=>`<tr><td><span class="frame-chip">${e.id}</span><br><span class="mut small">${fmtDate(e.date)}</span></td>
            <td><b>${esc(e.type)}</b><br><span class="mut small">${e.seconds}s · ${e.characters} character(s)${e.rush?" · rush":""}</span></td>
            <td>${taka(e.low)} – ${taka(e.high)}</td><td>~${e.weeks} weeks</td>
            <td><a class="btn sm ghost" href="quote.html">Brief it</a></td></tr>`).join("")}</table></div>
          <p style="margin-top:16px"><button class="btn sm teal" id="expEst">Export estimates (CSV)</button></p></div>`
        :empty("🧮","No estimates yet","Price a film in a minute on the pricing page.","pricing.html","Open estimator"),
      apps:()=>apps.length?`<div class="card"><h3 style="margin-top:0">Job applications</h3>
          <div class="table-scroll"><table><tr><th>Reference</th><th>Role</th><th>Applied</th><th>Status</th></tr>
          ${apps.map(a=>`<tr><td><span class="frame-chip">${a.id}</span></td><td><b>${esc(a.role)}</b></td>
            <td>${fmtDate(a.date)}</td><td><span class="status wait">${esc(a.status)}</span></td></tr>`).join("")}</table></div></div>`
        :empty("✏️","No applications yet","See open roles and apply with your reel.","careers.html","See open roles"),
      profile:()=>`<div class="card"><h3 style="margin-top:0">Profile</h3>
          <form id="pfForm" novalidate>
            <label for="pfName">Full name</label><input id="pfName" value="${esc(u.name)}" autocomplete="name">
            <label for="pfEmail">Email</label><input id="pfEmail" value="${esc(u.email)}" disabled>
            <label for="pfPhone">Mobile number</label><input id="pfPhone" value="${esc(u.phone||"")}" autocomplete="tel">
            <label for="pfCompany">Company / channel</label><input id="pfCompany" value="${esc(u.company||"")}" autocomplete="organization">
            <p class="mut small">Member since ${fmtDate(u.joined)}. Password changes live on the
              <a href="forgot.html" style="color:var(--coral);font-weight:720">reset page</a>.</p>
            <p class="field-err" id="pfErr"></p>
            <button class="btn" type="submit" style="margin-top:14px">Save profile</button>
          </form></div>`
    };
    const show=tab=>{$$("#dashNav button[data-tab]").forEach(b=>b.classList.toggle("on",b.dataset.tab===tab));
      $("#dashBody").innerHTML=views[tab]();bindSave($("#dashBody"));
      const on=(id,fn)=>{const el=$("#"+id);if(el)el.onclick=fn};
      on("expAll",()=>csvDownload("frameforge-my-data.csv",
        [["Section","Reference","Title","Date","Detail"]]
        .concat(quotes.map(q=>["Quote",q.id,q.title,q.date,q.budget+" · "+q.status]))
        .concat(orders.map(o=>["Deposit",o.id,o.subject,o.date,taka(o.due)+" via "+o.method]))
        .concat(estimates.map(e=>["Estimate",e.id,e.type+" "+e.seconds+"s",e.date,taka(e.low)+" – "+taka(e.high)]))
        .concat(saved.map(p=>["Saved project",p.id,p.title,p.year,p.cat]))));
      on("expQuotes",()=>csvDownload("frameforge-quotes.csv",
        [["Reference","Title","Type","Budget","Deadline","Status","Date"]]
        .concat(quotes.map(q=>[q.id,q.title,q.type,q.budget,q.deadline,q.status,q.date]))));
      on("expOrders",()=>csvDownload("frameforge-deposits.csv",
        [["Order","Subject","Project value","Deposit paid","Method","Status","Date"]]
        .concat(orders.map(o=>[o.id,o.subject,o.total,o.due,o.method,o.status,o.date]))));
      on("expEst",()=>csvDownload("frameforge-estimates.csv",
        [["Reference","Type","Seconds","Characters","Low","High","Weeks","Date"]]
        .concat(estimates.map(e=>[e.id,e.type,e.seconds,e.characters,e.low,e.high,e.weeks,e.date]))));
      const pf=$("#pfForm");
      if(pf)pf.onsubmit=e=>{e.preventDefault();const err=$("#pfErr");
        const name=$("#pfName").value.trim(),ph=$("#pfPhone").value.trim();
        if(name.length<3){err.textContent="Please enter your full name.";err.style.display="block";return}
        if(!phoneOk(ph)){err.textContent="Enter a valid Bangladeshi mobile number (01XXXXXXXXX).";err.style.display="block";return}
        const list=users(),rec=list.find(x=>x.email===u.email);
        rec.name=name;rec.phone=ph;rec.company=$("#pfCompany").value.trim();
        store.set("users",list);toast("Profile saved.");setTimeout(()=>location.reload(),700)};
    };
    $$("#dashNav button[data-tab]").forEach(b=>b.onclick=()=>show(b.dataset.tab));
    $("#dashLogout").onclick=()=>{store.set("session",null);toast("Logged out. See you at the next frame.");
      setTimeout(()=>location.href="index.html",600)};
    show("overview");
  });
}

/* ---------------- faq / 404 ---------------- */
function pageFaq(){
  mount("faq.html",`<section class="sec"><div class="wrap" style="max-width:860px">
    <p class="eyebrow">FAQ</p><h1 style="font-size:clamp(2rem,4.6vw,3.2rem)">Questions, answered straight</h1>
    <p class="lead">Costs, timelines, ownership and payment — the things every client asks before the first board.</p>
    <div style="margin-top:32px">${FAQS.map((f,i)=>`<div class="faq-item ${i===0?"open":""}">
      <button class="faq-q" data-faq>${esc(f.q)}<span>${i===0?"−":"+"}</span></button>
      <div class="faq-a"><p>${esc(f.a)}</p></div></div>`).join("")}</div>
    <div class="card" style="margin-top:30px;display:flex;gap:18px;flex-wrap:wrap;align-items:center;justify-content:space-between">
      <div><h3 style="margin:0">Still wondering something?</h3>
      <p class="mut" style="margin:4px 0 0">Write to us — a producer replies within one working day.</p></div>
      <a class="btn" href="contact.html">Contact the studio</a></div>
  </div></section>`,()=>{
    $$("[data-faq]").forEach(btn=>btn.onclick=()=>{const item=btn.parentElement,open=item.classList.contains("open");
      $$(".faq-item").forEach(x=>{x.classList.remove("open");x.querySelector(".faq-q span").textContent="+"});
      if(!open){item.classList.add("open");btn.querySelector("span").textContent="−"}});
  });
}
function page404(){
  mount("",`<section class="sec"><div class="wrap" style="text-align:center;max-width:680px">
    <div class="frame-chip" style="font-size:1rem">SC.404 · FRAME NOT FOUND</div>
    <h1 style="margin-top:20px">This frame was cut<br>from the final edit.</h1>
    <p class="lead" style="margin:0 auto">The page you are looking for is not in this production. The good scenes are one click away.</p>
    <p style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:26px">
      <a class="btn" href="index.html">Back to home</a>
      <a class="btn ghost" href="work.html">Browse the work</a>
      <a class="btn teal" href="quote.html">Start a project</a></p>
    <div class="storyboard" style="margin-top:36px;text-align:left"><img class="main" src="images/sketchbook.jpg" alt="Sketchbook pages at FrameForge">
      <div class="sb-row"><span>SC.404 · RECOVERED SKETCH</span><span class="frame-chip">24 FPS</span></div></div>
  </div></section>`);
}

/* ---------------- router ---------------- */
(function(){
  document.documentElement.dataset.theme=store.get("theme","dark");
  const page=document.body.dataset.page||"index.html";
  const routes={"index.html":pageHome,"work.html":pageWork,"project.html":pageProject,
    "services.html":pageServices,"pricing.html":pagePricing,"process.html":pageProcess,
    "about.html":pageAbout,"team.html":pageTeam,"careers.html":pageCareers,
    "blog.html":pageBlog,"article.html":pageArticle,"contact.html":pageContact,
    "quote.html":pageQuote,"checkout.html":pageCheckout,"login.html":pageLogin,
    "signup.html":pageSignup,"forgot.html":pageForgot,"dashboard.html":pageDashboard,
    "faq.html":pageFaq,"404.html":page404};
  (routes[page]||page404)();
})();
