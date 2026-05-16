import { useState, useEffect, useRef } from "react";

const WHATSAPP = "+966566782646";
const INSTAGRAM = "https://www.instagram.com/nadiffit/";
const TIKTOK = "https://www.tiktok.com/@nadiffit";
const SNAPCHAT = "https://www.snapchat.com/add/nadiffit";
const EMAIL = "NadifFit@outlook.com";

const T = {
  en: {
    dir:"ltr", lang:"en",
    nav:{ home:"Home", services:"Services", results:"Results", pricing:"Pricing", calc:"Free Calculator", cta:"Book Free Call" },
    hero:{
      badge:"🔥 LIMITED — First Month Completely FREE",
      h1:"Transform Your Body.", h2:"Change Your Life.",
      sub:"Science-backed coaching in Muscle Building, Fat Loss, Therapeutic Nutrition & Hormone Optimization. Certified Coach · Online Worldwide.",
      cta1:"Start My Transformation →", cta2:"See Client Results",
      flags:"Serving clients in",
      stats:[["500+","Clients Transformed"],["8+","Years Experience"],["15+","Certifications"],["3","Languages"]]
    },
    worldwide:{ title:"Worldwide Coaching", sub:"Nadif coaches clients across 4 continents — your language, your timezone, your goals." },
    services:{
      title:"NadifFit Specialties", sub:"Not a generic coach. A complete specialist in every dimension of your transformation.",
      items:[
        {icon:"💪",t:"Muscle Building",d:"Science-based hypertrophy programming tailored to your body type, lifestyle, and schedule."},
        {icon:"🔥",t:"Fat Loss",d:"Sustainable cutting protocols that preserve hard-earned muscle while getting you lean."},
        {icon:"🥗",t:"Therapeutic Nutrition",d:"Medical-grade nutrition plans based on your bloodwork, metabolism and health history."},
        {icon:"⚗️",t:"Hormone Optimization",d:"Expert-led natural and clinical hormone balancing for peak performance and wellbeing."},
        {icon:"🏋️",t:"Personal Training",d:"Fully customised workout programming with real-time form correction and weekly progression."},
        {icon:"🧬",t:"Body Recomposition",d:"Simultaneous fat loss and muscle gain — the hardest goal, done with precision science."},
      ]
    },
    howitworks:{
      title:"How It Works", sub:"From zero to transformation in 3 simple steps.",
      steps:[
        {n:"01",t:"Fill the Form",d:"Complete your intake — height, weight, goals, lifestyle. Takes 2 minutes."},
        {n:"02",t:"Free Strategy Call",d:"Nadif reviews your profile and jumps on a free 20-min WhatsApp call with you."},
        {n:"03",t:"Your Custom Plan",d:"Receive your full personalised workout + nutrition plan within 24 hours."},
      ]
    },
    calc:{
      title:"Free Calorie Calculator", sub:"Get your daily calorie target and macro split — instantly.",
      age:"Age", weight:"Weight (kg)", height:"Height (cm)",
      gender:"Gender", gMale:"Male", gFemale:"Female",
      activity:"Activity Level",
      acts:["Sedentary (desk job, no gym)","Lightly active (1–3 days/week)","Moderately active (3–5 days/week)","Very active (6–7 days/week)","Athlete (2x/day training)"],
      goal:"Your Goal",
      goals:["Lose Fat","Maintain","Build Muscle"],
      btn:"Calculate My Calories →",
      res:{ cal:"Daily Calories", prot:"Protein", carbs:"Carbs", fat:"Fat", note:"These are estimates. Nadif fine-tunes your exact numbers during coaching." }
    },
    form:{
      title:"Build Your Custom Plan", sub:"Fill in your profile — Nadif personally reviews every submission.",
      fields:{ name:"Full Name", email:"Email Address", phone:"WhatsApp Number", age:"Age", gender:"Gender",
        gOpts:["Male","Female"], height:"Height (cm)", weight:"Current Weight (kg)",
        goal:"Primary Goal", gOpts2:["Lose Fat","Build Muscle","Body Recomposition","Improve Strength","Hormone Balance","General Health"],
        occ:"Occupation", oOpts:["Student","Office Worker","Physical Labour","Athlete","Business Owner","Other"],
        level:"Training Experience", lOpts:["Complete Beginner","Some Experience (1–2 yrs)","Intermediate (2–4 yrs)","Advanced (4+ yrs)"],
        time:"Hours/Week Available", tOpts:["2–3 hours","3–5 hours","5–8 hours","8+ hours"],
        submit:"Send My Profile to Nadif →", note:"Private & confidential. Nadif responds within 24 hrs via WhatsApp." }
    },
    testimonials:{
      title:"Real People. Real Results.", sub:"Not stock photos. Not fake reviews. Real clients.",
      items:[
        {name:"Ahmed K.",country:"🇸🇦 Saudi Arabia",result:"-18kg in 4 months",stars:5,text:"Nadif completely changed how I look at food and training. Lost 18kg and built muscle at the same time. I thought that was impossible."},
        {name:"Youssef M.",country:"🇲🇦 Morocco",result:"+12kg muscle in 6 months",stars:5,text:"I tried 3 coaches before Nadif. None of them understood nutrition the way he does. His hormone knowledge is on another level."},
        {name:"Karim L.",country:"🇫🇷 France",result:"Full body recomp",stars:5,text:"Finally a coach who speaks my language — literally in French and Arabic. My body fat went from 24% to 11% in 5 months."},
        {name:"Omar A.",country:"🇦🇪 UAE",result:"-22kg in 5 months",stars:5,text:"The therapeutic nutrition plan was a game changer. Nadif fixed my insulin resistance alongside the fat loss. Incredible knowledge."},
      ]
    },
    certs:{ title:"Certified. Qualified. Trusted.", sub:"9 verified certifications from NASM, ACE, SASS, CHAF & ASTI — internationally recognised.", note:"Full certificate portfolio available on request." },
    pricing:{
      title:"Choose Your Path", sub:"Every plan includes a FREE first month. No credit card. No commitment.",
      plans:[
        {name:"Starter",price:"FREE",period:"First Month",badge:"",color:"green",
          features:["Custom workout plan","Basic nutrition guide","Weekly WhatsApp check-in","Progress photo tracking","Video exercise library"],cta:"Claim Free Month →"},
        {name:"Elite",price:"$199",period:"/month",badge:"Most Popular",color:"orange",
          features:["Everything in Starter","Full personalised meal plan","Daily WhatsApp support","Bi-weekly video calls","Hormone & lab review","Supplement guidance","Priority 2-hr response"],cta:"Start Free Month →"},
        {name:"VIP",price:"$399",period:"/month",badge:"Best Results",color:"purple",
          features:["Everything in Elite","Unlimited 1:1 calls","Full bloodwork analysis","Therapeutic nutrition protocol","24/7 direct access to Nadif","Exclusive community access","Lifetime alumni network"],cta:"Apply for VIP →"},
      ]
    },
    faq:{
      title:"Questions? Answered.", sub:"Everything you need to know before starting.",
      items:[
        {q:"Do I need gym access?",a:"No. Nadif designs programs for gym, home, or hybrid training depending on your situation and equipment."},
        {q:"How does online coaching work?",a:"Everything is done via WhatsApp, video calls, and a private app. You get your plan, check in weekly, and Nadif adjusts based on your progress."},
        {q:"Is the first month really free?",a:"Yes. 100% free. No credit card required. Nadif offers this to prove results before you pay a single dirham."},
        {q:"Do you coach women too?",a:"Absolutely. Nadif coaches both men and women, with specialised protocols for female hormonal cycles and body composition goals."},
        {q:"What languages does Nadif coach in?",a:"Arabic (Gulf & Maghreb dialects), French, and English. You choose your preferred language — no barrier."},
        {q:"How quickly will I see results?",a:"Most clients notice measurable changes within the first 3–4 weeks. Significant transformations happen in 3–6 months with consistency."},
      ]
    },
    footer:{ tagline:"Transforming bodies. Changing lives.", rights:"© 2025 NadifFit. All rights reserved.", follow:"Follow NadifFit" }
  },
  ar: {
    dir:"rtl", lang:"ar",
    nav:{ home:"الرئيسية", services:"الخدمات", results:"النتائج", pricing:"الأسعار", calc:"حاسبة مجانية", cta:"احجز مكالمة مجانية" },
    hero:{
      badge:"🔥 أماكن محدودة — الشهر الأول مجاني بالكامل",
      h1:"حوّل جسمك.", h2:"غيّر حياتك.",
      sub:"تدريب مبني على العلم في بناء العضلات، حرق الدهون، التغذية العلاجية وتوازن الهرمونات. كوتش معتمد · تدريب أونلاين عالمي.",
      cta1:"ابدأ تحولك الآن ←", cta2:"شاهد نتائج العملاء",
      flags:"نخدم عملاء في",
      stats:[["500+","عميل تحوّل"],["8+","سنوات خبرة"],["15+","شهادة معتمدة"],["3","لغات"]]
    },
    worldwide:{ title:"كوتشينج عالمي", sub:"نادف فيت يدرّب عملاء من ٤ قارات — بلغتك، بتوقيتك، وحسب هدفك." },
    services:{
      title:"تخصصات NadifFit", sub:"ليس كوتشاً عاماً — متخصص متكامل في كل جانب من جوانب تحولك.",
      items:[
        {icon:"💪",t:"بناء العضلات",d:"برامج ضخامة عضلية مبنية على العلم، مصممة لجسمك وأسلوب حياتك وجدولك الزمني."},
        {icon:"🔥",t:"حرق الدهون",d:"بروتوكولات تقطيع مستدامة تحافظ على عضلاتك المكتسبة وتجعلك نحيلاً."},
        {icon:"🥗",t:"التغذية العلاجية",d:"خطط تغذية طبية مبنية على تحاليلك وتاريخك الصحي وأهدافك."},
        {icon:"⚗️",t:"تحسين الهرمونات",d:"توجيه متخصص لتوازن الهرمونات طبيعياً وسريرياً لأفضل أداء وصحة."},
        {icon:"🏋️",t:"التدريب الشخصي",d:"برامج تمرين مخصصة بالكامل مع تصحيح الأداء ومتابعة التقدم الأسبوعي."},
        {icon:"🧬",t:"إعادة تكوين الجسم",d:"حرق الدهون وبناء العضلات في وقت واحد — الهدف الأصعب، بدقة علمية."},
      ]
    },
    howitworks:{
      title:"كيف يعمل البرنامج", sub:"من الصفر إلى التحول في ٣ خطوات بسيطة.",
      steps:[
        {n:"٠١",t:"أكمل الاستمارة",d:"أدخل طولك، وزنك، أهدافك، وأسلوب حياتك. يستغرق دقيقتين فقط."},
        {n:"٠٢",t:"مكالمة استراتيجية مجانية",d:"يراجع نادف ملفك ويجري معك مكالمة واتساب مجانية مدتها ٢٠ دقيقة."},
        {n:"٠٣",t:"خطتك المخصصة",d:"تستلم برنامج تمرين وتغذية كامل ومخصص لك خلال ٢٤ ساعة."},
      ]
    },
    calc:{
      title:"حاسبة السعرات المجانية", sub:"احصل على هدفك اليومي من السعرات والماكروز — فوراً.",
      age:"العمر", weight:"الوزن (كجم)", height:"الطول (سم)",
      gender:"الجنس", gMale:"ذكر", gFemale:"أنثى",
      activity:"مستوى النشاط",
      acts:["مستقر (مكتب، بدون رياضة)","نشاط خفيف (١–٣ أيام/أسبوع)","نشاط متوسط (٣–٥ أيام/أسبوع)","نشاط عالي (٦–٧ أيام/أسبوع)","رياضي محترف (تدريب مرتين/يوم)"],
      goal:"هدفك",
      goals:["حرق الدهون","الحفاظ على الوزن","بناء العضلات"],
      btn:"احسب سعراتي ←",
      res:{ cal:"السعرات اليومية", prot:"البروتين", carbs:"الكربوهيدرات", fat:"الدهون", note:"هذه تقديرات. نادف يضبط أرقامك الدقيقة خلال التدريب." }
    },
    form:{
      title:"ابنِ خطتك المخصصة", sub:"أكمل ملفك — نادف يراجع كل طلب شخصياً.",
      fields:{ name:"الاسم الكامل", email:"البريد الإلكتروني", phone:"رقم واتساب", age:"العمر", gender:"الجنس",
        gOpts:["ذكر","أنثى"], height:"الطول (سم)", weight:"الوزن الحالي (كجم)",
        goal:"الهدف الأساسي", gOpts2:["حرق الدهون","بناء العضلات","إعادة تكوين الجسم","زيادة القوة","توازن الهرمونات","الصحة العامة"],
        occ:"المهنة", oOpts:["طالب","موظف مكتبي","عمل جسدي","رياضي","صاحب عمل","أخرى"],
        level:"مستوى التدريب", lOpts:["مبتدئ تماماً","بعض الخبرة (١–٢ سنة)","متوسط (٢–٤ سنوات)","متقدم (٤+ سنوات)"],
        time:"ساعات متاحة أسبوعياً", tOpts:["٢–٣ ساعات","٣–٥ ساعات","٥–٨ ساعات","٨+ ساعات"],
        submit:"أرسل ملفي إلى نادف ←", note:"خاص وسري. نادف يرد خلال ٢٤ ساعة عبر واتساب." }
    },
    testimonials:{
      title:"أشخاص حقيقيون. نتائج حقيقية.", sub:"لا صور مزيفة. لا مراجعات اصطناعية. عملاء حقيقيون.",
      items:[
        {name:"أحمد ك.",country:"🇸🇦 السعودية",result:"١٨- كجم في ٤ أشهر",stars:5,text:"نادف غيّر طريقة نظرتي للطعام والتدريب بالكامل. خسرت ١٨ كجم وبنيت عضلات في نفس الوقت. كنت أظن هذا مستحيلاً."},
        {name:"يوسف م.",country:"🇲🇦 المغرب",result:"+١٢ كجم عضلات في ٦ أشهر",stars:5,text:"جربت ٣ كوتشات قبل نادف. لا أحد فهم التغذية مثله. معرفته بالهرمونات على مستوى آخر تماماً."},
        {name:"كريم ل.",country:"🇫🇷 فرنسا",result:"إعادة تكوين جسم كاملة",stars:5,text:"أخيراً كوتش يتكلم لغتي — حرفياً بالفرنسية والعربية. نسبة دهوني انخفضت من ٢٤٪ إلى ١١٪ في ٥ أشهر."},
        {name:"عمر أ.",country:"🇦🇪 الإمارات",result:"٢٢- كجم في ٥ أشهر",stars:5,text:"خطة التغذية العلاجية كانت نقطة التحول. نادف عالج مقاومة الأنسولين لدي مع حرق الدهون. معرفة لا تصدق."},
      ]
    },
    certs:{ title:"معتمد. مؤهل. موثوق.", sub:"٩ شهادات موثقة من NASM وACE وSASS وCHAF وASTI — معتمدة دولياً.", note:"معرض الشهادات الكامل متاح عند الطلب." },
    pricing:{
      title:"اختر مسارك", sub:"كل خطة تشمل شهراً أول مجاناً. بدون بطاقة بنكية. بدون التزام.",
      plans:[
        {name:"المبتدئ",price:"مجاني",period:"First Month",badge:"",color:"green",
          features:["برنامج تمرين مخصص","دليل تغذية أساسي","متابعة واتساب أسبوعية","تتبع صور التقدم","مكتبة فيديوهات تمارين"],cta:"احجز شهرك المجاني ←"},
        {name:"النخبة",price:"$199",period:"/month",badge:"الأكثر طلباً",color:"orange",
          features:["كل مميزات المبتدئ","خطة غذائية كاملة مخصصة","دعم واتساب يومي","مكالمات فيديو كل أسبوعين","مراجعة الهرمونات والتحاليل","إرشاد المكملات الغذائية","رد خلال ساعتين"],cta:"ابدأ شهرك المجاني ←"},
        {name:"VIP",price:"$399",period:"/month",badge:"أفضل نتائج",color:"purple",
          features:["كل مميزات النخبة","مكالمات فردية غير محدودة","تحليل كامل للتحاليل الطبية","بروتوكول تغذية علاجية","وصول مباشر لنادف ٢٤/٧","مجتمع حصري","شبكة خريجين مدى الحياة"],cta:"تقدم الآن ←"},
      ]
    },
    faq:{
      title:"أسئلة؟ إجابات.", sub:"كل ما تحتاج معرفته قبل البدء.",
      items:[
        {q:"هل أحتاج إلى صالة رياضية؟",a:"لا. نادف يصمم برامج للجيم، المنزل، أو كليهما حسب وضعك ومعداتك المتاحة."},
        {q:"كيف يعمل التدريب الأونلاين؟",a:"كل شيء عبر واتساب، مكالمات الفيديو، وتطبيق خاص. تستلم خطتك، تتابع أسبوعياً، ونادف يعدّل حسب تقدمك."},
        {q:"هل الشهر الأول مجاني فعلاً؟",a:"نعم. مجاني ١٠٠٪. بدون بطاقة بنكية. نادف يقدم هذا ليثبت النتائج قبل أن تدفع أي ريال."},
        {q:"هل تدرّب النساء أيضاً؟",a:"بالتأكيد. نادف يدرّب الرجال والنساء، مع بروتوكولات متخصصة للدورة الهرمونية الأنثوية وأهداف تكوين الجسم."},
        {q:"ما اللغات التي يدرّب بها نادف؟",a:"العربية (لهجة خليجية ومغاربية)، الفرنسية، والإنجليزية. تختار لغتك المفضلة — لا حواجز."},
        {q:"متى سأرى النتائج؟",a:"معظم العملاء يلاحظون تغييرات قابلة للقياس خلال ٣–٤ أسابيع. التحولات الكبيرة تحدث في ٣–٦ أشهر مع الالتزام."},
      ]
    },
    footer:{ tagline:"نحوّل الأجساد. نغيّر الحياة.", rights:"© ٢٠٢٥ NadifFit. جميع الحقوق محفوظة.", follow:"تابع NadifFit" }
  }
};

