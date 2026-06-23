// ===== LANGUAGE SYSTEM =====
const LANGS = {
  en: {
    welcome_title:"Students Stress<br/><span class='grad'>Assessment Platform</span>",
    welcome_sub:"Understand · Manage · Heal Your Mind",
    google_login:"Continue with Google", or:"or", start_btn:"Start Assessment",
    have_account:"Already have an account?", login_link:"Login / Sign Up",
    create_account:"Create Account", join_us:"Join Stress Care",
    reg_sub:"Your mental wellness journey starts here",
    full_name:"Full Name", email:"Email Address", college:"College / University",
    dept:"Department", password:"Password", register_btn:"Create Account",
    hello:"Hello", how_feeling:"How are you feeling today?",
    your_stress:"Your Stress Score", moderate:"Moderate", score_tip:"Take small steps every day 💚",
    assess_now:"Assess Now", my_progress:"My Progress", counseling:"Counseling", solutions:"Solutions",
    weekly:"Weekly Trend", nav_home:"Home", nav_assess:"Assess", nav_analysis:"Analysis",
    nav_progress:"Progress", nav_profile:"Profile", assessment:"Stress Assessment",
    assess_intro:"Answer honestly to get accurate results", submit_assess:"Submit & Analyse",
    your_result:"Your Result", stress_level:"Stress Level",
    res_msg_low:"Excellent! You're managing stress very well. Keep up the great habits! 🌟",
    res_msg_mod:"You're managing, but let's work on a few areas together! 💪",
    res_msg_high:"You need support right now. Please reach out to a counselor. ❤️",
    stress_analysis:"Stress Analysis", assignment:"Assignment", sleep:"Sleep",
    social:"Social", anxiety:"Anxiety", time_mgmt:"Time Mgmt",
    deep_analysis:"Deep Analysis →", view_solutions:"View Solutions",
    deep_analysis_title:"Deep Stress Analysis",
    qa_title:"Tell us more about yourself",
    qa_sub:"Answer these questions for a detailed stress profile",
    qa1:"How many hours do you sleep on average?",
    qa1_a:"Less than 5 hrs 😴", qa1_b:"5–6 hrs 😪", qa1_c:"7–8 hrs 😊", qa1_d:"More than 8 hrs 🌙",
    qa2:"How often do you feel overwhelmed by studies?",
    qa2_a:"Daily 😰", qa2_b:"3–4 times/week 😟", qa2_c:"Once a week 🙂", qa2_d:"Rarely 😄",
    qa3:"Do you have time for hobbies or relaxation?",
    qa3_a:"Never 😔", qa3_b:"Rarely 😕", qa3_c:"Sometimes 😌", qa3_d:"Daily 😁",
    qa4:"How do you feel about your academic performance?",
    qa4_a:"Very Stressed 😫", qa4_b:"Somewhat Stressed 😓", qa4_c:"Neutral 😐", qa4_d:"Confident 💪",
    qa5:"How is your relationship with family & friends?",
    qa5_a:"Very Isolated 😞", qa5_b:"Sometimes Lonely 😢", qa5_c:"Okay 🙂", qa5_d:"Very Supported 💛",
    qa6:"Do you experience physical symptoms of stress?",
    qa6_a:"Always 🤕", qa6_b:"Often 😤", qa6_c:"Sometimes 😣", qa6_d:"Rarely 😎",
    analyse_btn:"Analyse My Stress Profile",
    key_factors:"Key Stress Factors", personalized_tips:"Personalized Tips",
    get_solutions:"Get My Solutions Plan",
    solutions_for_you:"Solutions For You",
    sol_sub:"Personalized strategies based on your assessment",
    meditation:"Meditation", meditation_sub:"10 min daily mindfulness reduces anxiety by 40%",
    exercise:"Exercise", exercise_sub:"Light jogging or yoga for stress relief",
    time_mgmt_sol:"Time Management", time_mgmt_sub:"Use Pomodoro technique for study sessions",
    better_sleep:"Better Sleep", sleep_sub:"Set a consistent 7–8 hours sleep schedule",
    social_support:"Social Support", social_sub:"Talk to friends, family or a counselor",
    hobbies:"Hobbies & Relaxation", hobbies_sub:"Music, painting or creative activities",
    book_counseling:"Book Counseling Session",
    progress_tracking:"Progress Tracking", stress_reduced:"Stress Reduced",
    goals_met:"Goals Met", best_week:"Best Week", stress_trend:"Stress Trend", habit_tracker:"Habit Tracker",
    counselor_support:"Counselor Support", certified:"Certified Mental Health Counselor",
    book_appt:"Book Appointment", book_sub:"Schedule at your convenience",
    chat:"Chat", chat_sub:"Instant text support",
    video:"Video Call", video_sub:"Face-to-face online session",
    emergency:"Emergency", emergency_sub:"24/7 crisis helpline",
    notifications:"Notifications", all:"All", unread:"Unread",
    daily_tip:"Daily Wellness Tip", tip_msg:"Try 5-minute breathing exercises today",
    assess_reminder:"Assessment Reminder", assess_reminder_msg:"Time for your weekly stress check-in",
    motivation:"Motivational Message", motivation_msg:"You're doing great! Keep up the good work 🌟",
    new_activity:"New Activity Available", activity_msg:"Guided meditation session added",
    yesterday:"Yesterday", my_reports:"My Reports", progress_history:"Progress History",
    my_appointments:"My Appointments", settings:"Settings", logout:"Logout", ok:"OK"
  },
  hi: {
    welcome_title:"छात्रों का तनाव<br/><span class='grad'>मूल्यांकन प्लेटफ़ॉर्म</span>",
    welcome_sub:"समझें · संभालें · मन को ठीक करें",
    google_login:"Google से जारी रखें", or:"या", start_btn:"मूल्यांकन शुरू करें",
    have_account:"पहले से खाता है?", login_link:"लॉगिन / साइन अप",
    create_account:"खाता बनाएं", join_us:"Stress Care में शामिल हों",
    reg_sub:"आपकी मानसिक स्वास्थ्य यात्रा यहाँ से शुरू होती है",
    full_name:"पूरा नाम", email:"ईमेल पता", college:"कॉलेज / विश्वविद्यालय",
    dept:"विभाग", password:"पासवर्ड", register_btn:"खाता बनाएं",
    hello:"नमस्ते", how_feeling:"आज आप कैसा महसूस कर रहे हैं?",
    your_stress:"आपका तनाव स्कोर", moderate:"मध्यम", score_tip:"हर दिन छोटे कदम उठाएं 💚",
    assess_now:"मूल्यांकन करें", my_progress:"मेरी प्रगति", counseling:"परामर्श", solutions:"समाधान",
    weekly:"साप्ताहिक ट्रेंड", nav_home:"होम", nav_assess:"मूल्यांकन", nav_analysis:"विश्लेषण",
    nav_progress:"प्रगति", nav_profile:"प्रोफ़ाइल", assessment:"तनाव मूल्यांकन",
    assess_intro:"सटीक परिणाम के लिए ईमानदारी से उत्तर दें", submit_assess:"जमा करें और विश्लेषण करें",
    your_result:"आपका परिणाम", stress_level:"तनाव स्तर",
    res_msg_low:"बहुत अच्छे! आप तनाव को बहुत अच्छे से संभाल रहे हैं। 🌟",
    res_msg_mod:"आप ठीक हैं, लेकिन कुछ क्षेत्रों पर काम करें! 💪",
    res_msg_high:"आपको अभी सहायता की जरूरत है। कृपया परामर्शदाता से मिलें। ❤️",
    stress_analysis:"तनाव विश्लेषण", assignment:"असाइनमेंट", sleep:"नींद",
    social:"सामाजिक", anxiety:"चिंता", time_mgmt:"समय प्रबंधन",
    deep_analysis:"गहरा विश्लेषण →", view_solutions:"समाधान देखें",
    deep_analysis_title:"गहरा तनाव विश्लेषण",
    qa_title:"हमें अपने बारे में बताएं",
    qa_sub:"विस्तृत तनाव प्रोफ़ाइल के लिए इन प्रश्नों का उत्तर दें",
    qa1:"आप औसतन कितने घंटे सोते हैं?",
    qa1_a:"5 घंटे से कम 😴", qa1_b:"5–6 घंटे 😪", qa1_c:"7–8 घंटे 😊", qa1_d:"8 घंटे से अधिक 🌙",
    qa2:"पढ़ाई से आप कितनी बार अभिभूत महसूस करते हैं?",
    qa2_a:"रोज 😰", qa2_b:"सप्ताह में 3–4 बार 😟", qa2_c:"सप्ताह में एक बार 🙂", qa2_d:"कभी-कभी 😄",
    qa3:"क्या आपके पास शौक के लिए समय है?",
    qa3_a:"कभी नहीं 😔", qa3_b:"कभी-कभी 😕", qa3_c:"कभी-कभार 😌", qa3_d:"रोज 😁",
    qa4:"अपनी पढ़ाई के प्रति आप कैसा महसूस करते हैं?",
    qa4_a:"बहुत तनावग्रस्त 😫", qa4_b:"थोड़ा तनावग्रस्त 😓", qa4_c:"ठीक 😐", qa4_d:"आत्मविश्वासी 💪",
    qa5:"परिवार और दोस्तों से आपका रिश्ता कैसा है?",
    qa5_a:"बिल्कुल अकेला 😞", qa5_b:"कभी-कभी अकेला 😢", qa5_c:"ठीक 🙂", qa5_d:"बहुत समर्थित 💛",
    qa6:"क्या आप तनाव के शारीरिक लक्षण महसूस करते हैं?",
    qa6_a:"हमेशा 🤕", qa6_b:"अक्सर 😤", qa6_c:"कभी-कभी 😣", qa6_d:"कभी-कभार 😎",
    analyse_btn:"मेरा तनाव प्रोफ़ाइल विश्लेषण करें",
    key_factors:"मुख्य तनाव कारक", personalized_tips:"व्यक्तिगत सुझाव",
    get_solutions:"मेरी समाधान योजना पाएं",
    solutions_for_you:"आपके लिए समाधान",
    sol_sub:"आपके मूल्यांकन पर आधारित व्यक्तिगत रणनीतियाँ",
    meditation:"ध्यान", meditation_sub:"10 मिनट का ध्यान चिंता को 40% कम करता है",
    exercise:"व्यायाम", exercise_sub:"हल्की जॉगिंग या योग",
    time_mgmt_sol:"समय प्रबंधन", time_mgmt_sub:"पढ़ाई के लिए पोमोडोरो तकनीक का उपयोग करें",
    better_sleep:"बेहतर नींद", sleep_sub:"7–8 घंटे की नींद का नियमित समय",
    social_support:"सामाजिक समर्थन", social_sub:"दोस्तों, परिवार या परामर्शदाता से बात करें",
    hobbies:"शौक और आराम", hobbies_sub:"संगीत, चित्रकला या रचनात्मक गतिविधियाँ",
    book_counseling:"परामर्श सत्र बुक करें",
    progress_tracking:"प्रगति ट्रैकिंग", stress_reduced:"तनाव कम", goals_met:"लक्ष्य पूरे",
    best_week:"सबसे अच्छा सप्ताह", stress_trend:"तनाव ट्रेंड", habit_tracker:"आदत ट्रैकर",
    counselor_support:"परामर्शदाता सहायता", certified:"प्रमाणित मानसिक स्वास्थ्य परामर्शदाता",
    book_appt:"अपॉइंटमेंट बुक करें", book_sub:"सुविधाजनक समय पर",
    chat:"चैट", chat_sub:"तत्काल टेक्स्ट सहायता",
    video:"वीडियो कॉल", video_sub:"आमने-सामने ऑनलाइन सत्र",
    emergency:"आपातकाल", emergency_sub:"24/7 संकट हेल्पलाइन",
    notifications:"सूचनाएं", all:"सभी", unread:"अपठित",
    daily_tip:"दैनिक स्वास्थ्य सुझाव", tip_msg:"आज 5 मिनट श्वास व्यायाम करें",
    assess_reminder:"मूल्यांकन अनुस्मारक", assess_reminder_msg:"साप्ताहिक तनाव जांच का समय",
    motivation:"प्रेरणादायक संदेश", motivation_msg:"आप बहुत अच्छा कर रहे हैं! 🌟",
    new_activity:"नई गतिविधि उपलब्ध", activity_msg:"निर्देशित ध्यान सत्र जोड़ा गया",
    yesterday:"कल", my_reports:"मेरी रिपोर्ट", progress_history:"प्रगति इतिहास",
    my_appointments:"मेरे अपॉइंटमेंट", settings:"सेटिंग्स", logout:"लॉगआउट", ok:"ठीक है"
  },
  gu: {
    welcome_title:"વિદ્યાર્થીઓનું તણાવ<br/><span class='grad'>મૂલ્યાંકન પ્લેટફોર્મ</span>",
    welcome_sub:"સમજો · સંભાળો · મનને સ્વસ્થ કરો",
    google_login:"Google સાથે ચાલુ રાખો", or:"અથવા", start_btn:"મૂલ્યાંકન શરૂ કરો",
    have_account:"પહેલેથી ખાતું છે?", login_link:"લૉગિન / સાઇન અપ",
    create_account:"ખાતું બનાવો", join_us:"Stress Care માં જોડાઓ",
    reg_sub:"આપની માનસિક સ્વાસ્થ્ય યાત્રા અહીંથી શરૂ થાય છે",
    full_name:"પૂરું નામ", email:"ઇમેઇલ સરનામું", college:"કૉલેજ / યુનિવર્સિટી",
    dept:"વિભાગ", password:"પાસવર્ડ", register_btn:"ખાતું બનાવો",
    hello:"નમસ્તે", how_feeling:"આજે તમે કેવું અનુભવો છો?",
    your_stress:"આપનો તણાવ સ્કોર", moderate:"મધ્યમ", score_tip:"દરરોજ નાના પગલાં ભરો 💚",
    assess_now:"મૂલ્યાંકન કરો", my_progress:"મારી પ્રગતિ", counseling:"પરામર્શ", solutions:"ઉકેલો",
    weekly:"સાપ્તાહિક ટ્રેન્ડ", nav_home:"હોમ", nav_assess:"મૂલ્યાંકન", nav_analysis:"વિશ્લેષણ",
    nav_progress:"પ્રગતિ", nav_profile:"પ્રોફાઇલ", assessment:"તણાવ મૂલ્યાંકન",
    assess_intro:"સચોટ પરિણામ માટે પ્રામાણિકપણે જવાબ આપો", submit_assess:"સ્ક્ षमा & વિશ્લેષણ",
    your_result:"આપનું પરિણામ", stress_level:"તણાવ સ્તર",
    res_msg_low:"ઉત્કૃષ્ટ! તમે તણાવ ખૂબ સારી રીતે સંભાળો છો! 🌟",
    res_msg_mod:"તમે ઠીક છો, પણ ચાલો થોડા ક્ષેત્રો પર કામ કરીએ! 💪",
    res_msg_high:"તમને હવે સહાયની જરૂર છે. કૃપા કરી સલાહકારનો સંપર્ક કરો. ❤️",
    stress_analysis:"તણાવ વિશ્લેષણ", assignment:"સોંપણી", sleep:"ઊંઘ",
    social:"સામાજિક", anxiety:"ચિંતા", time_mgmt:"સમય વ્યવ.",
    deep_analysis:"ઊંડું વિશ્લેષણ →", view_solutions:"ઉકેલો જુઓ",
    deep_analysis_title:"ઊંડું તણાવ વિશ્લેષણ",
    qa_title:"અમને તમારા વિશે જણાવો",
    qa_sub:"વિગતવાર તણાવ પ્રોફાઇલ માટે આ પ્રશ્નોના જવાબ આપો",
    qa1:"તમે સરેરાશ કેટલા કલાક ઊંઘો છો?",
    qa1_a:"5 કલાકથી ઓછા 😴", qa1_b:"5–6 કલાક 😪", qa1_c:"7–8 કલાક 😊", qa1_d:"8 કલાકથી વધુ 🌙",
    qa2:"અભ્યાસથી તમે કેટલી વાર ભારભૂત અનુભવો છો?",
    qa2_a:"રોજ 😰", qa2_b:"સ. 3–4 વાર 😟", qa2_c:"અઠ. એ. 🙂", qa2_d:"ભાગ્યે 😄",
    qa3:"શોખ માટે સમય મળે છે?",
    qa3_a:"ક્યારેય નહીં 😔", qa3_b:"ભાગ્યે 😕", qa3_c:"ક્યારેક 😌", qa3_d:"રોજ 😁",
    qa4:"અભ્યાસ અંગે તમે કેવું અનુભવો છો?",
    qa4_a:"ઘણો તણાવ 😫", qa4_b:"થોડો તણાવ 😓", qa4_c:"ઠીક 😐", qa4_d:"આત્મવિશ્વાસી 💪",
    qa5:"પરિવાર અને મિત્રો સાથે સંબંધ કેવો છે?",
    qa5_a:"ઘણો એકલો 😞", qa5_b:"ક્યારેક એકલો 😢", qa5_c:"ઠીક 🙂", qa5_d:"ઘણો સહાય 💛",
    qa6:"શારીરિક તણાવ લક્ષણો અનુભવો છો?",
    qa6_a:"હંમેશા 🤕", qa6_b:"ઘણીવાર 😤", qa6_c:"ક્યારેક 😣", qa6_d:"ભાગ્યે 😎",
    analyse_btn:"મારી તણાવ પ્રોફાઇલ વિશ્લેષણ કરો",
    key_factors:"મુખ્ય તણાવ કારણો", personalized_tips:"વ્યક્તિગત સૂચનો",
    get_solutions:"મારી ઉકેલ યોજના મેળવો",
    solutions_for_you:"આપ માટે ઉકેલો",
    sol_sub:"આપના મૂલ્યાંકન આધારિત વ્યક્તિગત વ્યૂહરચના",
    meditation:"ધ્યાન", meditation_sub:"10 મિ. ધ્યાન ચિંતા 40% ઘટાડે છે",
    exercise:"વ્યાયામ", exercise_sub:"હળવી જોગિંગ અથવા યોગ",
    time_mgmt_sol:"સમય વ્યવસ્થાપન", time_mgmt_sub:"અભ્યાસ માટે પોમોડોરો ટેકનિક",
    better_sleep:"સારી ઊંઘ", sleep_sub:"7–8 કલાકની નિયમિત ઊંઘ",
    social_support:"સામાજિક ટેકો", social_sub:"મિત્રો, પરિવાર અથવા સલાહકાર સાથે વાત કરો",
    hobbies:"શોખ & આરામ", hobbies_sub:"સંગીત, ચિત્ર અથવા રચনાત્મક પ્રવૃત્તિ",
    book_counseling:"પરામર્શ સત્ર બૂક કરો",
    progress_tracking:"પ્રગતિ ટ્રેકિંગ", stress_reduced:"તણાવ ઘટ્યો", goals_met:"લક્ષ્ય પ. ",
    best_week:"શ્રેષ્ઠ અઠ.", stress_trend:"તણાવ ટ્રેન્ડ", habit_tracker:"ટેવ ટ્રેકર",
    counselor_support:"સલાહકાર સહાય", certified:"પ્રમાણિત માનસિક સ્વાસ્થ્ય સલાહકાર",
    book_appt:"એ. બૂક કરો", book_sub:"સુવિધાજનક સ. પર",
    chat:"ચેટ", chat_sub:"તાત્કાલિક ટેક્સ્ટ", video:"વીડિયો", video_sub:"ઓનલાઇન સત્ર",
    emergency:"કટોકટી", emergency_sub:"24/7 સહાય",
    notifications:"સૂચનાઓ", all:"બધી", unread:"ન વાંચેલ",
    daily_tip:"રોજ આરોગ્ય સૂચન", tip_msg:"આજ 5 મિ. શ્વાસ વ્યાયામ",
    assess_reminder:"મૂ. અ. અ.", assess_reminder_msg:"સ. તણાવ ચ. નો સ.",
    motivation:"પ્રેરણા", motivation_msg:"તમે ખૂબ સારું કરી રહ્યા છો! 🌟",
    new_activity:"નવ. પ્ર.", activity_msg:"ધ્ . સ. ઉ.",
    yesterday:"ગઈ. ક.", my_reports:"મારી રિ.", progress_history:"પ્ . ઇ.",
    my_appointments:"મ. એ.", settings:"સ.", logout:"લૉ. આ.", ok:"ઠીક"
  }
};

