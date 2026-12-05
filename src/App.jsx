import {useEffect,useMemo,useRef,useState} from 'react'
import {motion,AnimatePresence,useScroll,useSpring,useInView,animate,useMotionValue,useTransform} from 'framer-motion'
import {Github,Linkedin,Mail,Download,BarChart3,Bot,ShieldCheck,Pill,ScanFace,Camera,ExternalLink,Monitor,Smartphone} from 'lucide-react'
import {ResponsiveContainer,AreaChart,Area,LineChart,Line,BarChart,Bar,PieChart,Pie,Cell,XAxis,YAxis,Tooltip,CartesianGrid,ScatterChart,Scatter} from 'recharts'

// ---------- DATA ----------
const ME={name:'Ashray Moon',email:'ashraymoon98@gmail.com',github:'https://github.com/ASHRAY07',user:'ASHRAY07',linkedin:'https://www.linkedin.com/in/ashray-moon-270763264/',resume:'/Ashray_Moon_Resume.pdf',doi:'https://doi.org/10.70849/ijsci03062623159'}
const SKILLS = {'Programming': ['Python','SQL','C','JavaScript','HTML','CSS','Node.js'],
'Data Analytics': ['Pandas','NumPy','Matplotlib','Data Cleaning','Exploratory Data Analysis','Statistical Analysis'],
'Data Visualization & BI': ['Power BI','Tableau','Streamlit','Dashboard Development','Data Visualization'],
'Machine Learning & AI': ['Scikit-learn','TensorFlow','Keras','NLP','Regression','Classification','Clustering','Generative AI','RAG','OpenCV'],
'Tools & Platforms': ['Jupyter Notebook','Google Colab','VS Code','Git & GitHub','MongoDB','Microsoft Fabric','Flask','LangChain','ChromaDB']}
const TIMELINE=[
['2022','Started B.Tech in Artificial Intelligence Engineering at G.H. Raisoni College of Engineering and Management, Nagpur (CGPA 7.21).'],
['2025','Co-coordinated the BGMI LAN Tournament at college. Interned as a Full Stack Developer at V Kumar Solutions Pvt. Ltd. (Jun–Nov 2025): built and integrated 5+ REST APIs for a live web application.'],
['Nov 2025','Built Quick Med, a full-stack medicine ordering app with JWT auth and Admin/Buyer roles.'],
['Jan 2026','Built a LangChain + RAG wealth management chatbot with a Flask backend and Microsoft Fabric storage.'],
['May 2026','Published a review paper on Self-Regulating AI for Counterproductive Interaction Detection (IJSCI).'],
['2026','Completed B.Tech in Artificial Intelligence Engineering. Actively seeking Data Analyst, Junior Data Analyst and BI Analyst opportunities.']]
const PROJECTS=[
{t:'Road Accident Fatality Analysis and Prediction',c:'Data analytics',i:'chart',k:['Python','Pandas','Matplotlib','EDA','Linear Regression'],s:'Indian road accident data from MoRTH (2009–2012): trends, visual patterns and a 2013 prediction.',p:'Understand how road accident fatalities in India changed across 2009–2012.',m:'Clean and explore the MoRTH data, visualize trends with Matplotlib, then fit a linear regression to explore 2013.'},
{t:'Wealth Management Agentic AI Chatbot',c:'Agentic AI',i:'bot',k:['Python','LangChain','Flask','RAG','ChromaDB','Microsoft Fabric'],s:'A financial assistant for portfolio analysis, risk assessment and personalized recommendations.',p:'Give users contextual, multi-step answers to financial questions instead of generic replies.',m:'LangChain agent with RAG that keeps conversational context, a Flask backend, and Microsoft Fabric for scalable financial data storage.',f:'Delivers portfolio analysis, risk assessment and personalized investment recommendations, and handles multi-step financial queries while retaining conversational context. It demonstrates a real-world agentic AI application in the FinTech domain. Quantitative evaluation has not been documented.'},
{t:'Self-Regulating AI for Counterproductive Interaction Detection',c:'NLP research',i:'shield',k:['Python','BERT','DistilBERT','Flask','NLP'],s:'A safety-first multi-agent framework that checks toxicity, sentiment and intent before a chatbot responds.',p:'Conventional chatbots lack proactive moderation.',m:'Toxicity, sentiment, intent and explanation agents built on BERT/DistilBERT, plus a Policy Engine (Allow/Modify/Block) behind a Flask REST API and monitoring dashboard.',f:'Published as a review paper in the International Journal of Scientific Innovations (IJSCI), May 2026. It proposes a framework and includes a literature review.',link:'https://ijsci.com/paper-details.php/92823159',ll:'Read the paper'},
{t:'Quick Med — Online Medicine Ordering',c:'Full-stack',i:'pill',k:['HTML','CSS','JavaScript','Node.js','MongoDB','JWT'],s:'A medicine ordering platform with Admin and Buyer roles and a responsive interface.',p:'Let buyers order medicines online while admins manage inventory and transactions.',m:'Node.js + MongoDB backend with JWT authentication, role-based access, inventory management and transaction tracking; 10+ interactive pages.',f:'Page load time reduced by about 30% after frontend and API optimization (approximate figure from the resume).'},
{t:'Image Recognition Using OpenCV',c:'Computer vision',i:'face',k:['Python','OpenCV','Haar Cascade'],s:'Real-time face detection using your system camera with Python and OpenCV.',p:'Detect human faces through the computer’s camera using computer vision techniques.',m:'Accessed the system camera using Python and OpenCV, then applied Haar Cascade classifiers to detect faces in real time.',f:'Successfully implemented webcam-based face detection using Python and OpenCV. The project demonstrates real-time camera access and face detection using Haar Cascade classifiers.'},
{t:'Mini Car Surveillance System',c:'IoT / hardware',i:'cam',k:['Raspberry Pi','Infrared camera','Python','Mobile app'],s:'A camera-based surveillance project for monitoring and remote viewing.',p:'Monitor surroundings and view the feed remotely.',m:'Raspberry Pi with an infrared camera, Python, and a mobile application.'}]

// Extra showcase info. Edit freely. Add repo / live URLs when you have them.
const PMETA=[
{year:'',status:'Completed',role:'Data analysis & modelling',stats:[['2009–12','Data range'],['MoRTH','Source'],['2013','Forecast year']],repo:'',live:''},
{year:'Jan 2026',status:'Completed',role:'AI & backend',stats:[['RAG','Retrieval'],['Flask','API'],['Fabric','Storage']],repo:'',live:''},
{year:'May 2026',status:'Published',role:'Research & implementation',stats:[['IJSCI','Journal'],['4','AI agents'],['3','Policy actions']],repo:'',live:''},
{year:'Nov 2025',status:'Completed',role:'Full-stack developer',stats:[['10+','Pages'],['~30%','Faster loads'],['2','User roles']],repo:'',live:''},
{year:'',status:'Completed',role:'Computer vision',stats:[['Haar','Cascade'],['Real-time','Detection'],['Webcam','Input']],repo:'',live:''},
{year:'',status:'Completed',role:'Hardware & Python',stats:[['Pi','Raspberry Pi'],['IR','Camera'],['Mobile','App']],repo:'',live:''}]
const SHOW=PROJECTS.map((p,i)=>({...p,...PMETA[i],n:i}))
const NOTE='This project demonstrates the practical application of the technologies listed above. Further performance evaluation and quantitative results have not yet been documented.'

const MOVIES=['Your Name','Weathering with You','5 Centimetres per Second','I Want to Eat Your Pancreas','A Silent Voice','Bubble','Over the Sky','The Garden of Words','Flavors of Youth','Suzume','Josee, the Tiger and the Fish','The Boy and the Heron','The Tunnel to Summer, the Exit of Goodbye','Maquia','Spirited Away','A Whisker Away']
const SERIES=['One Piece','Haikyuu','Naruto','Dragon BallZ','Attack on Titan','Demon Slayer','Jujutsu Kaisen','Death Note','Tokyo Ghouls','Naruto & Shippuden','Bleach','Hunter x Hunter','Vinland Saga','Steins;Gate','Clannad','Violet Evergarden','Frieren','Solo Leveling','Dan Da Dan','Blue Lock','Haikyuu!!','Dr. Stone','My Hero Academia','One Punch Man','Spy x Family','Horimiya','Your Lie in April']
const GAMES={PC:['GTA Series','Valorant','CS2','Far Cry 4','Uncharted Series'],Mobile:['BGMI','EA FC']}

// ============================================================
// ASHRAY.AI: drop-in replacement for `const KB = [...]` and `function Ask()`
// Keep your existing imports (useEffect, useRef, useState, motion) and
// the existing ME, SKILLS, PROJECTS, GAMES, MOVIES, SERIES, Sec definitions.
// ============================================================