const worldFlags = [
  {flag:"🇸🇦",label:"Saudi Arabia"},
  {flag:"🇲🇦",label:"Morocco"},
  {flag:"🇦🇪",label:"UAE"},
  {flag:"🇫🇷",label:"France"},
  {flag:"🇩🇿",label:"Algeria"},
  {flag:"🇹🇳",label:"Tunisia"},
  {flag:"🇧🇪",label:"Belgium"},
  {flag:"🇬🇧",label:"UK"},
  {flag:"🇺🇸",label:"USA"},
  {flag:"🇪🇸",label:"Spain"},
  {flag:"🇨🇦",label:"Canada"},
  {flag:"🇯🇵",label:"Japan"},
];

const certList = [
  {org:"NASM",orgFull:"National Academy of Sports Medicine",icon:"🏋️",color:"#ff4500",en:"International Certified Personal Trainer",ar:"مدرب شخصي معتمد دولياً",number:"#1261776168",expiry:"05/2028",valid:true,badge:"SASS Endorsed"},
  {org:"NASM",orgFull:"National Academy of Sports Medicine",icon:"🥗",color:"#22c55e",en:"Certified Nutrition Coach",ar:"مدرب تغذية معتمد",number:"#1241264097",expiry:"04/2026",valid:true,badge:"AFAA · ACE Approved"},
  {org:"NASM",orgFull:"National Academy of Sports Medicine",icon:"💪",color:"#3b82f6",en:"Personal Trainer Certificate",ar:"شهادة المدرب الشخصي",number:"#1241264765",expiry:"05/2026",valid:true,badge:"AFAA Approved"},
  {org:"NASM",orgFull:"National Academy of Sports Medicine",icon:"🧬",color:"#a855f7",en:"Corrective Exercise Specialist",ar:"أخصائي التمارين التصحيحية",number:"#1241263742",expiry:"04/2024",valid:false,badge:"NSCA · BOC Approved"},
  {org:"NASM",orgFull:"National Academy of Sports Medicine",icon:"🥦",color:"#10b981",en:"Nutrition Course",ar:"دورة التغذية",number:null,expiry:"04/2024",valid:false,badge:"Association for Nutrition Lv.4"},
  {org:"ACE",orgFull:"American Council on Exercise",icon:"📋",color:"#f59e0b",en:"Fitness Business Management",ar:"إدارة أعمال اللياقة البدنية",number:null,expiry:"07/2025",valid:true,badge:"2.0 CECs"},
  {org:"SASS",orgFull:"Saudi Academy of Sports Sciences",icon:"🇸🇦",color:"#16a34a",en:"International Personal Trainer — KSA",ar:"مدرب شخصي معتمد دولياً — المملكة",number:"#1261776168",expiry:"05/2028",valid:true,badge:"Kingdom Endorsed"},
  {org:"CHAF",orgFull:"Chaf Academy International",icon:"🌍",color:"#ec4899",en:"Coach Personal Training International",ar:"دبلوم كوتش التدريب الشخصي الدولي",number:"BB139357",expiry:"2021",valid:false,badge:"Morocco · Poland Certified"},
  {org:"ASTI",orgFull:"American Safety Training Institute",icon:"❤️",color:"#ef4444",en:"CPR / AED Certification",ar:"شهادة الإسعافات الأولية والإنعاش",number:"#1241263154",expiry:"04/2026",valid:true,badge:"Adult · Child · Infant"},
];