let currentLang = 'en';

function setLang(lang) {
  currentLang = lang;
  const t = LANGS[lang];
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (t[key] !== undefined) {
      if (el.tagName === 'INPUT') el.placeholder = t[key];
      else el.innerHTML = t[key];
    }
  });
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('active', b.textContent === lang.toUpperCase());
  });
  // Re-render questions in correct language
  buildQuestions();
}

// ===== NAVIGATION =====
function goTo(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const t = document.getElementById(id);
  if (t) { t.classList.add('active'); t.scrollTop = 0; }
}

// ===== GOOGLE LOGIN (SIMULATED) =====
function googleLogin() {
  document.getElementById('dash-name').textContent = 'User';
  document.getElementById('prof-name').textContent = 'Google User';
  document.getElementById('prof-college').textContent = 'Verified via Google';
  document.querySelector('.avatar-sm').textContent = 'G';
  document.querySelector('.p-avatar').textContent = 'G';
  showModal('✅ Signed in with Google successfully!\n\nWelcome to Stress Care.');
  setTimeout(() => { closeModal(); goTo('screen-dashboard'); }, 1800);
}

// ===== REGISTER =====
function registerUser() {
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const college = document.getElementById('reg-college').value.trim();
  if (!name || !email) { showModal('⚠️ Please enter your name and email.'); return; }
  const first = name.split(' ')[0];
  document.getElementById('dash-name').textContent = first;
  document.getElementById('prof-name').textContent = name;
  document.querySelector('.avatar-sm').textContent = first[0].toUpperCase();
  document.querySelector('.p-avatar').textContent = first[0].toUpperCase();
  if (college) document.getElementById('prof-college').textContent = college;
  goTo('screen-dashboard');
}