// ---------- 1. TEXT NORMALIZATION ----------
const STOP = new Set(
    'a an the is are was were be do does did he his him ashray ashrays of to in on for and or about me tell what who which how can you your with at it this that has have'.split(' ')
)
const stem = w => {
    if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) w = w.slice(0, -1)
    if (w.length > 4) w = w.replace(/(ing|ed)$/, '')
    return w
}
const norm = t =>
    t.toLowerCase()
        .replace(/[’']/g, '')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim()
        .split(' ')
        .filter(w => w && !STOP.has(w))
        .map(stem)

// ---------- 2. KNOWLEDGE BASE ----------
// id: unique | g: group (used for follow-up suggestions) | q: chip label
// k: keywords/phrases (multi-word phrases score higher) | a: answer string or function
// chip: show as a starter suggestion
const proj = i => {
    const p = PROJECTS[i]
    return `${p.t}: ${p.s} Problem: ${p.p} Approach: ${p.m} Tech: ${p.k.join(', ')}.${p.f ? ' ' + p.f : ''}`
}

const KB = [
    // ----- small talk -----
    {
        id: 'hi', g: 'misc', q: 'Hi', k: ['hi', 'hello', 'hey', 'hola', 'namaste'],
        a: () => 'Hello! Ask me about Ashray’s skills, projects, education or availability.'
    },
    {
        id: 'thanks', g: 'misc', q: 'Thanks', k: ['thanks', 'thank', 'thx', 'great', 'awesome'],
        a: () => 'Happy to help! Anything else you’d like to know about Ashray?'
    },

    // ----- professional -----
    {
        id: 'skills', g: 'pro', q: 'What are Ashray’s technical skills?', chip: 1,
        k: ['skill', 'technical', 'tech stack', 'technology', 'tool', 'language', 'data analytic', 'know', 'good at'],
        a: () => Object.entries(SKILLS).map(([k, v]) => `${k}: ${v.join(', ')}`).join('. ') + '.'
    },

    {
        id: 'avail', g: 'pro', q: 'Is he available for opportunities?', chip: 1,
        k: ['available', 'availability', 'opportunity', 'hire', 'hiring', 'looking for', 'seeking', 'job', 'role', 'position', 'open to', 'vacancy', 'fresher'],
        a: () => 'Yes! Ashray has completed his B.Tech in Artificial Intelligence Engineering and is actively seeking Data Analyst, Junior Data Analyst, AI Engineer, GenAI, AI/ML Trainee and BI Analyst opportunities. He also has Full Stack Developer internship experience at V Kumar Solutions Pvt. Ltd. (June–November 2025).'
    },

    {
        id: 'edu', g: 'pro', q: 'Where did he study?', chip: 1,
        k: ['study', 'education', 'college', 'university', 'degree', 'btech', 'b tech', 'cgpa', 'graduate', 'graduation', 'qualification', 'raisoni'],
        a: () => 'Ashray completed his B.Tech in Artificial Intelligence Engineering at G.H. Raisoni College of Engineering and Management, Nagpur (2022–2026), with a CGPA of 7.21.'
    },

    {
        id: 'intern', g: 'pro', q: 'Does Ashray have internship experience?',
        k: ['internship', 'intern', 'experience', 'work experience', 'full stack', 'v kumar', 'plobal'],
        a: () => 'Yes. Ashray worked as a Software Developer Intern at Plobal Apps, Pune (April–July 2022) and as a Full Stack Developer Intern at V Kumar Solutions Pvt. Ltd. (June–November 2025), where he built and integrated 5+ REST APIs for a live web application.'
    },

    {
        id: 'goal', g: 'pro', q: 'What type of job is Ashray looking for?',
        k: ['type of job', 'career goal', 'target', 'ambition', 'future', 'dream job', 'entry level'],
        a: () => 'Ashray is targeting entry-level Data Analyst, Junior Data Analyst, AI Engineer, GenAI, AI/ML Trainee and BI Analyst roles.'
    },

    {
        id: 'why', g: 'pro', q: 'Why is Ashray interested in data analytics?',
        k: ['why', 'interested', 'interest', 'motivation', 'passion', 'enjoy analytic'],
        a: () => 'Ashray enjoys exploring data, finding patterns and turning raw information into insights. He likes using Python, SQL and visualization tools to solve real-world problems, and his projects have deepened that interest through hands-on practice.'
    },

    {
        id: 'learning', g: 'pro', q: 'What is Ashray currently learning?',
        k: ['learn', 'currently', 'enjoy learn', 'focus', 'improve', 'upskill'],
        a: () => 'Ashray is strengthening his data analytics skills, especially Python, SQL, data visualization, Power BI and practical analytical projects. He also enjoys exploring AI, machine learning and new technologies.'
    },

    {
        id: 'contact', g: 'pro', q: 'How can I contact Ashray?',
        k: ['contact', 'email', 'reach', 'linkedin', 'github', 'resume', 'cv', 'connect', 'message'],
        a: () => `You can email ${ME.email}, connect on LinkedIn (linkedin.com/in/ashray-moon-270763264), see github.com/${ME.user}, or use the Download resume button at the top of this page.`
    },

    // ----- projects -----
    {
        id: 'projects', g: 'proj', q: 'What projects has he built?', chip: 1,
        k: ['project', 'portfolio', 'built', 'build', 'made', 'created'],
        a: () => `Ashray has ${PROJECTS.length} projects here: ${PROJECTS.map(p => p.t).join('; ')}. Ask about any one of them.`
    },

    {
        id: 'ai', g: 'proj', q: 'Tell me about his AI projects.', chip: 1,
        k: ['ai project', 'ai', 'genai', 'agentic', 'machine learning', 'ml'],
        a: () => 'Three main AI projects: an agentic wealth management chatbot (LangChain, RAG, Flask, Microsoft Fabric); a self-regulating multi-agent AI framework using BERT and DistilBERT, published as a review paper in IJSCI (May 2026); and OpenCV face detection with Haar Cascades.'
    },

    {
        id: 'p-accident', g: 'proj', q: 'Explain his best data analytics project.', chip: 1,
        k: ['best data analytic project', 'data analytic project', 'best project', 'road accident', 'accident', 'morth', 'fatality', 'regression'],
        a: () => proj(0)
    },
    {
        id: 'p-wealth', g: 'proj', q: 'Tell me about the wealth management chatbot.',
        k: ['wealth', 'langchain', 'rag', 'financial', 'finance', 'chatbot', 'portfolio analysis', 'chromadb'],
        a: () => proj(1)
    },
    {
        id: 'p-selfreg', g: 'proj', q: 'What is the self-regulating AI paper?',
        k: ['self regulating', 'paper', 'research', 'publication', 'published', 'ijsci', 'bert', 'toxicity', 'moderation', 'review paper'],
        a: () => proj(2)
    },
    {
        id: 'p-quickmed', g: 'proj', q: 'What is Quick Med?',
        k: ['quick med', 'medicine', 'pharmacy', 'jwt', 'mongodb', 'node', 'full stack project', 'ordering'],
        a: () => proj(3)
    },
    {
        id: 'p-opencv', g: 'proj', q: 'How does the OpenCV project work?',
        k: ['opencv', 'face', 'haar', 'computer vision', 'image recognition', 'camera', 'webcam'],
        a: () => proj(4)
    },
    {
        id: 'p-car', g: 'proj', q: 'What is the Mini Car Surveillance System?',
        k: ['car', 'surveillance', 'raspberry', 'iot', 'hardware', 'infrared'],
        a: () => proj(5)
    },

    // ----- anime -----
    {
        id: 'anime', g: 'anime', q: 'What anime does Ashray watch?', chip: 1,
        k: ['anime', 'favorite anime', 'favourite anime', 'best anime', 'series', 'show', 'manga', 'watch'],
        a: () => `Ashray is a big anime fan. A selection of what he has watched: ${SERIES.slice(0, 14).join(', ')} and more.`
    },
    {
        id: 'anime-movies', g: 'anime', q: 'What anime movies does Ashray like?',
        k: ['anime movie', 'movie', 'film', 'your name', 'suzume', 'silent voice', 'weathering', 'shinkai', 'ghibli'],
        a: () => `Ashray enjoys anime movies such as ${MOVIES.slice(0, 6).join(', ')} and many more.`
    },
    {
        id: 'onepiece', g: 'anime', q: 'Does Ashray watch One Piece?',
        k: ['one piece', 'luffy', 'episode', 'straw hat'],
        a: () => 'Yes! One Piece is on Ashray’s list and he has watched up to episode 1172.'
    },
    {
        id: 'scifi', g: 'anime', q: 'Does Ashray enjoy sci-fi anime?',
        k: ['sci fi', 'scifi', 'science fiction', 'steins gate', 'time travel'],
        a: () => 'Yes! Steins;Gate is among the anime Ashray enjoys.'
    },

    // ----- gaming -----
    {
        id: 'games', g: 'game', q: 'What games does Ashray play?', chip: 1,
        k: ['game', 'gaming', 'play', 'gamer', 'video game'],
        a: () => `On PC: ${GAMES.PC.join(', ')}. On mobile: ${GAMES.Mobile.join(' and ')}.`
    },
    {
        id: 'pc', g: 'game', q: 'Does Ashray play PC games?',
        k: ['pc game', 'pc', 'valorant', 'cs2', 'counter strike', 'gta', 'far cry', 'uncharted', 'computer game'],
        a: () => `Yes! On PC Ashray enjoys ${GAMES.PC.join(', ')}.`
    },
    {
        id: 'mobile', g: 'game', q: 'Does Ashray play mobile games?',
        k: ['mobile', 'bgmi', 'ea fc', 'fifa', 'phone game', 'pubg'],
        a: () => `Yes! On mobile Ashray plays ${GAMES.Mobile.join(' and ')}.`
    },
    {
        id: 'tournament', g: 'game', q: 'Has Ashray participated in gaming tournaments?',
        k: ['tournament', 'lan', 'esports', 'compete', 'competition', 'coordinator', 'event', 'organise', 'organize'],
        a: () => 'Yes! Ashray co-coordinated a BGMI LAN Tournament at G.H. Raisoni College in 2025.'
    },

    // ----- personal -----
    {
        id: 'hobbies', g: 'personal', q: 'What are Ashray’s hobbies?', chip: 1,
        k: ['hobby', 'hobbie', 'free time', 'outside coding', 'outside', 'fun', 'music', 'personal', 'leisure'],
        a: () => 'Outside coding, Ashray enjoys anime, video games, music, exploring new technologies and learning new things.'
    },
]

// Precompute normalized keywords once (not on every message)
const INDEX = KB.map(e => ({
    e,
    kw: e.k.map(k => {
        const t = norm(k)
        return { s: ' ' + t.join(' ') + ' ', w: t.length }
    }).filter(x => x.w)
}))
const START = KB.filter(e => e.chip)
const GREETING = 'Hi, I’m ASHRAY.AI. Ask me about Ashray’s skills, projects, education or availability.'
const FALLBACK = 'I can only answer from what’s in this portfolio: skills, projects, education, availability, anime and gaming. Try one of these:'

// ---------- 3. MATCHER ----------
function reply(text) {
    const qs = ' ' + norm(text).join(' ') + ' '
    let best = null, top = 0
    for (const { e, kw } of INDEX) {
        let s = 0
        for (const { s: k, w } of kw) if (qs.includes(k)) s += w > 1 ? 3 * w : 2
        if (s > top) { top = s; best = e }
    }
    if (!best || top < 2) return { a: FALLBACK, next: START.slice(0, 4) }
    // follow-ups: same group first, then starters
    const rel = KB.filter(e => e.g === best.g && e.id !== best.id)
    const next = [...rel, ...START.filter(e => e.g !== best.g && e.id !== best.id)].slice(0, 4)
    return { a: best.a(), next }
}

// ---------- 4. COMPONENT ----------
function Ask() {
    const [log, setLog] = useState([{ b: 1, t: GREETING }])
    const [q, setQ] = useState('')
    const [busy, setBusy] = useState(false)
    const [sugg, setSugg] = useState(START)
    const box = useRef(), timer = useRef()

    // scroll only the chat box (scrollIntoView can jump the whole page)
    useEffect(() => {
        const el = box.current
        if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
    }, [log, busy])
    useEffect(() => () => clearTimeout(timer.current), [])

    const ask = raw => {
        const t = raw.trim().slice(0, 200)
        if (!t || busy) return
        const r = reply(t)
        setLog(l => [...l, { t }])
        setBusy(true)
        timer.current = setTimeout(() => {
            setLog(l => [...l, { b: 1, t: r.a }])
            setSugg(r.next)
            setBusy(false)
        }, 350 + Math.min(r.a.length * 3, 650))
    }

    return (
        <Sec id="ask" ch="05" title="ASHRAY.AI" sub="Your portfolio assistant. Demo mode: answers come only from the portfolio data, with no API key in the browser.">
            <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-panel">
                <div className="border-b border-line px-5 py-3 font-mono text-sm">
                    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-acc" />ashray.ai · demo mode
                </div>

                <div ref={box} className="flex h-80 flex-col gap-3 overflow-auto p-5" aria-live="polite">
                    {log.map((m, i) => (
                        <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                            className={`max-w-[80%] rounded-xl px-4 py-2 text-[15px] ${m.b ? 'self-start bg-acc/15' : 'self-end bg-acc text-bg'}`}>
                            {m.t}
                        </motion.div>
                    ))}
                    {busy && (
                        <div className="flex gap-1 self-start rounded-xl bg-acc/15 px-4 py-3" aria-label="ASHRAY.AI is typing">
                            {[0, 1, 2].map(i => (
                                <motion.span key={i} className="h-1.5 w-1.5 rounded-full bg-acc"
                                    animate={{ opacity: [.3, 1, .3] }} transition={{ duration: 1, repeat: Infinity, delay: i * .15 }} />
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex flex-wrap gap-2 px-5 pb-3">
                    {sugg.map(k => (
                        <button key={k.id} type="button" disabled={busy} onClick={() => ask(k.q)}
                            className="rounded-full border border-line px-3 py-1 text-sm transition hover:border-acc disabled:opacity-40">
                            {k.q}
                        </button>
                    ))}
                </div>

                <form onSubmit={e => { e.preventDefault(); ask(q); setQ('') }} className="flex border-t border-line">
                    <input value={q} onChange={e => setQ(e.target.value)} maxLength={200} aria-label="Your question"
                        placeholder="Ask about skills, projects or availability"
                        className="min-w-0 flex-1 bg-transparent px-5 py-3 outline-none" />
                    <button disabled={busy || !q.trim()} className="bg-acc px-6 font-medium text-bg disabled:opacity-40">Ask</button>
                </form>
            </div>
        </Sec>
    )
}

// ---------- BACKGROUND ----------
const IDS=[['story','Story'],['skills','Skills'],['github','GitHub'],['projects','Projects'],['playground','Playground'],['ask','Ask AI'],['beyond','Beyond'],['connect','Connect']]
function Bg(){const c=useRef(),[act,setAct]=useState('');
useEffect(()=>{const cv=c.current,x=cv.getContext('2d'),mp={x:-999,y:-999};let w,h,P=[],raf
const rs=()=>{w=cv.width=innerWidth;h=cv.height=innerHeight;P=Array.from({length:Math.min(70,Math.floor(w/20))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3}))};rs()
const mm=e=>{mp.x=e.clientX;mp.y=e.clientY;document.documentElement.style.setProperty('--mx',e.clientX+'px');document.documentElement.style.setProperty('--my',e.clientY+'px')}
addEventListener('resize',rs);addEventListener('pointermove',mm)
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
const f=()=>{x.clearRect(0,0,w,h);for(const p of P){if(!reduce){p.x=(p.x+p.vx+w)%w;p.y=(p.y+p.vy+h)%h}x.fillStyle='rgba(198,244,50,.55)';x.fillRect(p.x,p.y,1.6,1.6)}
for(let i=0;i<P.length;i++){for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i].x-P[j].x,P[i].y-P[j].y);if(d<110){x.strokeStyle=`rgba(198,244,50,${.12*(1-d/110)})`;x.beginPath();x.moveTo(P[i].x,P[i].y);x.lineTo(P[j].x,P[j].y);x.stroke()}}
const d=Math.hypot(P[i].x-mp.x,P[i].y-mp.y);if(d<170){x.strokeStyle=`rgba(198,244,50,${.35*(1-d/170)})`;x.beginPath();x.moveTo(P[i].x,P[i].y);x.lineTo(mp.x,mp.y);x.stroke()}}
if(!reduce)raf=requestAnimationFrame(f)};f()
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setAct(e.target.id)),{rootMargin:'-40% 0px -55% 0px'})
IDS.forEach(([id])=>{const el=document.getElementById(id);el&&io.observe(el)})
return()=>{cancelAnimationFrame(raf);removeEventListener('resize',rs);removeEventListener('pointermove',mm);io.disconnect()}},[])
return <>
<canvas ref={c} aria-hidden className="pointer-events-none fixed inset-0 -z-10"/>
<div aria-hidden className="pointer-events-none fixed inset-0 -z-10 hidden md:block" style={{background:'radial-gradient(420px circle at var(--mx,50%) var(--my,30%),rgba(198,244,50,.07),transparent 70%)'}}/>
<motion.div aria-hidden initial={{y:0}} animate={{y:'-101%'}} transition={{duration:.9,delay:.15,ease:[.7,0,.2,1]}} className="pointer-events-none fixed inset-0 z-50 grid place-items-center bg-acc"><span className="font-mono text-bg">ashray.moon</span></motion.div>
<nav aria-label="Chapter progress" className="fixed right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 lg:flex">{IDS.map(([id,l])=><a key={id} href={'#'+id} aria-label={l} className="group flex items-center justify-end gap-2"><span className="rounded bg-panel px-2 py-0.5 text-xs opacity-0 transition group-hover:opacity-100">{l}</span><motion.span animate={{scale:act===id?1.6:1,backgroundColor:act===id?'#c6f432':'#33373d'}} className="block h-2 w-2 rounded-full"/></a>)}</nav></>}

// ---------- CONSTELLATION ----------
const N={Python:[50,32,'Main language across analysis, ML, NLP and the backend projects.'],SQL:[12,14,'Querying and shaping relational data for analysis.'],Pandas:[30,14,'Cleaning and exploring tabular data; used in the road accident analysis.'],NumPy:[30,40,'Fast numerical arrays underneath most of the Python data stack.'],Matplotlib:[12,36,'Plotting trends and patterns; used in the road accident analysis.'],MongoDB:[24,27,'Document database behind Quick Med.'],'Power BI':[6,52,'Dashboards and BI reporting.'],Tableau:[22,56,'Dashboards and visual analytics.'],'MS Fabric':[44,8,'Scalable data storage used in the wealth management chatbot.'],'Scikit-learn':[66,14,'Classical ML: regression, classification, clustering and model evaluation.'],TensorFlow:[86,18,'Deep learning framework.'],Keras:[91,38,'High-level API for building neural networks on TensorFlow.'],NLP:[72,42,'Language processing; used in the self-regulating AI research.'],BERT:[60,56,'BERT and DistilBERT: toxicity, sentiment and intent classification.'],OpenCV:[84,57,'Computer vision; the Haar Cascade face detection project.'],Flask:[40,50,'Lightweight Python web framework for APIs and dashboards.'],LangChain:[62,28,'Agent orchestration for the wealth management chatbot.'],RAG:[50,19,'Retrieval-augmented generation: answers grounded in retrieved documents.'],ChromaDB:[77,29,'Vector database for retrieval.']}
const E=[['Python','Pandas'],['Python','NumPy'],['Pandas','NumPy'],['NumPy','Matplotlib'],['Pandas','Matplotlib'],['Pandas','SQL'],['SQL','MongoDB'],['SQL','Power BI'],['Power BI','Tableau'],['Power BI','MS Fabric'],['Python','Scikit-learn'],['Scikit-learn','TensorFlow'],['TensorFlow','Keras'],['Python','TensorFlow'],['Python','Flask'],['Flask','LangChain'],['Python','LangChain'],['LangChain','RAG'],['RAG','ChromaDB'],['LangChain','ChromaDB'],['Python','NLP'],['NLP','BERT'],['Python','OpenCV'],['MS Fabric','LangChain'],['Python','RAG']]
function Constellation(){const [a,setA]=useState(null);const nb=k=>E.flatMap(([p,q])=>p===k?[q]:q===k?[p]:[])
const on=k=>!a||a===k||nb(a).includes(k)
return <div className="mt-8 rounded-2xl border border-line bg-panel/70 p-3 backdrop-blur">
<svg viewBox="0 0 100 64" className="w-full" role="img" aria-label="Technology constellation. Hover or tap a node.">
{E.map(([p,q],i)=>{const hot=a&&(p===a||q===a);return <motion.line key={i} x1={N[p][0]} y1={N[p][1]} x2={N[q][0]} y2={N[q][1]} stroke={hot?'#c6f432':'#4a5058'} strokeWidth={hot?.5:.18} opacity={!a||hot?1:.25} initial={{pathLength:0}} whileInView={{pathLength:1}} viewport={{once:true}} transition={{duration:1.2,delay:i*.04}}/>})}
{Object.entries(N).map(([k,[x,y]],i)=><motion.g key={k} tabIndex={0} role="button" aria-label={k} style={{cursor:'pointer',outline:'none'}} onMouseEnter={()=>setA(k)} onFocus={()=>setA(k)} onClick={()=>setA(k)} onMouseLeave={()=>setA(null)} onBlur={()=>setA(null)} animate={{y:[0,i%2?-.8:.8,0]}} transition={{duration:4+i%3,repeat:Infinity,ease:'easeInOut'}}>
<circle cx={x} cy={y} r={a===k?2.6:1.8} fill={on(k)?'#c6f432':'#33373d'} style={{transition:'r .2s'}}/><circle cx={x} cy={y} r={4} fill="transparent"/>
<text x={x} y={y-3} textAnchor="middle" fontSize="2.5" fill={on(k)?'#ecece6':'#6b7078'}>{k}</text></motion.g>)}</svg>
<p className="min-h-[3rem] px-3 pb-2 text-sm text-neutral-300">{a?<><b className="text-acc">{a}</b>: {N[a][2]} <span className="text-neutral-500">Connected to {nb(a).join(', ')}.</span></>:'Hover or tap a technology to see what it’s for and what it connects to.'}</p></div>}

// ---------- PLAYGROUND ----------
const A='#c6f432',TT={contentStyle:{background:'#1e2125',border:'1px solid #33373d',borderRadius:8},labelStyle:{color:'#ecece6'}}
const card='rounded-2xl border border-line bg-panel/80 p-5 backdrop-blur'
const B=({on,...p})=><button {...p} className={`rounded-lg border px-3 py-1.5 text-sm transition disabled:opacity-40 ${on?'border-acc bg-acc text-bg':'border-line hover:border-acc'}`}/>
const rnd=n=>Array.from({length:n},()=>8+Math.floor(Math.random()*92))
const Sub=({t,s})=><div className="mb-4"><h3 className="text-xl font-bold">{t}</h3><p className="text-sm text-neutral-400">{s}</p></div>
function steps(alg,a0){const a=[...a0],S=[],n=a.length,p=(t,i,j)=>S.push({a:[...a],t,i,j}),sw=(i,j)=>{[a[i],a[j]]=[a[j],a[i]];p('s',i,j)}
if(alg==='Bubble')for(let i=0;i<n-1;i++)for(let j=0;j<n-i-1;j++){p('c',j,j+1);if(a[j]>a[j+1])sw(j,j+1)}
if(alg==='Selection')for(let i=0;i<n-1;i++){let m=i;for(let j=i+1;j<n;j++){p('c',m,j);if(a[j]<a[m])m=j}if(m!==i)sw(i,m)}
if(alg==='Insertion')for(let i=1;i<n;i++){let j=i;while(j>0){p('c',j-1,j);if(a[j-1]>a[j]){sw(j-1,j);j--}else break}}
return S}
function Sort(){const [alg,setAlg]=useState('Bubble'),[arr,setArr]=useState(()=>rnd(24)),[idx,setIdx]=useState(-1),[play,setPlay]=useState(false),[ms,setMs]=useState(60)
const S=useMemo(()=>steps(alg,arr),[alg,arr]),last=S.length-1,done=idx>=last&&idx>=0,fr=idx<0?arr:S[idx].a,cur=idx<0?null:S[idx]
const cmp=S.slice(0,idx+1).filter(s=>s.t==='c').length,swp=S.slice(0,idx+1).filter(s=>s.t==='s').length
useEffect(()=>{if(!play)return;const t=setInterval(()=>setIdx(i=>{if(i>=last){setPlay(false);return i}return i+1}),ms);return()=>clearInterval(t)},[play,ms,last])
const reset=()=>{setPlay(false);setIdx(-1)}
return <div className={card}><Sub t="Sorting visualizer" s="Watch each algorithm compare (white) and swap (lime) elements."/>
<div className="mb-4 flex flex-wrap items-center gap-2">{['Bubble','Selection','Insertion'].map(x=><B key={x} on={alg===x} onClick={()=>{setAlg(x);reset()}}>{x} sort</B>)}
<span className="mx-1 hidden h-5 w-px bg-line sm:block"/><B onClick={()=>setPlay(p=>!p)} disabled={done}>{play?'Pause':idx<0?'Start':'Resume'}</B><B onClick={reset}>Reset</B><B onClick={()=>{setArr(rnd(24));reset()}}>Randomize</B>
<label className="flex items-center gap-2 text-sm text-neutral-400">Speed<input type="range" min="1" max="100" value={101-Math.round(ms/4)} onChange={e=>setMs((101-e.target.value)*4)} aria-label="Speed" className="accent-[#c6f432]"/></label></div>
<div className="flex h-48 items-end gap-[3px]" role="img" aria-label="Array bars">{fr.map((v,i)=><motion.div key={i} layout transition={{duration:.08}} style={{height:v+'%'}} className="flex-1 rounded-t" animate={{backgroundColor:done?A:cur&&(i===cur.i||i===cur.j)?(cur.t==='s'?A:'#ecece6'):'#3a3f46'}}/>)}</div>
<p className="mt-3 font-mono text-sm text-neutral-300">comparisons: <b className="text-acc">{cmp}</b> · swaps: <b className="text-acc">{swp}</b>{done&&' · sorted'}</p></div>}
function Bin(){const mk=()=>[...new Set(rnd(40))].sort((a,b)=>a-b).slice(0,15),[arr,setArr]=useState(mk),[t,setT]=useState(''),[S,setS]=useState([]),[k,setK]=useState(-1)
const run=()=>{const x=Number(t);if(t===''||isNaN(x))return;let lo=0,hi=arr.length-1;const s=[];while(lo<=hi){const mid=(lo+hi)>>1;s.push({lo,hi,mid,v:arr[mid]});if(arr[mid]===x){s[s.length-1].f=1;break}arr[mid]<x?lo=mid+1:hi=mid-1}setS(s);setK(0)}
useEffect(()=>{if(k<0||k>=S.length-1)return;const id=setTimeout(()=>setK(k+1),900);return()=>clearTimeout(id)},[k,S])
const s=S[k],fin=s&&k===S.length-1,found=fin&&s.f,x=Number(t)
return <div className={card}><Sub t="Binary search visualizer" s="Each step halves the search range of a sorted array."/>
<div className="mb-4 flex flex-wrap items-center gap-2"><input value={t} onChange={e=>setT(e.target.value)} inputMode="numeric" placeholder="Target" aria-label="Target value" className="w-24 rounded-lg border border-line bg-transparent px-3 py-1.5 text-sm outline-none focus:border-acc"/>
<B on onClick={run}>Search</B><B onClick={()=>setT(String(arr[Math.floor(Math.random()*arr.length)]))}>Pick from array</B><B onClick={()=>{setArr(mk());setS([]);setK(-1)}}>New array</B></div>
<div className="grid grid-cols-5 gap-1.5 sm:grid-cols-8 md:grid-cols-[repeat(15,minmax(0,1fr))]">{arr.map((v,i)=>{const r=s&&i>=s.lo&&i<=s.hi,m=s&&i===s.mid;return <motion.div key={i} animate={{scale:m?1.12:1,opacity:s&&!r?.3:1}} className={`rounded-md border py-2 text-center font-mono text-sm ${m?(found?'border-acc bg-acc text-bg':'border-white bg-white text-bg'):r?'border-acc':'border-line'}`}>{v}<div className="text-[10px] text-neutral-500">{i}</div></motion.div>})}</div>
<div className="mt-3 font-mono text-sm text-neutral-300">{S.slice(0,k+1).map((q,i)=><p key={i}>step {i+1}: range [{q.lo}..{q.hi}], mid={q.mid} → {q.v} {q.v===x?'= target':q.v<x?'< target, go right':'> target, go left'}</p>)}
{fin&&<p className="mt-1 text-acc">{found?`Found ${x} at index ${s.mid} in ${S.length} step(s).`:`${x} is not in the array (${S.length} step(s)).`}</p>}</div></div>}
const MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],BASE=[42,38,45,51,49,57,62,60,66,71,78,92],CAT={Electronics:[.34,120],Apparel:[.24,55],Home:[.18,80],Beauty:[.14,38],Grocery:[.1,30]},REG={All:1,North:.38,South:.34,West:.28},SEG=[['Loyal',32],['Regular',41],['New',19],['At risk',8]],PC=[A,'#8fb523','#5f7a1a','#ecece6']
// ---------- ANALYTICS LAB (CSV upload + retail demo) ----------
const MISS=/^(|na|n\/a|null|nan|none|-)$/i,sel='rounded-lg border border-line bg-[#1e2125] px-2 py-1.5 text-sm outline-none focus:border-acc'
const nf=n=>n==null||!isFinite(n)?'–':Math.abs(n)>=1000?Math.round(n).toLocaleString():String(+n.toFixed(2))
const K=({l,v,s})=><div className="rounded-xl border border-line bg-white/[.03] p-3"><div className="text-xs text-neutral-400">{l}</div><div className="text-xl font-bold text-acc">{v}</div>{s&&<div className="text-[11px] text-neutral-500">{s}</div>}</div>
function parseCSV(t){t=t.replace(/^\uFEFF/,'');const f=t.split('\n')[0]||'',d=[',',';','\t'].map(c=>[c,f.split(c).length]).sort((a,b)=>b[1]-a[1])[0][0],rows=[];let r=[],c='',q=false
const end=()=>{r.push(c);c='';if(r.some(x=>x.trim()!==''))rows.push(r);r=[]}
for(let i=0;i<t.length;i++){const h=t[i];if(q){if(h==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=h}else if(h==='"')q=true;else if(h===d){r.push(c);c=''}else if(h==='\n'||h==='\r'){if(h==='\r'&&t[i+1]==='\n')i++;end()}else c+=h}
end();return rows}
function profile(name,raw){if(raw.length<2)throw new Error('The file needs a header row and at least one data row.')
const seen={},cols=raw[0].map((h,i)=>{h=h.trim()||'column_'+(i+1);seen[h]=(seen[h]||0)+1;return seen[h]>1?h+'_'+seen[h]:h})
const rows=raw.slice(1,50001).map(r=>Object.fromEntries(cols.map((c,i)=>[c,(r[i]??'').trim()])))
const info=cols.map(c=>{const ok=rows.map(r=>r[c]).filter(v=>!MISS.test(v)),nn=ok.map(Number).filter(Number.isFinite).length,num=ok.length>0&&nn/ok.length>=.9
rows.forEach(r=>{const v=r[c];r[c]=MISS.test(v)?null:num?(Number.isFinite(Number(v))?Number(v):null):v})
const vals=rows.map(r=>r[c]).filter(v=>v!==null),cnt=new Map();vals.forEach(v=>cnt.set(v,(cnt.get(v)||0)+1))
const o={c,num,miss:rows.length-vals.length,uniq:cnt.size,top:[...cnt].sort((a,b)=>b[1]-a[1]).slice(0,3)}
if(num&&vals.length){const s=[...vals].sort((a,b)=>a-b);Object.assign(o,{min:s[0],max:s[s.length-1],mean:vals.reduce((a,b)=>a+b,0)/vals.length,med:s.length%2?s[(s.length-1)/2]:(s[s.length/2-1]+s[s.length/2])/2})}
return o})
return{name,cols,rows,info,cut:raw.length-1>50000}}
function corr(rows,a,b){let n=0,sx=0,sy=0,sxx=0,syy=0,sxy=0;for(const r of rows){const x=r[a],y=r[b];if(typeof x!=='number'||typeof y!=='number')continue;n++;sx+=x;sy+=y;sxx+=x*x;syy+=y*y;sxy+=x*y}
const d=Math.sqrt((n*sxx-sx*sx)*(n*syy-sy*sy));return n>2&&d>0?(n*sxy-sx*sy)/d:null}
function insights(ds,fr,y){const o=[],I=ds.info,N=ds.rows.length
const v=y?fr.map(r=>r[y]).filter(n=>typeof n==='number'):[];if(v.length)o.push(`${y} (current filters): highest ${nf(Math.max(...v))}, lowest ${nf(Math.min(...v))}, average ${nf(v.reduce((a,b)=>a+b,0)/v.length)} across ${v.length} values.`)
I.filter(i=>!i.num&&i.top[0]).slice(0,2).forEach(i=>o.push(`Most frequent ${i.c}: “${i.top[0][0]}”, ${i.top[0][1]} of ${N-i.miss} filled records (${(100*i.top[0][1]/(N-i.miss)).toFixed(0)}%).`))
const m=I.filter(i=>i.miss).sort((a,b)=>b.miss-a.miss).slice(0,3);o.push(m.length?'Missing values: '+m.map(i=>`${i.c} ${i.miss} (${(100*i.miss/N).toFixed(1)}%)`).join(', ')+'.':'No missing values found.')
const nc=I.filter(i=>i.num).slice(0,8);let best=null;for(let a=0;a<nc.length;a++)for(let b=a+1;b<nc.length;b++){const r=corr(fr,nc[a].c,nc[b].c);if(r!=null&&(!best||Math.abs(r)>Math.abs(best[2])))best=[nc[a].c,nc[b].c,r]}
if(best)o.push(`Strongest correlation among numeric columns: ${best[0]} vs ${best[1]}, r = ${best[2].toFixed(2)}. Correlation does not imply causation.`);return o}
const sampleCSV=()=>{let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647,R=['North','South','West'],C=['Electronics','Apparel','Home','Beauty'];let o='region,category,units,price,rating\n';for(let i=0;i<60;i++){const c=C[Math.floor(r()*4)],u=Math.round(5+r()*45),p=Math.round((20+r()*180)*10)/10;o+=`${R[Math.floor(r()*3)]},${c},${u},${p},${i%11===0?'':(3+r()*2).toFixed(1)}\n`}return o}
function CSVLab(){const [ds,setDs]=useState(null),[err,setErr]=useState(''),[busy,setBusy]=useState(false),[flt,setFlt]=useState({}),[x,setX]=useState(''),[y,setY]=useState(''),[type,setType]=useState('Bar'),[agg,setAgg]=useState('sum'),[drag,setDrag]=useState(false)
const reset=()=>{setDs(null);setErr('');setFlt({});setX('');setY('')}
const load=(name,text)=>{setBusy(true);setErr('');setTimeout(()=>{try{if(!text.trim())throw new Error('This file is empty.');const d=profile(name,parseCSV(text));setDs(d);setFlt({});const c=d.info.find(i=>!i.num)||d.info[0],n=d.info.find(i=>i.num);setX(c.c);setY(n?n.c:'')}catch(e){setErr(e.message||'Could not read this file.');setDs(null)}setBusy(false)},40)}
const file=f=>{if(!f)return;if(!/\.(csv|tsv|txt)$/i.test(f.name))return setErr('Please choose a .csv file.');if(f.size>5*1024*1024)return setErr('File is larger than 5 MB. Try a smaller sample of it.');const r=new FileReader();r.onerror=()=>setErr('Could not read the file.');r.onload=()=>load(f.name,String(r.result));r.readAsText(f)}
const fr=useMemo(()=>ds?ds.rows.filter(r=>Object.entries(flt).every(([c,v])=>v==='All'||String(r[c])===v)):[],[ds,flt])
const I=ds?.info||[],xi=I.find(i=>i.c===x),yi=I.find(i=>i.c===y),fcols=I.filter(i=>!i.num&&i.uniq>0&&i.uniq<=30).slice(0,4)
const opts=useMemo(()=>Object.fromEntries(fcols.map(i=>[i.c,[...new Set(ds.rows.map(r=>r[i.c]).filter(v=>v!==null))].sort()])),[ds])
const cd=useMemo(()=>{if(!ds||!xi)return[];if(type==='Scatter')return fr.filter(r=>typeof r[x]==='number'&&typeof r[y]==='number').slice(0,500).map(r=>({x:r[x],y:r[y]}))
if(!xi.num||type==='Pie'){const m=new Map();fr.forEach(r=>{if(r[x]==null)return;const k=String(r[x]),o=m.get(k)||{n:0,s:0,c:0};o.n++;if(typeof r[y]==='number'){o.s+=r[y];o.c++}m.set(k,o)});return[...m].map(([k,o])=>({k,v:agg==='count'||!yi?.num?o.n:agg==='avg'?o.s/(o.c||1):o.s})).sort((p,q)=>q.v-p.v).slice(0,type==='Pie'?8:20)}
return fr.filter(r=>r[x]!=null&&typeof r[y]==='number').sort((p,q)=>p[x]-q[x]).slice(0,type==='Bar'?40:300).map(r=>({k:r[x],v:r[y]}))},[fr,x,y,type,agg])
const hist=useMemo(()=>{const v=yi?.num?fr.map(r=>r[y]).filter(n=>typeof n==='number'):[];if(!v.length)return[];const mn=Math.min(...v),mx=Math.max(...v),w=(mx-mn)/10||1,b=Array.from({length:10},(_,i)=>({k:nf(mn+i*w),v:0}));v.forEach(n=>b[Math.min(9,Math.floor((n-mn)/w))].v++);return b},[fr,y])
const ins=useMemo(()=>ds?insights(ds,fr,y):[],[ds,fr,y]),mc=I.reduce((s,i)=>s+i.miss,0),ax={stroke:'#6b7078',fontSize:11}
const ch=()=>{if(!cd.length)return<p className="grid h-full place-items-center text-sm text-neutral-500">No plottable data for this selection. Try another column or chart type.</p>
const g=<><CartesianGrid stroke="#2a2e33"/><XAxis dataKey="k" {...ax}/><YAxis {...ax} width={44}/><Tooltip {...TT}/></>
return<ResponsiveContainer>{type==='Bar'?<BarChart data={cd}>{g}<Bar dataKey="v" fill={A} radius={[3,3,0,0]}/></BarChart>:type==='Line'?<LineChart data={cd}>{g}<Line dataKey="v" stroke={A} dot={cd.length<40}/></LineChart>:type==='Area'?<AreaChart data={cd}>{g}<Area dataKey="v" stroke={A} fill={A} fillOpacity={.2}/></AreaChart>:type==='Scatter'?<ScatterChart><CartesianGrid stroke="#2a2e33"/><XAxis type="number" dataKey="x" name={x} {...ax}/><YAxis type="number" dataKey="y" name={y} {...ax} width={44}/><Tooltip {...TT}/><Scatter data={cd} fill={A}/></ScatterChart>:<PieChart><Pie data={cd} dataKey="v" nameKey="k" outerRadius={85} stroke="#16181b" label={({k})=>k} fontSize={11}>{cd.map((_,i)=><Cell key={i} fill={['#c6f432','#8fb523','#5f7a1a','#ecece6','#9aa09a','#3a3f46','#b8d94a','#6b7078'][i%8]}/>)}</Pie><Tooltip {...TT}/></PieChart>}</ResponsiveContainer>}
if(!ds)return<div><label onDragOver={e=>{e.preventDefault();setDrag(true)}} onDragLeave={()=>setDrag(false)} onDrop={e=>{e.preventDefault();setDrag(false);file(e.dataTransfer.files[0])}} className={`flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed p-10 text-center transition ${drag?'border-acc bg-acc/10':'border-line hover:border-acc'}`}><span className="text-lg font-bold">{busy?'Parsing…':'Drop a CSV here or click to browse'}</span><span className="text-sm text-neutral-400">Up to 5 MB. Your file is read in your browser and is never uploaded anywhere.</span><input type="file" accept=".csv,.tsv,.txt,text/csv" className="sr-only" onChange={e=>{file(e.target.files[0]);e.target.value=''}}/></label>
{err&&<p role="alert" className="mt-3 rounded-lg border border-red-400/40 bg-red-400/10 px-4 py-2 text-sm text-red-200">{err}</p>}
<div className="mt-4 flex items-center gap-3 text-sm text-neutral-400"><B onClick={()=>load('sample_sales.csv (sample data)',sampleCSV())}>Try a sample dataset</B>No file handy? This loads 60 generated rows, with a few missing ratings on purpose.</div></div>
return<div className="space-y-5"><div className="flex flex-wrap items-center gap-3"><b>{ds.name}</b><span className="text-sm text-neutral-400">{ds.rows.length.toLocaleString()} rows × {ds.cols.length} columns{ds.cut&&' (first 50,000 rows used)'}</span><span className="ml-auto flex gap-2"><label className="cursor-pointer rounded-lg border border-line px-3 py-1.5 text-sm hover:border-acc">Replace file<input type="file" accept=".csv,.tsv,.txt,text/csv" className="sr-only" onChange={e=>{file(e.target.files[0]);e.target.value=''}}/></label><B onClick={reset}>Reset</B></span></div>
{err&&<p role="alert" className="rounded-lg border border-red-400/40 bg-red-400/10 px-4 py-2 text-sm text-red-200">{err}</p>}
<div className="grid grid-cols-2 gap-3 md:grid-cols-4"><K l="Records" v={fr.length.toLocaleString()} s={fr.length!==ds.rows.length?`of ${ds.rows.length.toLocaleString()} after filters`:'all rows'}/><K l="Columns" v={ds.cols.length}/><K l="Missing values" v={mc} s={`${(100*mc/(ds.rows.length*ds.cols.length)).toFixed(1)}% of cells`}/><K l="Numeric columns" v={I.filter(i=>i.num).length} s={`${I.filter(i=>!i.num).length} categorical`}/></div>
{yi?.num&&<div className="grid grid-cols-3 gap-3"><K l={`Avg ${y}`} v={nf(fr.reduce((s,r)=>s+(r[y]||0),0)/(fr.filter(r=>typeof r[y]==='number').length||1))}/><K l={`Min ${y}`} v={nf(Math.min(...fr.map(r=>r[y]).filter(n=>typeof n==='number')))}/><K l={`Max ${y}`} v={nf(Math.max(...fr.map(r=>r[y]).filter(n=>typeof n==='number')))}/></div>}
<div className="rounded-xl border border-line p-4"><div className="mb-3 flex flex-wrap items-center gap-2 text-sm">{['Bar','Line','Area','Scatter','Pie'].map(t=><B key={t} on={type===t} onClick={()=>setType(t)}>{t}</B>)}
<label className="ml-2 flex items-center gap-1 text-neutral-400">X<select className={sel} value={x} onChange={e=>setX(e.target.value)}>{ds.cols.map(c=><option key={c}>{c}</option>)}</select></label>
<label className="flex items-center gap-1 text-neutral-400">Y<select className={sel} value={y} onChange={e=>setY(e.target.value)}>{!I.some(i=>i.num)&&<option value="">(count)</option>}{I.filter(i=>i.num).map(i=><option key={i.c}>{i.c}</option>)}</select></label>
{(!xi?.num||type==='Pie')&&<label className="flex items-center gap-1 text-neutral-400">Value<select className={sel} value={agg} onChange={e=>setAgg(e.target.value)}><option value="sum">sum</option><option value="avg">average</option><option value="count">count</option></select></label>}</div>
{fcols.length>0&&<div className="mb-3 flex flex-wrap gap-2 text-sm text-neutral-400">Filters:{fcols.map(i=><label key={i.c} className="flex items-center gap-1">{i.c}<select className={sel} value={flt[i.c]||'All'} onChange={e=>setFlt(f=>({...f,[i.c]:e.target.value}))}><option>All</option>{opts[i.c].map(v=><option key={v}>{v}</option>)}</select></label>)}</div>}
<div className="h-64">{ch()}</div>{type==='Scatter'&&!(xi?.num&&yi?.num)&&<p className="text-xs text-neutral-500">Scatter needs numeric X and Y columns.</p>}</div>
{hist.length>0&&<div className="rounded-xl border border-line p-4"><p className="mb-1 text-sm text-neutral-400">Distribution of {y} (10 equal-width bins)</p><div className="h-40"><ResponsiveContainer><BarChart data={hist}><XAxis dataKey="k" {...ax}/><YAxis {...ax} width={30}/><Tooltip {...TT}/><Bar dataKey="v" fill={A} name="rows"/></BarChart></ResponsiveContainer></div></div>}
<div className="rounded-xl border border-line p-4"><p className="mb-2 font-bold">Calculated statistics <span className="ml-2 rounded bg-white/10 px-2 py-0.5 text-xs font-normal text-neutral-300">plain maths, no AI</span></p><ul className="list-disc space-y-1 pl-5 text-sm text-neutral-300">{ins.map((t,i)=><li key={i}>{t}</li>)}</ul></div>
<div className="overflow-x-auto rounded-xl border border-line"><table className="w-full text-left text-sm"><thead className="text-xs text-neutral-400"><tr>{['Column','Type','Missing','Unique','Min','Mean','Median','Max'].map(h=><th key={h} className="px-3 py-2 font-medium">{h}</th>)}</tr></thead><tbody>{I.map(i=><tr key={i.c} className="border-t border-line"><td className="px-3 py-1.5">{i.c}</td><td className="px-3 text-acc">{i.num?'numeric':'categorical'}</td><td className="px-3">{i.miss}</td><td className="px-3">{i.uniq}</td>{['min','mean','med','max'].map(k=><td key={k} className="px-3 font-mono">{i.num?nf(i[k]):'–'}</td>)}</tr>)}</tbody></table></div>
<div className="overflow-x-auto rounded-xl border border-line"><p className="px-3 pt-2 text-xs text-neutral-400">Preview (first 8 rows)</p><table className="w-full text-left text-sm"><thead className="text-xs text-neutral-400"><tr>{ds.cols.map(c=><th key={c} className="px-3 py-2 font-medium">{c}</th>)}</tr></thead><tbody>{ds.rows.slice(0,8).map((r,i)=><tr key={i} className="border-t border-line">{ds.cols.map(c=><td key={c} className="whitespace-nowrap px-3 py-1.5">{r[c]===null?<span className="text-neutral-600">∅</span>:String(r[c])}</td>)}</tr>)}</tbody></table></div></div>}
function Dash(){const [reg,setReg]=useState('All'),[cat,setCat]=useState('All'),[per,setPer]=useState(12)
const sh=cat==='All'?1:CAT[cat][0],aov=cat==='All'?68:CAT[cat][1],all=BASE.map((v,i)=>({m:MO[i],rev:Math.round(v*REG[reg]*sh*10)/10,orders:Math.round(v*1000*REG[reg]*sh/aov)})),rev=all.slice(-per)
const tot=rev.reduce((s,r)=>s+r.rev,0),ord=rev.reduce((s,r)=>s+r.orders,0),cd=Object.entries(CAT).map(([k,[p]])=>({k,v:Math.round(rev.reduce((s,r)=>s+r.rev,0)/sh*p)})),gr=(rev[rev.length-1].rev-rev[0].rev)/rev[0].rev*100
const hi=rev.reduce((a,b)=>b.rev>a.rev?b:a),lo=rev.reduce((a,b)=>b.rev<a.rev?b:a),top=cd.reduce((a,b)=>b.v>a.v?b:a)
const ins=[`Peak month: ${hi.m} ($${hi.rev}k). Lowest: ${lo.m} ($${lo.rev}k).`,rev.length>1?`Revenue ${gr>=0?'rose':'fell'} ${Math.abs(gr).toFixed(0)}% from ${rev[0].m} to ${rev[rev.length-1].m} in this view.`:'',cat==='All'?`${top.k} is the largest category, ${Math.round(CAT[top.k][0]*100)}% of sample revenue.`:`Showing ${cat} only, ${Math.round(sh*100)}% of sample revenue.`,`${reg==='All'?'All regions':reg+' region'} average order value: $${aov}.`].filter(Boolean)
const ar=<><CartesianGrid stroke="#2a2e33"/><XAxis dataKey="m" stroke="#6b7078" fontSize={11}/></>
return<div><p className="mb-4 rounded-lg bg-white/[.04] px-3 py-2 text-sm text-neutral-300">Sample data for demonstration only. These are invented numbers, not real sales.</p>
<div className="mb-4 flex flex-wrap gap-2">{[3,6,12].map(p=><B key={p} on={per===p} onClick={()=>setPer(p)}>Last {p} mo</B>)}<span className="mx-1 hidden w-px bg-line sm:block"/>{Object.keys(REG).map(r=><B key={r} on={reg===r} onClick={()=>setReg(r)}>{r}</B>)}<span className="mx-1 hidden w-px bg-line sm:block"/>{['All',...Object.keys(CAT)].map(c=><B key={c} on={cat===c} onClick={()=>setCat(c)}>{c}</B>)}</div>
<div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4"><K l="Revenue" v={'$'+tot.toFixed(0)+'k'}/><K l="Orders" v={ord.toLocaleString()}/><K l="Avg order" v={'$'+aov}/><K l="Trend" v={rev.length>1?(gr>=0?'+':'')+gr.toFixed(0)+'%':'–'} s={`${rev[0].m} → ${rev[rev.length-1].m}`}/></div>
<div className="grid gap-5 md:grid-cols-2"><div><p className="mb-1 text-sm text-neutral-400">Revenue trend ($k)</p><div className="h-48"><ResponsiveContainer><AreaChart data={rev}><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={A} stopOpacity={.5}/><stop offset="100%" stopColor={A} stopOpacity={0}/></linearGradient></defs>{ar}<YAxis stroke="#6b7078" fontSize={11} width={32}/><Tooltip {...TT}/><Area dataKey="rev" stroke={A} fill="url(#g)" name="Revenue $k"/></AreaChart></ResponsiveContainer></div></div>
<div><p className="mb-1 text-sm text-neutral-400">Monthly orders</p><div className="h-48"><ResponsiveContainer><BarChart data={rev}>{ar}<YAxis stroke="#6b7078" fontSize={11} width={36}/><Tooltip {...TT}/><Bar dataKey="orders" fill={A} radius={[3,3,0,0]}/></BarChart></ResponsiveContainer></div></div>
<div><p className="mb-1 text-sm text-neutral-400">Category revenue ($k, click a bar to filter)</p><div className="h-48"><ResponsiveContainer><BarChart data={cd} layout="vertical"><XAxis type="number" stroke="#6b7078" fontSize={11}/><YAxis type="category" dataKey="k" stroke="#6b7078" fontSize={11} width={74}/><Tooltip {...TT}/><Bar dataKey="v" radius={[0,3,3,0]} onClick={d=>setCat(d.k)}>{cd.map(d=><Cell key={d.k} fill={cat==='All'||cat===d.k?A:'#3a3f46'}/>)}</Bar></BarChart></ResponsiveContainer></div></div>
<div><p className="mb-1 text-sm text-neutral-400">Customer segments (% of customers, sample)</p><div className="h-48"><ResponsiveContainer><PieChart><Pie data={SEG.map(([n,v])=>({n,v}))} dataKey="v" nameKey="n" innerRadius={40} outerRadius={70} stroke="#16181b" label={({n,v})=>n+' '+v+'%'} labelLine={false} fontSize={11}>{SEG.map((_,i)=><Cell key={i} fill={PC[i]}/>)}</Pie><Tooltip {...TT}/></PieChart></ResponsiveContainer></div></div></div>
<div className="mt-4 rounded-xl border border-line p-4"><p className="mb-2 font-bold">Automated insights <span className="ml-2 rounded bg-white/10 px-2 py-0.5 text-xs font-normal text-neutral-300">formula-based</span></p><ul className="list-disc space-y-1 pl-5 text-sm text-neutral-300">{ins.map((t,i)=><li key={i}>{t}</li>)}</ul></div></div>}
function Lab(){const [tab,setTab]=useState('csv');return <div className={card}><Sub t="Interactive analytics lab" s="Explore your own CSV or a sample retail dashboard. Everything runs in your browser."/>
<div className="mb-5 flex gap-2" role="tablist">{[['csv','Upload your data'],['demo','Retail demo (sample data)']].map(([k,l])=><B key={k} on={tab===k} role="tab" aria-selected={tab===k} onClick={()=>setTab(k)}>{l}</B>)}</div>{tab==='csv'?<CSVLab/>:<Dash/>}</div>}

function Reg(){const gen=()=>Array.from({length:24},(_,i)=>{const x=+(1+i*.4+Math.random()*.2).toFixed(2);return{x,y:+(2.2*x+4+(Math.random()-.5)*8).toFixed(2)}})
const [d,setD]=useState(gen),[m,setM]=useState(1),[b,setB]=useState(0),[px,setPx]=useState(5),n=d.length,mx=d.reduce((s,p)=>s+p.x,0)/n,my=d.reduce((s,p)=>s+p.y,0)/n
const om=d.reduce((s,p)=>s+(p.x-mx)*(p.y-my),0)/d.reduce((s,p)=>s+(p.x-mx)**2,0),ob=my-om*mx
const res=d.map(p=>p.y-(m*p.x+b)),mae=res.reduce((s,r)=>s+Math.abs(r),0)/n,r2=1-res.reduce((s,r)=>s+r*r,0)/d.reduce((s,p)=>s+(p.y-my)**2,0),xm=Math.ceil(d[n-1].x)+1
return <div className={card}><Sub t="Linear regression lab" s="Synthetic data. Tune the slope and intercept, or let least squares find the best line."/>
<div className="grid gap-5 md:grid-cols-[2fr_1fr]"><div className="h-64"><ResponsiveContainer><ScatterChart><CartesianGrid stroke="#2a2e33"/><XAxis type="number" dataKey="x" domain={[0,xm]} stroke="#6b7078" fontSize={11}/><YAxis type="number" dataKey="y" domain={[0,'auto']} stroke="#6b7078" fontSize={11} width={32}/><Tooltip {...TT}/><Scatter data={d} fill="#ecece6"/><Scatter data={[{x:0,y:b},{x:xm,y:m*xm+b}]} line={{stroke:A,strokeWidth:2}} shape={()=>null} legendType="none" isAnimationActive={false}/></ScatterChart></ResponsiveContainer></div>
<div className="space-y-3 text-sm">{[['Slope m',m,setM,-1,5,.05],['Intercept b',b,setB,-10,15,.1]].map(([l,v,f,lo,hi,st])=><label key={l} className="block">{l}: <b className="font-mono text-acc">{v.toFixed(2)}</b><input type="range" min={lo} max={hi} step={st} value={v} onChange={e=>f(+e.target.value)} className="w-full accent-[#c6f432]"/></label>)}
<div className="flex gap-2"><B on onClick={()=>{setM(om);setB(ob)}}>Fit best line</B><B onClick={()=>setD(gen())}>New data</B></div>
<p className="font-mono">MAE <b className="text-acc">{mae.toFixed(2)}</b> · R² <b className="text-acc">{r2.toFixed(3)}</b></p>
<label className="block">Predict at x = <b className="font-mono">{px}</b><input type="range" min="1" max={xm} step=".1" value={px} onChange={e=>setPx(+e.target.value)} className="w-full accent-[#c6f432]"/></label></div></div>
<p className="mt-4 text-sm text-neutral-300">At x = {px}, the line predicts <b className="text-acc">{(m*px+b).toFixed(2)}</b>. On average it misses the real points by {mae.toFixed(2)} units (MAE). R² compares your line to simply predicting the average y: {r2<0?'a negative value means your line does worse than that baseline.':`${(r2*100).toFixed(1)}% of the variation in y is explained.`} Least squares gives slope {om.toFixed(2)} and intercept {ob.toFixed(2)} for this dataset.</p></div>}
function Playground(){return <section id="playground" className="mx-auto max-w-5xl px-5 pt-24"><motion.div initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><p className="font-mono text-sm text-acc">Chapter 04b</p><h2 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">Data playground</h2><p className="mt-3 max-w-xl text-neutral-400">Four interactive demos: algorithms, search, analytics and machine learning. All data here is sample or synthetic.</p></motion.div>
<div className="mt-8 space-y-6"><Sort/><Bin/><Lab/><Reg/></div></section>}

// ---------- HERO VISUAL ----------
const CODE=['import pandas as pd','df = pd.read_csv("data.csv")','df = df.dropna()','trend = df.groupby("year").sum()','trend.plot(kind="bar")']
const FULL=CODE.join('\n'),BARS=[30,46,38,62,78,70,92]
const Glass=({className,delay=0,children})=><motion.div animate={{y:[0,-8,0]}} transition={{duration:5,repeat:Infinity,ease:'easeInOut',delay}} className={`absolute ${className}`}><div style={{transform:'translateZ(60px)'}} className="rounded-xl border border-white/10 bg-white/[.06] px-4 py-3 text-sm shadow-xl backdrop-blur-md">{children}</div></motion.div>
function HeroVisual(){const [n,setN]=useState(0),ref=useRef()
useEffect(()=>{const t=setInterval(()=>setN(v=>v>=FULL.length?v:v+1),38);return()=>clearInterval(t)},[])
const mx=useMotionValue(0),my=useMotionValue(0),ry=useSpring(useTransform(mx,[-.5,.5],[-10,10]),{stiffness:120,damping:18}),rx=useSpring(useTransform(my,[-.5,.5],[8,-8]),{stiffness:120,damping:18})
const mv=e=>{const r=ref.current.getBoundingClientRect();mx.set((e.clientX-r.left)/r.width-.5);my.set((e.clientY-r.top)/r.height-.5)}
const lines=FULL.slice(0,n).split('\n')
return <div ref={ref} onPointerMove={mv} onPointerLeave={()=>{mx.set(0);my.set(0)}} className="relative mx-auto h-[420px] w-full max-w-md lg:h-[470px] lg:max-w-none" style={{perspective:1000}} aria-hidden>
<div className="absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-acc/25 blur-3xl"/>
<motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.5,duration:.8}} className="h-full w-full" style={{rotateX:rx,rotateY:ry,transformStyle:'preserve-3d'}}>
<div className="absolute left-0 right-4 top-2 rounded-2xl border border-line bg-[#0e1012]/90 shadow-2xl backdrop-blur" style={{transform:'translateZ(10px)'}}>
<div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5"><i className="h-2.5 w-2.5 rounded-full bg-red-400/70"/><i className="h-2.5 w-2.5 rounded-full bg-yellow-300/70"/><i className="h-2.5 w-2.5 rounded-full bg-acc/80"/><span className="ml-2 font-mono text-xs text-neutral-500">analysis.py</span></div>
<pre className="min-h-[7.5rem] whitespace-pre-wrap px-4 py-3 font-mono text-[13px] leading-6 text-neutral-300">{lines.map((l,i)=><div key={i}><span className="mr-3 text-neutral-600">{i+1}</span>{l}{i===lines.length-1&&<span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-acc align-middle"/>}</div>)}</pre>
<div className="border-t border-line px-4 pb-3 pt-4"><div className="flex h-24 items-end gap-2">{BARS.map((h,i)=><motion.div key={i} initial={{height:0}} animate={{height:h+'%'}} transition={{delay:1.4+i*.1,duration:.7,ease:'easeOut'}} className="flex-1 rounded-t bg-acc/80"/>)}</div><p className="mt-2 font-mono text-[10px] text-neutral-600">illustrative chart</p></div></div>
<Glass className="-bottom-2 left-0 sm:left-2" delay={0}><div className="font-mono text-[11px] text-acc">ROLE</div>Aspiring Data Analyst</Glass>
<Glass className="right-0 top-[44%]" delay={1.2}><div className="font-mono text-[11px] text-acc">EDUCATION</div>B.Tech, AI Engineering · 2026</Glass>
<Glass className="-bottom-6 right-4 sm:right-10" delay={2.2}><span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-acc"/>Open to opportunities</Glass>
</motion.div></div>}

// ---------- PAGE ----------
const EXTRA_CSS=`body::before{content:'';position:fixed;inset:0;z-index:-10;pointer-events:none;background-image:radial-gradient(rgba(236,236,230,.11) 1px,transparent 1px);background-size:28px 28px;-webkit-mask-image:radial-gradient(ellipse at 50% 25%,#000 25%,transparent 78%);mask-image:radial-gradient(ellipse at 50% 25%,#000 25%,transparent 78%)}`
const ICON={chart:BarChart3,bot:Bot,shield:ShieldCheck,pill:Pill,face:ScanFace,cam:Camera}
const NAV=[['story','Story'],['skills','Skills'],['github','GitHub'],['projects','Projects'],['playground','Playground'],['ask','Ask AI'],['beyond','Beyond'],['connect','Connect']]
const Btn=({p,...x})=><a {...x} className={`inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 font-medium transition hover:-translate-y-0.5 ${p?'bg-acc text-bg border-acc':'border-line hover:border-acc'}`}/>
function Sec({id,ch,title,sub,children}){return <section id={id} className="mx-auto max-w-5xl px-5 pt-24">
<motion.div initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-80px'}}>
<p className="font-mono text-sm text-acc">Chapter {ch}</p><h2 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>{sub&&<p className="mt-3 max-w-xl text-neutral-400">{sub}</p>}</motion.div>{children}</section>}
function Count({to}){const r=useRef(),v=useInView(r,{once:true}),[n,s]=useState(0);useEffect(()=>{if(v)animate(0,to,{duration:1.2,onUpdate:x=>s(Math.round(x))})},[v,to]);return <span ref={r}>{n}</span>}
const total=Object.values(SKILLS).flat().length
function Hero(){const words=['DATA ANALYST','PYTHON','SQL','MACHINE LEARNING','DATA VISUALIZATION','PROBLEM SOLVER']
return <header className="relative mx-auto max-w-6xl px-5 pt-16"><div className="grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr]"><div>
<motion.p initial={{opacity:0}} animate={{opacity:1}} className="font-mono text-sm text-neutral-400"><span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-acc"/>Open to opportunities · Maharashtra, India</motion.p>
<h1 className="mt-4 text-[clamp(3.5rem,11vw,8.5rem)] font-bold leading-[.88] tracking-tighter">
{['Ashray','Moon'].map((w,i)=><span key={w} className="block overflow-hidden"><motion.span className="block" initial={{y:'110%'}} animate={{y:0}} transition={{duration:.8,delay:.1+i*.12,ease:[.2,.7,.2,1]}}>{w}</motion.span></span>)}</h1>
<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.6}}>
<p className="mt-6 text-2xl">Aspiring Data Analyst | Python, SQL &amp; Data Visualization,Machine Learning Enthusiast</p>
<p className="mt-2 text-neutral-400">I transform raw data into meaningful insights through data cleaning,
    exploratory analysis, visualization and analytical problem-solving.</p>
<div className="my-7 flex flex-wrap gap-3"><Btn p href={ME.resume} download><Download size={18}/>Download resume</Btn><Btn href="#projects">Explore projects</Btn>
<Btn href={ME.github} target="_blank" rel="noopener"><Github size={18}/>GitHub</Btn><Btn href={ME.linkedin} target="_blank" rel="noopener"><Linkedin size={18}/>LinkedIn</Btn></div></motion.div>
</div><HeroVisual/></div><div className="my-12 overflow-hidden border-y border-line py-3 text-sm" aria-hidden><div className="mq flex w-max gap-8 whitespace-nowrap">{[...words,...words,...words,...words].map((w,i)=><span key={i}>{w} <b className="ml-8 text-acc">★</b></span>)}</div></div>
<div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
{[[<Count to={PROJECTS.length}/>,'Projects in this portfolio'],[<Count to={total}/>,'Technologies listed'],['2026','B.Tech graduation'],['Data analytics','Current career focus']].map(([a,b],i)=><div key={i} className="bg-bg p-5"><div className="text-3xl font-bold">{a}</div><div className="text-sm text-neutral-400">{b}</div></div>)}</div></header>}
function Story(){return <Sec id="story" ch="01" title="My story" sub="From AI engineering to explaining data, one real project at a time.">
<ol className="mt-8 border-l-2 border-line">{TIMELINE.map(([y,t],i)=><motion.li key={i} initial={{opacity:0,x:-16}} whileInView={{opacity:1,x:0}} viewport={{once:true}} className="relative pb-7 pl-6"><span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-acc"/><b className="font-mono text-acc">{y}</b><p className="max-w-2xl text-neutral-300">{t}</p></motion.li>)}</ol></Sec>}
function Skills(){return <Sec id="skills" ch="02" title="Technical arsenal" sub="Grouped by what I use them for. No percentages; the projects show the depth.">
<Constellation/><div className="mt-6 grid gap-4 md:grid-cols-2">{Object.entries(SKILLS).map(([k,v])=><div key={k} className="rounded-2xl border border-line bg-panel/80 p-5 backdrop-blur"><h3 className="mb-3 font-bold">{k}</h3><div className="flex flex-wrap gap-2">{v.map(s=><motion.span whileHover={{y:-3,borderColor:'#c6f432'}} key={s} className="cursor-default rounded-md border border-line px-2.5 py-1 text-sm text-neutral-300">{s}</motion.span>)}</div></div>)}</div></Sec>}
function Repos(){const [st,setSt]=useState({s:'load',d:[]});useEffect(()=>{const c=new AbortController();fetch(`https://api.github.com/users/${ME.user}/repos?per_page=100&sort=pushed`,{signal:c.signal}).then(r=>{if(!r.ok)throw new Error(r.status===403?'GitHub rate limit reached. Try again later.':'GitHub returned '+r.status);return r.json()}).then(d=>setSt({s:'ok',d:d.filter(x=>!x.fork).slice(0,9)})).catch(e=>e.name!=='AbortError'&&setSt({s:'err',m:e.message}));return()=>c.abort()},[])
return <Sec id="github" ch="03" title="GitHub activity" sub={`Live from github.com/${ME.user} (public repositories).`}>
<div className="mt-8">{st.s==='load'&&<div className="grid gap-4 md:grid-cols-3">{[1,2,3].map(i=><div key={i} className="h-32 animate-pulse rounded-2xl bg-panel"/>)}</div>}
{st.s==='err'&&<p className="rounded-xl border border-line p-5 text-neutral-300">Couldn’t load repositories. {st.m} <a className="text-acc underline" href={ME.github}>Open GitHub directly</a>.</p>}
{st.s==='ok'&&(st.d.length?<div className="grid gap-4 md:grid-cols-3">{st.d.map(r=><a key={r.id} href={r.html_url} target="_blank" rel="noopener" className="rounded-2xl border border-line bg-panel p-5 transition hover:border-acc"><h3 className="flex justify-between font-bold">{r.name}<ExternalLink size={16}/></h3><p className="mt-2 min-h-[3rem] text-sm text-neutral-400">{r.description||'No description.'}</p><p className="mt-3 font-mono text-xs text-acc">{r.language||'—'}</p></a>)}</div>:<p className="text-neutral-400">No public repositories yet.</p>)}</div>
<p className="mt-4 text-sm text-neutral-500">Contribution graphs aren’t available from the GitHub API, so see the <a className="text-acc underline" href={ME.github} target="_blank" rel="noopener">profile</a> for that.</p></Sec>}

function ProjectCard({p,feat,onOpen}){
const Icon=ICON[p.i]
const mv=e=>{const b=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--sx',e.clientX-b.left+'px');e.currentTarget.style.setProperty('--sy',e.clientY-b.top+'px')}
return <motion.article layout initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} exit={{opacity:0,scale:.96}} whileHover={{y:-6}} transition={{duration:.3}} onPointerMove={mv} onClick={()=>onOpen(p.n)}
className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-line bg-panel transition-colors hover:border-acc ${feat?'md:col-span-2':''}`}>
<div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{background:'radial-gradient(280px circle at var(--sx,50%) var(--sy,50%),rgba(198,244,50,.12),transparent 70%)'}}/>
<div className="relative bg-gradient-to-br from-acc/15 via-panel to-panel p-6">
<div className="flex items-center justify-between gap-3">
<span className="rounded-full border border-acc/30 bg-acc/10 px-3 py-1 font-mono text-xs text-acc">{p.c}</span>
<span className="font-mono text-xs text-neutral-500">{p.status}{p.year&&` · ${p.year}`}</span></div>
<div className="mt-8 flex items-end justify-between gap-4"><div>
{feat&&<p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-acc">Featured project</p>}
<h3 className={`font-bold leading-tight ${feat?'text-2xl md:text-3xl':'text-xl'}`}>{p.t}</h3></div>
<Icon size={feat?64:48} strokeWidth={1} className="shrink-0 text-acc/70 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"/></div></div>
<div className="relative p-6 pt-4">
<p className="leading-relaxed text-neutral-400">{p.s}</p>
<div className="mt-5 grid grid-cols-3 gap-2">{p.stats.map(([a,b])=><div key={b} className="rounded-xl border border-line bg-bg/50 p-3"><div className="truncate font-bold text-acc">{a}</div><div className="truncate text-xs text-neutral-500">{b}</div></div>)}</div>
<div className="mt-5 flex flex-wrap gap-2">{p.k.slice(0,4).map(s=><span key={s} className="rounded-lg border border-line bg-bg/60 px-2.5 py-1 font-mono text-xs text-neutral-300">{s}</span>)}{p.k.length>4&&<span className="px-1 py-1 font-mono text-xs text-neutral-500">+{p.k.length-4}</span>}</div>
<button type="button" onClick={e=>{e.stopPropagation();onOpen(p.n)}} className="mt-6 rounded-lg bg-acc px-4 py-2.5 text-sm font-semibold text-bg transition hover:brightness-110">Explore case study ↗</button>
</div></motion.article>}

function ProjectModal({p,onClose,onNav}){
const [tab,setTab]=useState(0),close=useRef(),Icon=ICON[p.i]
useEffect(()=>{setTab(0)},[p.n])
useEffect(()=>{close.current?.focus()},[])
useEffect(()=>{const k=e=>{if(e.key==='Escape')onClose();if(e.key==='ArrowRight')onNav(1);if(e.key==='ArrowLeft')onNav(-1)}
addEventListener('keydown',k);const o=document.body.style.overflow;document.body.style.overflow='hidden'
return()=>{removeEventListener('keydown',k);document.body.style.overflow=o}})
const TABS=[['Problem',p.p],['Approach',p.m],['Outcome',p.f||NOTE]]
const links=[p.link&&[p.ll||'Read the paper',p.link],p.repo&&['View code',p.repo],p.live&&['Live demo',p.live]].filter(Boolean)
if(!links.length)links.push(['Browse GitHub',`${ME.github}?tab=repositories`])
return <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose} className="fixed inset-0 z-[60] grid place-items-center bg-black/75 p-4 backdrop-blur-sm">
<motion.div role="dialog" aria-modal="true" aria-label={p.t} onClick={e=>e.stopPropagation()} initial={{opacity:0,y:30,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:20,scale:.97}} transition={{duration:.25}} className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl border border-line bg-panel shadow-2xl">
<div className="relative bg-gradient-to-br from-acc/20 via-panel to-panel p-6 md:p-8">
<button ref={close} type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 rounded-full border border-line px-3 py-1 text-sm hover:border-acc">✕</button>
<span className="rounded-full border border-acc/30 bg-acc/10 px-3 py-1 font-mono text-xs text-acc">{p.c}</span>
<div className="mt-5 flex items-start gap-4"><Icon size={44} strokeWidth={1} className="mt-1 shrink-0 text-acc/80"/><div><h3 className="text-2xl font-bold leading-tight md:text-3xl">{p.t}</h3>
<p className="mt-2 font-mono text-xs text-neutral-400">{p.role} · {p.status}{p.year&&` · ${p.year}`}</p></div></div></div>
<div className="space-y-6 p-6 md:p-8">
<div className="grid grid-cols-3 gap-3">{p.stats.map(([a,b])=><div key={b} className="rounded-xl border border-line p-3"><div className="font-bold text-acc">{a}</div><div className="text-xs text-neutral-400">{b}</div></div>)}</div>
<div><div role="tablist" className="flex gap-2">{TABS.map(([l],i)=><button key={l} role="tab" aria-selected={tab===i} onClick={()=>setTab(i)} className={`rounded-full border px-4 py-1.5 text-sm transition ${tab===i?'border-acc bg-acc text-bg':'border-line hover:border-acc'}`}>{l}</button>)}</div>
<AnimatePresence mode="wait"><motion.p key={tab} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.18}} className="mt-4 min-h-[5rem] leading-relaxed text-neutral-300">{TABS[tab][1]}</motion.p></AnimatePresence></div>
<div className="flex flex-wrap gap-2">{p.k.map(s=><span key={s} className="rounded-lg border border-line bg-bg/60 px-3 py-1.5 font-mono text-xs text-neutral-300">{s}</span>)}</div>
<div className="flex flex-wrap gap-3">{links.map(([l,h])=><a key={l} href={h} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-acc px-4 py-2.5 text-sm font-semibold text-bg transition hover:brightness-110">{l} ↗</a>)}</div>
<div className="flex items-center justify-between border-t border-line pt-4 text-sm"><button onClick={()=>onNav(-1)} className="text-neutral-400 hover:text-acc">← Previous</button><span className="font-mono text-xs text-neutral-500">{p.n+1} / {SHOW.length}</span><button onClick={()=>onNav(1)} className="text-neutral-400 hover:text-acc">Next →</button></div>
</div></motion.div></motion.div>}

function Projects(){
const [f,setF]=useState('All'),[open,setOpen]=useState(null)
const cats=['All',...new Set(SHOW.map(p=>p.c))]
const list=f==='All'?SHOW:SHOW.filter(p=>p.c===f)
return <Sec id="projects" ch="04" title="Selected projects" sub="A collection of projects where I turn ideas, data and technical challenges into practical solutions.">
<div className="mt-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">{cats.map(c=><button key={c} type="button" aria-pressed={f===c} onClick={()=>setF(c)} className={`rounded-full border px-4 py-1.5 text-sm transition ${f===c?'border-acc bg-acc text-bg':'border-line hover:border-acc'}`}>{c}</button>)}
<span className="ml-auto font-mono text-xs text-neutral-500">Showing {list.length} of {SHOW.length}</span></div>
<div className="mt-6 grid gap-6 md:grid-cols-2"><AnimatePresence mode="popLayout">{list.map((p,i)=><ProjectCard key={p.t} p={p} feat={f==='All'&&i===0} onOpen={setOpen}/>)}</AnimatePresence></div>
<AnimatePresence>{open!==null&&<ProjectModal key="modal" p={SHOW[open]} onClose={()=>setOpen(null)} onNav={d=>setOpen(o=>(o+d+SHOW.length)%SHOW.length)}/>}</AnimatePresence>
</Sec>}

function Beyond(){const [tab,setTab]=useState('anime'),[sel,setSel]=useState(null),[plat,setPlat]=useState('PC')
return <Sec id="beyond" ch="06" title="Beyond the code" sub="Anime, gaming, new tech and learning. Pick a tab.">
<div className="mt-6 flex gap-2">{[['anime','Anime'],['games','Gaming']].map(([k,l])=><button key={k} onClick={()=>setTab(k)} className={`rounded-full border px-4 py-1.5 text-sm ${tab===k?'border-acc bg-acc text-bg':'border-line'}`}>{l}</button>)}</div>
{tab==='anime'?<div className="mt-6"><p className="mb-2 font-mono text-sm text-acc">Movies — tap a spine</p>
<div className="flex items-end gap-2 overflow-x-auto border-b-8 border-line px-2 pt-6">{MOVIES.map((m,i)=><motion.button key={m} onClick={()=>setSel(m)} whileHover={{y:-14}} animate={{y:sel===m?-14:0}} style={{height:150+(i*37)%50}} className={`shrink-0 rounded-t border px-2.5 py-3 text-xs [writing-mode:vertical-rl] ${sel===m?'border-acc text-white':'border-line text-neutral-400'} bg-panel`}>{m}</motion.button>)}</div>
<p className="mt-3 h-6 text-neutral-300">{sel?`Watched: ${sel}`:'Pick a spine.'}</p>
<p className="mb-2 mt-6 font-mono text-sm text-acc">Series I’ve watched, a selection</p><div className="flex flex-wrap gap-2">{SERIES.map(s=><span key={s} className="rounded-md border border-line px-2.5 py-1 text-sm text-neutral-300">{s}</span>)}</div></div>
:<div className="mt-6"><div className="flex gap-2">{[['PC',Monitor],['Mobile',Smartphone]].map(([k,I])=><button key={k} onClick={()=>setPlat(k)} className={`flex items-center gap-2 rounded-lg border px-4 py-2 ${plat===k?'border-acc':'border-line'}`}><I size={16}/>{k}</button>)}</div>
<AnimatePresence mode="wait"><motion.div key={plat} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-4">{GAMES[plat].map(g=><div key={g} className="rounded-xl border border-line bg-panel p-6 text-xl font-bold">{g}</div>)}</motion.div></AnimatePresence>
<p className="mt-4 text-neutral-400">In 2025 I co-coordinated the BGMI LAN Tournament at G.H. Raisoni College, Nagpur.</p></div>}</Sec>}

function Connect(){const [on,setOn]=useState(false);const rows=[['email',ME.email,'mailto:'+ME.email],['linkedin','linkedin.com/in/ashray-moon-270763264',ME.linkedin],['github','github.com/'+ME.user,ME.github],['resume','Ashray_Moon_Resume.pdf',ME.resume]]
return <Sec id="connect" ch="07" title="Let’s connect"><div className="mt-8 min-h-[18rem] rounded-xl border border-line bg-[#0e1012] p-5 font-mono text-[15px]">
<p><span className="text-acc">ashray@portfolio:~$</span> whoami</p><p className="mb-3 text-neutral-400">Aspiring Data Analyst. Problem Solver. Lifelong Learner.</p>
<p><span className="text-acc">ashray@portfolio:~$</span> connect{!on&&<span className="ml-1 inline-block h-4 w-2 animate-pulse bg-acc align-middle"/>}</p>
<AnimatePresence>{on&&<div className="mt-2">{rows.map(([k,t,h],i)=><motion.p key={k} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:i*.25}}><span className="inline-block w-24 text-neutral-500">{k}</span><a className="text-acc underline" href={h} {...(k==='resume'?{download:true}:k!=='email'?{target:'_blank',rel:'noopener'}:{})}>{t}</a></motion.p>)}</div>}</AnimatePresence></div>
<div className="mt-5 flex gap-3"><button onClick={()=>setOn(true)} className="rounded-lg bg-acc px-5 py-2.5 font-medium text-bg">Run connect</button><Btn href={ME.resume} download><Download size={18}/>Resume</Btn><Btn href={'mailto:'+ME.email}><Mail size={18}/>Email</Btn></div></Sec>}
export default function App(){const {scrollYProgress}=useScroll(),sx=useSpring(scrollYProgress,{stiffness:120,damping:25})
return <><style>{EXTRA_CSS}</style><Bg/><motion.div style={{scaleX:sx}} className="fixed inset-x-0 top-0 z-30 h-0.5 origin-left bg-acc"/>
<nav aria-label="Chapters" className="sticky top-0 z-20 flex items-center gap-1 overflow-x-auto border-b border-line bg-bg/85 px-5 py-3 backdrop-blur"><b className="mr-auto whitespace-nowrap">Ashray Moon</b>{NAV.map(([h,l])=><a key={h} href={'#'+h} className="whitespace-nowrap rounded-full px-3 py-1 text-sm text-neutral-400 hover:bg-acc hover:text-bg">{l}</a>)}</nav>
<main><Hero/><Story/><Skills/><Repos/><Projects/><Playground/><Ask/><Beyond/><Connect/></main>
<footer className="mx-auto mt-20 max-w-5xl border-t border-line px-5 py-8 text-sm text-neutral-500">© 2026 Ashray Moon</footer></>}