export default function App() {
  const [lang, setLang] = useState("ar");
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [spotsLeft] = useState(7);
  const [calcData, setCalcData] = useState({age:"",weight:"",height:"",gender:"male",activity:1,goal:0});
  const [calcResult, setCalcResult] = useState(null);
  const t = T[lang];
  const ar = lang === "ar";

  const calcCalories = () => {
    const {age,weight,height,gender,activity,goal} = calcData;
    if(!age||!weight||!height) return;
    const w=parseFloat(weight),h=parseFloat(height),a=parseFloat(age);
    let bmr = gender==="male" ? 10*w+6.25*h-5*a+5 : 10*w+6.25*h-5*a-161;
    const acts=[1.2,1.375,1.55,1.725,1.9];
    let tdee = Math.round(bmr * acts[activity]);
    const goals=[-400,0,+300];
    const finalCal = tdee + goals[parseInt(goal)];
    const prot = Math.round(w*2.2);
    const fat = Math.round(finalCal*0.25/9);
    const carbs = Math.round((finalCal - prot*4 - fat*9)/4);
    setCalcResult({cal:finalCal,prot,carbs,fat});
  };

  const openWA = () => window.open(`https://wa.me/${WHATSAPP.replace(/\D/g,"")}?text=Hi%20Nadif%2C%20I%20want%20to%20start%20my%20free%20month!`,"_blank");

  return (
    <div style={{fontFamily:ar?"'Tajawal','Outfit',sans-serif":"'Outfit',sans-serif",background:"#06060f",color:"white",minHeight:"100vh",direction:t.dir,overflowX:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;900&family=Tajawal:wght@400;500;700;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        a{color:inherit;text-decoration:none;}
        input,select,textarea{background:rgba(255,255,255,0.06)!important;border:1px solid rgba(255,255,255,0.1)!important;color:white!important;border-radius:12px!important;padding:12px 14px!important;font-size:14px!important;width:100%;outline:none;transition:border 0.2s;font-family:inherit;}
        input:focus,select:focus{border-color:rgba(255,80,0,0.6)!important;background:rgba(255,80,0,0.04)!important;}
        select option{background:#12121e;color:white;}
        ::placeholder{color:rgba(255,255,255,0.25)!important;}
        .btn-fire{background:linear-gradient(135deg,#ff4500,#ff7a35);border:none;color:white;padding:14px 28px;border-radius:50px;font-weight:700;font-size:15px;cursor:pointer;transition:all 0.2s;font-family:inherit;}
        .btn-fire:hover{opacity:0.88;transform:translateY(-1px);}
        .btn-ghost{background:transparent;border:1px solid rgba(255,255,255,0.18);color:white;padding:14px 28px;border-radius:50px;font-weight:600;font-size:15px;cursor:pointer;transition:all 0.2s;font-family:inherit;}
        .btn-ghost:hover{border-color:#ff4500;color:#ff6b35;}
        .card{background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:20px;padding:26px;}
        .card:hover{border-color:rgba(255,80,0,0.3);background:rgba(255,80,0,0.03);transform:translateY(-3px);}
        .card{transition:all 0.25s;}
        .social-btn{display:flex;align-items:center;gap:8px;padding:10px 18px;border-radius:50px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.04);cursor:pointer;font-size:13px;font-weight:600;transition:all 0.2s;color:white;text-decoration:none;}
        .social-btn:hover{border-color:rgba(255,80,0,0.4);background:rgba(255,80,0,0.08);}
        .lang-pill{padding:7px 16px;border-radius:20px;border:1px solid rgba(255,255,255,0.12);background:transparent;color:rgba(255,255,255,0.5);cursor:pointer;font-size:13px;font-weight:700;transition:all 0.2s;font-family:inherit;}
        .lang-pill.on{background:rgba(255,80,0,0.2);border-color:#ff4500;color:#ff6b35;}
        .faq-item{border-bottom:1px solid rgba(255,255,255,0.06);cursor:pointer;}
        .stat-num{font-size:36px;font-weight:900;color:#ff4500;line-height:1;}
        .section{padding:72px 24px;}
        .sec-title{font-size:clamp(26px,4vw,36px);font-weight:900;margin-bottom:10px;}
        .sec-sub{color:rgba(255,255,255,0.4);font-size:16px;line-height:1.6;}
        .center{text-align:center;}
        .wa-float{position:fixed;bottom:28px;right:28px;z-index:200;width:58px;height:58px;border-radius:50%;background:#25D366;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:26px;box-shadow:0 4px 20px rgba(37,211,102,0.4);border:none;transition:all 0.2s;}
        .wa-float:hover{transform:scale(1.1);}
      `}</style>

      {/* FLOATING WHATSAPP */}
      <button className="wa-float" onClick={openWA} title="Chat on WhatsApp">💬</button>

      {/* NAV */}
      <nav style={{position:"sticky",top:0,zIndex:100,background:"rgba(6,6,15,0.94)",backdropFilter:"blur(14px)",borderBottom:"1px solid rgba(255,255,255,0.05)"}}>
        <div style={{maxWidth:1140,margin:"0 auto",padding:"0 24px",display:"flex",alignItems:"center",justifyContent:"space-between",height:66}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <img src="/logo.png" alt="NadifFit" style={{width:44,height:44,borderRadius:10,objectFit:"cover"}}/>
            <span style={{fontWeight:900,fontSize:18,letterSpacing:"-0.5px"}}>NADIF<span style={{color:"#ff4500"}}>FIT</span></span>
          </div>
          <div style={{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}}>
            <a className="social-btn" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
              <span style={{fontSize:16}}>📸</span> Instagram
            </a>
            <a className="social-btn" href={TIKTOK} target="_blank" rel="noopener noreferrer">
              <span style={{fontSize:16}}>🎵</span> TikTok
            </a>
            <a className="social-btn" href={SNAPCHAT} target="_blank" rel="noopener noreferrer">
              <span style={{fontSize:16}}>👻</span> Snap
            </a>
            <div style={{width:1,height:24,background:"rgba(255,255,255,0.08)",margin:"0 4px"}}/>
            <button className={`lang-pill ${lang==="en"?"on":""}`} onClick={()=>setLang("en")}>EN</button>
            <button className={`lang-pill ${lang==="ar"?"on":""}`} onClick={()=>setLang("ar")}>عربي</button>
            <button className="btn-fire" style={{padding:"9px 20px",fontSize:13}} onClick={openWA}>{t.nav.cta}</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{padding:"72px 24px 56px",background:"radial-gradient(ellipse 80% 50% at 30% 0%,rgba(255,69,0,0.09),transparent)"}}>
        <div style={{maxWidth:1140,margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 420px",gap:48,alignItems:"center"}}>
          <div>
          <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(255,69,0,0.12)",border:"1px solid rgba(255,69,0,0.28)",borderRadius:50,padding:"9px 22px",marginBottom:24}}>
            <span style={{color:"#ff6b35",fontWeight:700,fontSize:14}}>{t.hero.badge}</span>
          </div>
          <h1 style={{fontSize:"clamp(44px,7.5vw,76px)",fontWeight:900,lineHeight:1.02,letterSpacing:"-1.5px",marginBottom:6,textAlign:"left"}}>{t.hero.h1}</h1>
          <h1 style={{fontSize:"clamp(44px,7.5vw,76px)",fontWeight:900,lineHeight:1.02,letterSpacing:"-1.5px",marginBottom:28,background:"linear-gradient(135deg,#ff4500,#ff9a5c)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>{t.hero.h2}</h1>
          <p style={{color:"rgba(255,255,255,0.5)",fontSize:17,lineHeight:1.75,maxWidth:620,margin:"0 0 36px",textAlign:"left"}}>{t.hero.sub}</p>

          {/* Bio in both languages */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,maxWidth:640,margin:"0 0 32px",textAlign:ar?"right":"left"}}>
            <div style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:14,padding:"14px 16px"}}>
              <p style={{color:"rgba(255,255,255,0.35)",fontSize:11,fontWeight:700,marginBottom:8,letterSpacing:"0.05em"}}>🇸🇦🇲🇦🇩🇿 ARABIC</p>
              <p style={{fontSize:13,lineHeight:1.8,direction:"rtl",textAlign:"right",color:"rgba(255,255,255,0.75)"}}>
                💪 كوتش معتمد | بناء عضلات · حرق دهون<br/>
                🥗 أخصائي تغذية علاجية وهرمونات<br/>
                🇸🇦 تدريب أونلاين عالمي<br/>
                🎁 شهر أول مجاني ⬇️
              </p>
            </div>
            <div style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:14,padding:"14px 16px"}}>
              <p style={{color:"rgba(255,255,255,0.35)",fontSize:11,fontWeight:700,marginBottom:8,letterSpacing:"0.05em"}}>🇬🇧🇫🇷🇪🇸 ENGLISH</p>
              <p style={{fontSize:13,lineHeight:1.8,color:"rgba(255,255,255,0.75)"}}>
                💪 Certified Coach | Muscle · Fat Loss<br/>
                🥗 Therapeutic Nutrition & Hormones<br/>
                🇸🇦 Online Coaching Worldwide<br/>
                🎁 First Month FREE ⬇️
              </p>
            </div>
          </div>

          <div style={{display:"flex",gap:12,justifyContent:"flex-start",flexWrap:"wrap",marginBottom:40}}>
            <button className="btn-fire" onClick={openWA}>{t.hero.cta1}</button>
            <button className="btn-ghost">{t.hero.cta2}</button>
          </div>

          {/* Stats */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,maxWidth:680}}>
            {t.hero.stats.map(([n,l])=>(
              <div key={l} style={{background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:18,padding:"20px 12px",textAlign:"center"}}>
                <p className="stat-num">{n}</p>
                <p style={{fontSize:12,color:"rgba(255,255,255,0.4)",marginTop:6,fontWeight:500}}>{l}</p>
              </div>
            ))}
          </div>
          </div>

          {/* HERO PHOTO */}
          <div style={{position:"relative",flexShrink:0}}>
            <div style={{position:"absolute",inset:0,borderRadius:24,background:"linear-gradient(180deg,transparent 50%,rgba(0,0,0,0.85) 100%)",zIndex:2}}/>
            <div style={{position:"absolute",top:20,right:20,zIndex:3,background:"rgba(255,69,0,0.9)",borderRadius:50,padding:"8px 18px"}}>
              <span style={{fontSize:13,fontWeight:700,color:"white"}}>🏆 NASM Certified</span>
            </div>
            <div style={{position:"absolute",bottom:0,left:0,right:0,zIndex:3,padding:"24px",borderRadius:"0 0 24px 24px"}}>
              <p style={{color:"white",fontWeight:900,fontSize:20,marginBottom:4,fontFamily:"'Outfit',sans-serif"}}>NadifFit</p>
              <p style={{color:"rgba(255,255,255,0.6)",fontSize:13}}>Certified Personal Trainer · Saudi Arabia 🇸🇦</p>
              <div style={{display:"flex",gap:8,marginTop:12}}>
                <a href={INSTAGRAM} target="_blank" style={{background:"rgba(255,255,255,0.15)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:50,padding:"6px 14px",color:"white",fontSize:12,fontWeight:600,textDecoration:"none"}}>📸 Instagram</a>
                <a href={TIKTOK} target="_blank" style={{background:"rgba(255,255,255,0.15)",border:"1px solid rgba(255,255,255,0.2)",borderRadius:50,padding:"6px 14px",color:"white",fontSize:12,fontWeight:600,textDecoration:"none"}}>🎵 TikTok</a>
              </div>
            </div>
            <img src="/hero.jpg" alt="NadifFit Coach" 
              style={{width:"100%",height:580,objectFit:"cover",objectPosition:"center top",borderRadius:24,display:"block"}}/>
          </div>

        </div>
      </section>

      {/* WORLDWIDE FLAGS */}
      <section style={{padding:"40px 24px",background:"rgba(255,255,255,0.01)"}}>
        <div style={{maxWidth:900,margin:"0 auto",textAlign:"center"}}>
          <p style={{color:"rgba(255,255,255,0.3)",fontSize:13,fontWeight:600,letterSpacing:"0.08em",textTransform:"uppercase",marginBottom:20}}>{t.hero.flags}</p>
          <div style={{display:"flex",flexWrap:"wrap",gap:16,justifyContent:"center"}}>
            {worldFlags.map(({flag,label})=>(
              <div key={label} style={{display:"flex",alignItems:"center",gap:6,background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:50,padding:"7px 14px"}}>
                <span style={{fontSize:20}}>{flag}</span>
                <span style={{fontSize:12,color:"rgba(255,255,255,0.45)",fontWeight:500}}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div style={{maxWidth:1120,margin:"0 auto"}}>
          <div className="center" style={{marginBottom:48}}>
            <h2 className="sec-title">{t.services.title}</h2>
            <p className="sec-sub">{t.services.sub}</p>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))",gap:18}}>
            {t.services.items.map((s,i)=>(
              <div key={i} className="card">
                <div style={{fontSize:34,marginBottom:14}}>{s.icon}</div>
                <h3 style={{fontSize:17,fontWeight:700,marginBottom:8}}>{s.t}</h3>
                <p style={{color:"rgba(255,255,255,0.42)",fontSize:14,lineHeight:1.7}}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section" style={{background:"rgba(255,255,255,0.01)"}}>
        <div style={{maxWidth:900,margin:"0 auto"}}>
          <div className="center" style={{marginBottom:48}}>
            <h2 className="sec-title">{t.howitworks.title}</h2>
            <p className="sec-sub">{t.howitworks.sub}</p>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24}}>
            {t.howitworks.steps.map((s,i)=>(
              <div key={i} style={{textAlign:"center",padding:"28px 20px",background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:20}}>
                <div style={{fontSize:42,fontWeight:900,color:"rgba(255,69,0,0.18)",marginBottom:12,letterSpacing:"-2px"}}>{s.n}</div>
                <div style={{width:40,height:2,background:"#ff4500",margin:"0 auto 16px",borderRadius:2}}/>
                <h3 style={{fontSize:17,fontWeight:700,marginBottom:10}}>{s.t}</h3>
                <p style={{color:"rgba(255,255,255,0.42)",fontSize:14,lineHeight:1.7}}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALORIE CALCULATOR */}
      <section className="section">
        <div style={{maxWidth:740,margin:"0 auto"}}>
          <div className="center" style={{marginBottom:36}}>
            <div style={{display:"inline-block",background:"rgba(255,69,0,0.1)",border:"1px solid rgba(255,69,0,0.2)",borderRadius:8,padding:"5px 14px",marginBottom:14}}>
              <span style={{color:"#ff6b35",fontSize:12,fontWeight:700,letterSpacing:"0.05em"}}>FREE TOOL</span>
            </div>
            <h2 className="sec-title">{t.calc.title}</h2>
            <p className="sec-sub">{t.calc.sub}</p>
          </div>
          <div style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:24,padding:"32px"}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
              <div><label style={{fontSize:12,color:"rgba(255,255,255,0.38)",display:"block",marginBottom:6,fontWeight:600}}>{t.calc.age}</label>
                <input type="number" placeholder="25" value={calcData.age} onChange={e=>setCalcData({...calcData,age:e.target.value})} /></div>
              <div><label style={{fontSize:12,color:"rgba(255,255,255,0.38)",display:"block",marginBottom:6,fontWeight:600}}>{t.calc.weight}</label>
                <input type="number" placeholder="80" value={calcData.weight} onChange={e=>setCalcData({...calcData,weight:e.target.value})} /></div>
              <div><label style={{fontSize:12,color:"rgba(255,255,255,0.38)",display:"block",marginBottom:6,fontWeight:600}}>{t.calc.height}</label>
                <input type="number" placeholder="175" value={calcData.height} onChange={e=>setCalcData({...calcData,height:e.target.value})} /></div>
              <div><label style={{fontSize:12,color:"rgba(255,255,255,0.38)",display:"block",marginBottom:6,fontWeight:600}}>{t.calc.gender}</label>
                <select value={calcData.gender} onChange={e=>setCalcData({...calcData,gender:e.target.value})}>
                  <option value="male">{t.calc.gMale}</option>
                  <option value="female">{t.calc.gFemale}</option>
                </select></div>
              <div style={{gridColumn:"1/-1"}}><label style={{fontSize:12,color:"rgba(255,255,255,0.38)",display:"block",marginBottom:6,fontWeight:600}}>{t.calc.activity}</label>
                <select value={calcData.activity} onChange={e=>setCalcData({...calcData,activity:parseInt(e.target.value)})}>
                  {t.calc.acts.map((a,i)=><option key={i} value={i}>{a}</option>)}
                </select></div>
              <div style={{gridColumn:"1/-1"}}><label style={{fontSize:12,color:"rgba(255,255,255,0.38)",display:"block",marginBottom:6,fontWeight:600}}>{t.calc.goal}</label>
                <select value={calcData.goal} onChange={e=>setCalcData({...calcData,goal:parseInt(e.target.value)})}>
                  {t.calc.goals.map((g,i)=><option key={i} value={i}>{g}</option>)}
                </select></div>
            </div>
            <button className="btn-fire" style={{width:"100%",fontSize:16,padding:"15px"}} onClick={calcCalories}>{t.calc.btn}</button>
            {calcResult && (
              <div style={{marginTop:24,background:"rgba(255,69,0,0.06)",border:"1px solid rgba(255,69,0,0.2)",borderRadius:16,padding:"20px"}}>
                <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:14}}>
                  {[[t.calc.res.cal,calcResult.cal+"kcal","#ff4500"],[t.calc.res.prot,calcResult.prot+"g","#22c55e"],[t.calc.res.carbs,calcResult.carbs+"g","#3b82f6"],[t.calc.res.fat,calcResult.fat+"g","#f59e0b"]].map(([l,v,c])=>(
                    <div key={l} style={{textAlign:"center"}}>
                      <p style={{fontSize:11,color:"rgba(255,255,255,0.35)",marginBottom:4,fontWeight:600}}>{l}</p>
                      <p style={{fontSize:20,fontWeight:900,color:c}}>{v}</p>
                    </div>
                  ))}
                </div>
                <p style={{fontSize:12,color:"rgba(255,255,255,0.3)",textAlign:"center"}}>{t.calc.res.note}</p>
                <button className="btn-fire" style={{width:"100%",marginTop:14,padding:"12px",fontSize:14}} onClick={openWA}>
                  {ar?"احصل على خطة مخصصة دقيقة ←":"Get My Precise Custom Plan →"}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* BOOKING FORM */}
      <section className="section" style={{background:"radial-gradient(ellipse 70% 60% at 50% 50%,rgba(255,69,0,0.05),transparent)"}}>
        <div style={{maxWidth:720,margin:"0 auto"}}>
          <div className="center" style={{marginBottom:40}}>
            <h2 className="sec-title">{t.form.title}</h2>
            <p className="sec-sub">{t.form.sub}</p>
          </div>
          {submitted ? (
            <div style={{textAlign:"center",background:"rgba(34,197,94,0.08)",border:"1px solid rgba(34,197,94,0.25)",borderRadius:24,padding:"56px 32px"}}>
              <div style={{fontSize:56,marginBottom:18}}>✅</div>
              <h3 style={{fontSize:26,fontWeight:900,marginBottom:10}}>{ar?"تم! نادف سيتواصل معك قريباً":"You're in!"}</h3>
              <p style={{color:"rgba(255,255,255,0.5)"}}>{ar?"سيتواصل معك نادف خلال ٢٤ ساعة عبر واتساب.":"Nadif will contact you within 24 hours via WhatsApp."}</p>
              <button className="btn-fire" style={{marginTop:24}} onClick={openWA}>{ar?"تواصل عبر واتساب الآن":"Message on WhatsApp Now"}</button>
            </div>
          ) : (
            <form onSubmit={e=>{e.preventDefault();setSubmitted(true);}} style={{background:"rgba(255,255,255,0.025)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:24,padding:"36px 32px"}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
                {[
                  [t.form.fields.name,"text","Nadif Al-..."],
                  [t.form.fields.email,"email","email@example.com"],
                  [t.form.fields.phone,"tel","+966..."],
                  [t.form.fields.age,"number","25"],
                  [t.form.fields.height,"number","175"],
                  [t.form.fields.weight,"number","80"],
                ].map(([label,type,ph])=>(
                  <div key={label}>
                    <label style={{fontSize:11,color:"rgba(255,255,255,0.35)",display:"block",marginBottom:6,fontWeight:700,letterSpacing:"0.04em"}}>{label}</label>
                    <input required type={type} placeholder={ph} />
                  </div>
                ))}
                {[
                  [t.form.fields.gender, t.form.fields.gOpts],
                  [t.form.fields.goal, t.form.fields.gOpts2],
                  [t.form.fields.occ, t.form.fields.oOpts],
                  [t.form.fields.level, t.form.fields.lOpts],
                ].map(([label,opts])=>(
                  <div key={label}>
                    <label style={{fontSize:11,color:"rgba(255,255,255,0.35)",display:"block",marginBottom:6,fontWeight:700,letterSpacing:"0.04em"}}>{label}</label>
                    <select required><option value="">{label}</option>{opts.map(o=><option key={o}>{o}</option>)}</select>
                  </div>
                ))}
                <div style={{gridColumn:"1/-1"}}>
                  <label style={{fontSize:11,color:"rgba(255,255,255,0.35)",display:"block",marginBottom:6,fontWeight:700,letterSpacing:"0.04em"}}>{t.form.fields.time}</label>
                  <select><option value="">{t.form.fields.time}</option>{t.form.fields.tOpts.map(o=><option key={o}>{o}</option>)}</select>
                </div>
              </div>
              <button type="submit" className="btn-fire" style={{width:"100%",fontSize:16,padding:"16px",marginTop:20}}>{t.form.fields.submit}</button>
              <p style={{textAlign:"center",color:"rgba(255,255,255,0.2)",fontSize:12,marginTop:12}}>{t.form.fields.note}</p>
            </form>
          )}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div style={{maxWidth:1120,margin:"0 auto"}}>
          <div className="center" style={{marginBottom:48}}>
            <h2 className="sec-title">{t.testimonials.title}</h2>
            <p className="sec-sub">{t.testimonials.sub}</p>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:18}}>
            {t.testimonials.items.map((item,i)=>(
              <div key={i} style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:20,padding:"24px"}}>
                <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:16}}>
                  <div style={{width:44,height:44,borderRadius:50,background:"linear-gradient(135deg,#ff4500,#ff7a35)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:16,flexShrink:0}}>
                    {item.name[0]}
                  </div>
                  <div>
                    <p style={{fontWeight:700,fontSize:15}}>{item.name}</p>
                    <p style={{color:"rgba(255,255,255,0.35)",fontSize:12}}>{item.country}</p>
                  </div>
                </div>
                <div style={{display:"inline-block",background:"rgba(34,197,94,0.12)",border:"1px solid rgba(34,197,94,0.25)",borderRadius:8,padding:"4px 10px",marginBottom:12}}>
                  <span style={{color:"#4ade80",fontSize:12,fontWeight:700}}>{item.result}</span>
                </div>
                <p style={{color:"rgba(255,255,255,0.5)",fontSize:14,lineHeight:1.7,fontStyle:"italic"}}>"{item.text}"</p>
                <div style={{marginTop:12,display:"flex",gap:2}}>
                  {"★★★★★".split("").map((_,j)=><span key={j} style={{color:"#fbbf24",fontSize:14}}>★</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATES */}
      <section className="section" style={{background:"rgba(255,255,255,0.01)"}}>
        <div style={{maxWidth:1000,margin:"0 auto"}}>
          <div className="center" style={{marginBottom:40}}>
            <h2 className="sec-title">{t.certs.title}</h2>
            <p className="sec-sub">{t.certs.sub}</p>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16}}>
            {certList.map((c,i)=>(
              <div key={i}
                style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:18,padding:"20px",transition:"all 0.25s",cursor:"default",position:"relative",overflow:"hidden"}}
                onMouseEnter={e=>e.currentTarget.style.borderColor=c.color+"55"}
                onMouseLeave={e=>e.currentTarget.style.borderColor="rgba(255,255,255,0.07)"}>
                <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:c.color,opacity:0.8}}/>
                <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:12}}>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{width:40,height:40,borderRadius:10,background:c.color+"22",border:`1px solid ${c.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{c.icon}</div>
                    <div>
                      <p style={{fontSize:12,fontWeight:800,color:c.color,letterSpacing:"0.06em"}}>{c.org}</p>
                      <p style={{fontSize:10,color:"rgba(255,255,255,0.3)",fontWeight:500}}>{c.orgFull}</p>
                    </div>
                  </div>
                  <div style={{background:c.valid?"rgba(34,197,94,0.12)":"rgba(255,255,255,0.06)",border:`1px solid ${c.valid?"rgba(34,197,94,0.3)":"rgba(255,255,255,0.1)"}`,borderRadius:20,padding:"3px 10px",flexShrink:0}}>
                    <span style={{fontSize:10,fontWeight:700,color:c.valid?"#4ade80":"rgba(255,255,255,0.35)"}}>{c.valid?"✓ Valid":"Completed"}</span>
                  </div>
                </div>
                <p style={{fontSize:14,fontWeight:700,marginBottom:6,lineHeight:1.4}}>{ar ? c.ar : c.en}</p>
                <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:10}}>
                  <span style={{fontSize:11,background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:20,padding:"2px 10px",color:"rgba(255,255,255,0.45)"}}>{c.badge}</span>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",borderTop:"1px solid rgba(255,255,255,0.05)",paddingTop:10,marginTop:4}}>
                  <span style={{fontSize:11,color:"rgba(255,255,255,0.25)"}}>{c.number || "Verified"}</span>
                  <span style={{fontSize:11,color:"rgba(255,255,255,0.25)"}}>{ar?"انتهاء:":"Exp:"} {c.expiry}</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{textAlign:"center",marginTop:32}}>
            <p style={{color:"rgba(255,255,255,0.2)",fontSize:13,marginBottom:16}}>{t.certs.note}</p>
            <button className="btn-ghost" style={{fontSize:13,padding:"10px 24px"}} onClick={openWA}>{ar?"طلب نسخ الشهادات":"Request Full Certificate Portfolio"}</button>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="section">
        <div style={{maxWidth:1060,margin:"0 auto"}}>
          <div className="center" style={{marginBottom:48}}>
            <h2 className="sec-title">{t.pricing.title}</h2>
            <p className="sec-sub">{t.pricing.sub}</p>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20}}>
            {t.pricing.plans.map((plan,i)=>{
              const cols={green:{a:"#22c55e",b:"rgba(34,197,94,0.12)",c:"rgba(34,197,94,0.3)"},orange:{a:"#ff4500",b:"rgba(255,69,0,0.1)",c:"rgba(255,69,0,0.4)"},purple:{a:"#a855f7",b:"rgba(168,85,247,0.1)",c:"rgba(168,85,247,0.35)"}};
              const c=cols[plan.color];
              const featured=plan.color==="orange";
              return (
                <div key={i} style={{background:featured?`linear-gradient(180deg,${c.b},rgba(0,0,0,0))`:"rgba(255,255,255,0.02)",border:`${featured?"2":"1"}px solid ${featured?c.c:"rgba(255,255,255,0.07)"}`,borderRadius:22,padding:"30px 24px",position:"relative"}}>
                  {plan.badge && <div style={{position:"absolute",top:-13,left:"50%",transform:"translateX(-50%)",background:c.a,borderRadius:20,padding:"4px 16px",fontSize:12,fontWeight:700,whiteSpace:"nowrap"}}>{plan.badge}</div>}
                  <h3 style={{fontSize:18,fontWeight:800,marginBottom:8}}>{plan.name}</h3>
                  <div style={{marginBottom:22}}>
                    <span style={{fontSize:38,fontWeight:900,color:c.a}}>{plan.price}</span>
                    <span style={{color:"rgba(255,255,255,0.35)",fontSize:14}}> {plan.period}</span>
                  </div>
                  <ul style={{listStyle:"none",padding:0,marginBottom:24}}>
                    {plan.features.map((f,j)=>(
                      <li key={j} style={{display:"flex",alignItems:"flex-start",gap:8,padding:"5px 0",fontSize:13,color:"rgba(255,255,255,0.6)"}}>
                        <span style={{color:c.a,fontWeight:700,flexShrink:0}}>✓</span>{f}
                      </li>
                    ))}
                  </ul>
                  <button className={featured?"btn-fire":"btn-ghost"} style={{width:"100%"}} onClick={openWA}>{plan.cta}</button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{background:"rgba(255,255,255,0.01)"}}>
        <div style={{maxWidth:740,margin:"0 auto"}}>
          <div className="center" style={{marginBottom:48}}>
            <h2 className="sec-title">{t.faq.title}</h2>
            <p className="sec-sub">{t.faq.sub}</p>
          </div>
          <div style={{border:"1px solid rgba(255,255,255,0.07)",borderRadius:20,overflow:"hidden"}}>
            {t.faq.items.map((item,i)=>(
              <div key={i} className="faq-item" onClick={()=>setOpenFaq(openFaq===i?null:i)}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"20px 24px",gap:16}}>
                  <p style={{fontWeight:600,fontSize:15}}>{item.q}</p>
                  <span style={{color:"#ff4500",fontSize:20,flexShrink:0,transition:"transform 0.2s",transform:openFaq===i?"rotate(45deg)":"none"}}>+</span>
                </div>
                {openFaq===i && <div style={{padding:"0 24px 20px",color:"rgba(255,255,255,0.5)",fontSize:14,lineHeight:1.75}}>{item.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{padding:"72px 24px",textAlign:"center",background:"radial-gradient(ellipse 80% 60% at 50% 50%,rgba(255,69,0,0.1),transparent)"}}>
        <div style={{maxWidth:600,margin:"0 auto"}}>
          <h2 style={{fontSize:"clamp(30px,5vw,48px)",fontWeight:900,marginBottom:16}}>{ar?"جاهز لتغيير حياتك؟":"Ready to change your life?"}</h2>
          <p style={{color:"rgba(255,255,255,0.45)",marginBottom:32,fontSize:16}}>{ar?"انضم إلى مئات العملاء الذين حوّلوا أجسادهم مع نادف فيت.":"Join hundreds of clients who transformed with NadifFit."}</p>
          <button className="btn-fire" style={{fontSize:17,padding:"16px 36px"}} onClick={openWA}>{ar?"ابدأ شهرك المجاني الآن ←":"Start My Free Month Now →"}</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{padding:"44px 24px",borderTop:"1px solid rgba(255,255,255,0.05)"}}>
        <div style={{maxWidth:1100,margin:"0 auto",display:"grid",gridTemplateColumns:"1fr auto",gap:32,alignItems:"center",flexWrap:"wrap"}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
              <img src="/logo.png" alt="NadifFit" style={{width:40,height:40,borderRadius:9,objectFit:"cover"}}/>
              <span style={{fontWeight:900,fontSize:16}}>NADIF<span style={{color:"#ff4500"}}>FIT</span></span>
            </div>
            <p style={{color:"rgba(255,255,255,0.3)",fontSize:14,marginBottom:4}}>{t.footer.tagline}</p>
            <p style={{color:"rgba(255,255,255,0.15)",fontSize:12}}>{t.footer.rights}</p>
          </div>
          <div>
            <p style={{color:"rgba(255,255,255,0.3)",fontSize:12,fontWeight:600,marginBottom:12,letterSpacing:"0.05em"}}>{t.footer.follow}</p>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              <a className="social-btn" href={INSTAGRAM} target="_blank" rel="noopener noreferrer"><span>📸</span> Instagram</a>
              <a className="social-btn" href={TIKTOK} target="_blank" rel="noopener noreferrer"><span>🎵</span> TikTok</a>
              <a className="social-btn" href={SNAPCHAT} target="_blank" rel="noopener noreferrer"><span>👻</span> Snapchat</a>
              <button className="social-btn" onClick={openWA}><span>💬</span> WhatsApp</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