// ===== ASSESSMENT QUESTIONS =====
const assessQuestions = [
  { key:'q_assign', label:'📚 Assignment Pressure', opts:['Always','Often','Sometimes','Rarely'], scores:[3,2,1,0] },
  { key:'q_sleep', label:'😴 Sleep Quality', opts:['Very Poor','Poor','Fair','Good'], scores:[3,2,1,0] },
  { key:'q_time', label:'⏰ Time Management', opts:['Never','Rarely','Sometimes','Always'], scores:[3,2,1,0] },
  { key:'q_anx', label:'😰 Anxiety Level', opts:['Severe','High','Moderate','Low'], scores:[3,2,1,0] },
  { key:'q_social', label:'👥 Social Pressure', opts:['Always','Often','Sometimes','Rarely'], scores:[3,2,1,0] },
];

function buildQuestions() {
  const c = document.getElementById('questions-container');
  if (!c) return;
  c.innerHTML = '';
  assessQuestions.forEach((q, i) => {
    const div = document.createElement('div');
    div.className = 'q-card';
    div.innerHTML = `<div class="q-label">${q.label}</div>
      <div class="opts-row">
        ${q.opts.map((o,j) => `<button class="opt-btn" onclick="selectOpt(this,'q${i}')" data-score="${q.scores[j]}">${o}</button>`).join('')}
      </div>`;
    c.appendChild(div);
  });
}

function selectOpt(btn, group) {
  btn.closest('.opts-row').querySelectorAll('.opt-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function submitAssessment() {
  const selected = document.querySelectorAll('#questions-container .opt-btn.selected');
  if (selected.length < assessQuestions.length) {
    showModal('⚠️ Please answer all questions before submitting.'); return;
  }
  let total = 0;
  selected.forEach(b => total += parseInt(b.getAttribute('data-score')));
  const maxScore = assessQuestions.length * 3;
  const pct = Math.round((total / maxScore) * 100);
  updateResult(pct);
  goTo('screen-result');
}

function updateResult(pct) {
  const arc = document.getElementById('result-arc');
  const pctEl = document.getElementById('result-pct');
  const badge = document.getElementById('result-badge');
  const msg = document.getElementById('result-msg');
  const emoji = document.getElementById('result-emoji');
  const t = LANGS[currentLang];
  const offset = 314 - (314 * pct / 100);
  if (arc) arc.style.strokeDashoffset = offset;
  if (pctEl) pctEl.textContent = pct + '%';
  if (pct < 35) {
    arc && (arc.style.stroke = '#10b981');
    badge && (badge.textContent = t.res_msg_low ? '✅ Low Stress' : '✅ Low Stress');
    badge && badge.setAttribute('class','res-badge low');
    msg && (msg.textContent = t.res_msg_low);
    emoji && (emoji.textContent = '😊');
  } else if (pct < 65) {
    arc && (arc.style.stroke = '#f59e0b');
    badge && (badge.textContent = '😐 Moderate Stress');
    badge && badge.setAttribute('class','res-badge mod');
    msg && (msg.textContent = t.res_msg_mod);
    emoji && (emoji.textContent = '😐');
  } else {
    arc && (arc.style.stroke = '#ef4444');
    badge && (badge.textContent = '😰 High Stress');
    badge && badge.setAttribute('class','res-badge high');
    msg && (msg.textContent = t.res_msg_high);
    emoji && (emoji.textContent = '😰');
  }
}

// ===== DEEP ANALYSIS =====
const qaAnswers = {};

function selectQA(btn, key, label, score) {
  btn.closest('.qa-options').querySelectorAll('.qa-opt').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  qaAnswers[key] = { label, score };
}

function runDeepAnalysis() {
  const needed = ['sleep','overwhelm','hobby','academic','social','physical'];
  const missing = needed.filter(k => !qaAnswers[k]);
  if (missing.length > 0) {
    showModal('⚠️ Please answer all 6 questions for a complete analysis.'); return;
  }
  let total = 0;
  needed.forEach(k => total += qaAnswers[k].score);
  const max = needed.length * 3;
  const pct = Math.round((total / max) * 100);

  // Update donut
  const arc = document.getElementById('dr-arc');
  const pctText = document.getElementById('dr-pct-text');
  const circumference = 251;
  const offset = circumference - (circumference * pct / 100);
  if (arc) { arc.style.strokeDashoffset = offset; arc.style.stroke = pct < 35 ? '#10b981' : pct < 65 ? '#f59e0b' : '#ef4444'; }
  if (pctText) pctText.textContent = pct + '%';

  // Level badge
  const levelEl = document.getElementById('dr-level');
  const adviceEl = document.getElementById('dr-advice');
  if (pct < 35) {
    levelEl.textContent = '✅ Low Stress'; levelEl.style.cssText = 'background:#d1fae5;color:#065f46;padding:6px 14px;border-radius:12px;font-size:13px;font-weight:700;display:inline-block;margin-bottom:8px';
    adviceEl.textContent = 'You are managing stress excellently! Keep up your healthy habits.';
  } else if (pct < 65) {
    levelEl.textContent = '😐 Moderate Stress'; levelEl.style.cssText = 'background:#fef3c7;color:#92400e;padding:6px 14px;border-radius:12px;font-size:13px;font-weight:700;display:inline-block;margin-bottom:8px';
    adviceEl.textContent = 'You have manageable stress. Focus on sleep and relaxation to improve.';
  } else {
    levelEl.textContent = '😰 High Stress'; levelEl.style.cssText = 'background:#fee2e2;color:#991b1b;padding:6px 14px;border-radius:12px;font-size:13px;font-weight:700;display:inline-block;margin-bottom:8px';
    adviceEl.textContent = 'Your stress level needs attention. Please consider speaking to a counselor.';
  }

  // Factors
  const factorColors = { sleep:'#6c63ff', overwhelm:'#ef4444', hobby:'#f59e0b', academic:'#10b981', social:'#a78bfa', physical:'#ec4899' };
  const factorNames = { sleep:'Sleep Quality', overwhelm:'Study Pressure', hobby:'Work-Life Balance', academic:'Academic Stress', social:'Social Connection', physical:'Physical Symptoms' };
  const factorLevels = [
    { max:0, label:'Low', bg:'#d1fae5', color:'#065f46' },
    { max:1, label:'Moderate', bg:'#fef3c7', color:'#92400e' },
    { max:2, label:'High', bg:'#fee2e2', color:'#991b1b' },
    { max:3, label:'Critical', bg:'#fecaca', color:'#7f1d1d' },
  ];
  const fList = document.getElementById('dr-factors-list');
  fList.innerHTML = '';
  needed.forEach(k => {
    const s = qaAnswers[k].score;
    const fl = factorLevels[s];
    fList.innerHTML += `<div class="factor-item">
      <div class="factor-dot" style="background:${factorColors[k]}"></div>
      <span class="factor-text">${factorNames[k]}</span>
      <span class="factor-level" style="background:${fl.bg};color:${fl.color}">${fl.label}</span>
    </div>`;
  });

  // Tips
  const tips = {
    sleep: ['💤 Better Sleep', 'Set a fixed sleep time. Avoid screens 1 hr before bed.'],
    overwhelm: ['📅 Plan Your Day', 'Break tasks into small steps. Use the Pomodoro method.'],
    hobby: ['🎨 Make Time for You', 'Schedule 30 mins daily for activities you enjoy.'],
    academic: ['📚 Study Smart', 'Set realistic goals. Celebrate small achievements.'],
    social: ['🤝 Connect More', 'Reach out to one friend or family member today.'],
    physical: ['🏃 Move Your Body', 'Even 15 mins of walking reduces physical stress symptoms.'],
  };
  const tList = document.getElementById('dr-tips-list');
  tList.innerHTML = '';
  const highFactors = needed.filter(k => qaAnswers[k].score >= 2);
  const showKeys = highFactors.length > 0 ? highFactors : needed.slice(0,3);
  showKeys.forEach(k => {
    tList.innerHTML += `<div class="tip-item">
      <div class="tip-icon" style="background:#ede9fe;font-size:20px">${tips[k][0].split(' ')[0]}</div>
      <div class="tip-text"><h5>${tips[k][0]}</h5><p>${tips[k][1]}</p></div>
    </div>`;
  });

  document.getElementById('deep-result').classList.remove('hidden');
  document.getElementById('deep-result').scrollIntoView({ behavior:'smooth' });
}

// ===== MODAL =====
function showModal(msg) {
  document.getElementById('modal-msg').textContent = msg;
  document.getElementById('modal').classList.add('show');
}
function closeModal() { document.getElementById('modal').classList.remove('show'); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ===== NOTIFICATION TABS =====
document.querySelectorAll('.ntab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.ntab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ===== INIT =====
buildQuestions();
setLang('en');
