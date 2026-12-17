// Shared initial mock patients and safe localStorage helpers

export const INITIAL_PATIENTS = [
  {
    id: 'PAT-829402',
    name: 'Suresh Kumar',
    age: 52,
    gender: 'Male',
    vitals: { temperature: '98.6', heartRate: '110', systolic: '145', diastolic: '95' },
    symptoms: 'Patient is experiencing severe compressing chest pain that radiates to the left arm and neck. Shortness of breath is present.',
    triageResult: {
      triageColor: 'RED',
      conditionPossibilities: {
        en: 'High suspicion of Acute Coronary Syndrome (Myocardial Infarction / Heart Attack).',
        hi: 'तीव्र कोरोनरी सिंड्रोम (दिल का दौरा / हार्ट अटैक) की उच्च आशंका।',
        te: 'అక్యూట్ కొరోనరీ సిండ్రోమ్ (గుండెపోటు) వచ్చే అధిక అవకాశం ఉంది.'
      },
      firstAidInstructions: {
        en: [
          'Keep patient calm, absolutely sitting or resting.',
          'Do not let them walk or climb stairs.',
          'If not allergic, chew an aspirin tablet immediately.',
          'Prepare for immediate transfer to tertiary cardiac care center.'
        ],
        hi: [
          'मरीज को शांत रखें, आराम से बैठाएं या लिटाएं।',
          'उन्हें चलने या सीढ़ियां चढ़ने न दें।',
          'यदि एलर्जी न हो तो तुरंत एक एस्पिरिन की गोली चबाने के लिए दें।',
          'नजदीकी हृदय रोग अस्पताल में तुरंत स्थानांतरित करने की तैयारी करें।'
        ],
        te: [
          'రోగిని ప్రశాంతంగా కూర్చోబెట్టండి లేదా విశ్రాంతి తీసుకోనివ్వండి.',
          'వారిని నడవనివ్వవద్దు లేదా మెట్లు ఎక్కనివ్వవద్దు.',
          'అలర్జీ లేకపోతే, వెంటనే ఒక ఆస్పిరిన్ టాబ్లెట్ నమలడానికి ఇవ్వండి.',
          'తక్షణమే గుండె చికిత్స కేంద్రానికి తరలించడానికి ఏర్పాట్లు చేయండి.'
        ]
      },
      redFlags: {
        en: ['Loss of consciousness', 'Gasping for breath', 'Profuse sweating & cold skin'],
        hi: ['बेहोशी आना', 'सांस के लिए हांफना', 'अत्यधिक पसीना और ठंडी त्वचा'],
        te: ['స్పృహ కోల్పోవడం', 'శ్వాస కోసం కొట్టుకోవడం', 'విపరీతమైన చెమట మరియు చల్లని చర్మం']
      },
      translatedSummary: {
        en: 'RED Status: Emergency cardiac chest pain. Urgent intervention required.',
        hi: 'गंभीर स्थिति (RED): दिल का दौरा पड़ने की आशंका। मरीज को तुरंत आपातकालीन चिकित्सा सहायता प्रदान करें।',
        te: 'తీవ్రమైన పరిస్థితి (RED): గుండెపోటు అనుమానం. రోగిని వెంటనే అత్యవసర చికిత్సకు తరలించండి.'
      }
    },
    date: '2026-07-16',
    syncStatus: 'synced'
  },
  {
    id: 'PAT-205938',
    name: 'Meena Patel',
    age: 28,
    gender: 'Female',
    vitals: { temperature: '103.2', heartRate: '105', systolic: '115', diastolic: '75' },
    symptoms: 'Patient has a high fever of 103.2 F, severe throbbing headache, and complains of a stiff neck when looking down.',
    triageResult: {
      triageColor: 'RED',
      conditionPossibilities: {
        en: 'High risk of acute meningitis or central nervous system infection.',
        hi: 'तीव्र दिमागी बुखार (मेनिन्जाइटिस) या केंद्रीय तंत्रिका तंत्र के संक्रमण का उच्च जोखिम।',
        te: 'తీవ్రమైన మెనింజైటిస్ లేదా కేంద్ర నాడీ వ్యవస్థ ఇన్‌ఫెక్షన్ వచ్చే అధిక ప్రమాదం ఉంది.'
      },
      firstAidInstructions: {
        en: [
          'Place cold damp cloths on forehead to reduce fever.',
          'Keep in a quiet, dark room to minimize photophobia.',
          'Keep hydrated with small sips of water.',
          'Administer antipyretic (paracetamol) if allowed.'
        ],
        hi: [
          'बुखार कम करने के लिए माथे पर ठंडे गीले कपड़े की पट्टी रखें।',
          'रोशनी से परेशानी कम करने के लिए शांत और कम रोशनी वाले कमरे में रखें।',
          'थोड़े-थोड़े घूंट में पानी पिलाकर हाइड्रेटेड रखें।',
          'अनुमति होने पर बुखार की दवा (पैरासिटामोल) दें।'
        ],
        te: [
          'జ్వరం తగ్గించడానికి నుదుటిపై చల్లని తడి బట్ట ఉంచండి.',
          'వెలుతురు అసౌకర్యాన్ని తగ్గించడానికి ప్రశాంతమైన, చీకటి గదిలో ఉంచండి.',
          'కొద్దికొద్దిగా నీరు త్రాగిస్తూ హైడ్రేటెడ్‌గా ఉంచండి.',
          'అనుమతి ఉంటే జ్వరం తగ్గించే మందు (పారాసిటమాల్) ఇవ్వండి.'
        ]
      },
      redFlags: {
        en: ['Altered mental state or confusion', 'Seizure onset', 'Purple body spots'],
        hi: ['मानसिक स्थिति में बदलाव या भ्रम', 'दौरे पड़ना', 'शरीर पर बैंगनी धब्बे'],
        te: ['మానసిక స్థితిలో మార్పు లేదా గందరగోళం', 'ఫిట్స్ రావడం', 'శరీరంపై ఊదా రంగు మచ్చలు']
      },
      translatedSummary: {
        en: 'RED Status: Stiff neck + high fever suggests meningitis risk. Immediate physician consult.',
        hi: 'गंभीर स्थिति (RED): गर्दन में अकड़न और तेज बुखार दिमागी बुखार (meningitis) का संकेत हो सकता है। तुरंत अस्पताल ले जाएं।',
        te: 'తీవ్రమైన పరిస్థితి (RED): మెడ బిగుతుగా ఉండటం మరియు అధిక జ్వరం మెనింజైటిస్‌ను సూచించవచ్చు. వెంటనే ఆసుపత్రికి తరలించండి.'
      }
    },
    date: '2026-07-17',
    syncStatus: 'pending'
  },
  {
    id: 'PAT-495029',
    name: 'Raju Prasad',
    age: 4,
    gender: 'Male',
    vitals: { temperature: '101.8', heartRate: '115', systolic: '95', diastolic: '60' },
    symptoms: 'Child is running a high fever, is vomiting everything he eats or drinks, and shows signs of extreme weakness and dry mouth.',
    triageResult: {
      triageColor: 'ORANGE',
      conditionPossibilities: {
        en: 'Severe dehydration due to acute gastroenteritis/fever. High risk in pediatric patient.',
        hi: 'तीव्र गैस्ट्रोएंटेराइटिस/बुखार के कारण गंभीर निर्जलीकरण। छोटे बच्चे में उच्च जोखिम।',
        te: 'తీవ్రమైన గ్యాస్ట్రోఎంటెరిటిస్/జ్వరం కారణంగా తీవ్ర నిర్జలీకరణం. చిన్న పిల్లలలో అధిక ప్రమాదం.'
      },
      firstAidInstructions: {
        en: [
          'Attempt small, frequent sips of ORS (Oral Rehydration Salts).',
          'Use paracetamol syrup for fever control.',
          'Keep child cool by sponge bath.',
          'Do not force solid foods.'
        ],
        hi: [
          'थोड़े-थोड़े घूंट में बार-बार ओआरएस (ORS) पिलाने का प्रयास करें।',
          'बुखार नियंत्रण के लिए पैरासिटामोल सिरप का उपयोग करें।',
          'गीले स्पंज से पोंछकर बच्चे को ठंडा रखें।',
          'ठोस भोजन के लिए जबरदस्ती न करें।'
        ],
        te: [
          'కొద్దికొద్దిగా, తరచుగా ORS ద్రావణం త్రాగించడానికి ప్రయత్నించండి.',
          'జ్వరం నియంత్రణ కోసం పారాసిటమాల్ సిరప్ వాడండి.',
          'తడి బట్టతో తుడిచి బిడ్డను చల్లగా ఉంచండి.',
          'ఘన ఆహారం కోసం బలవంతం చేయవద్దు.'
        ]
      },
      redFlags: {
        en: ['Sunken eyes', 'Inability to drink or nurse', 'Extreme lethargy or unconsciousness'],
        hi: ['धंसी हुई आंखें', 'पीने या स्तनपान में असमर्थता', 'अत्यधिक सुस्ती या बेहोशी'],
        te: ['కళ్ళు లోతుకు పోవడం', 'త్రాగలేకపోవడం', 'విపరీతమైన నీరసం లేదా స్పృహ కోల్పోవడం']
      },
      translatedSummary: {
        en: 'ORANGE Status: High fever and vomiting in child with dehydration signs. Early triage needed.',
        hi: 'अति गंभीर (ORANGE): बच्चे में बुखार और लगातार उल्टी होना निर्जलीकरण (dehydration) का खतरा है। त्वरित उपचार दें।',
        te: 'తీవ్రత (ORANGE): పిల్లల్లో జ్వరం మరియు నిరంతర వాంతులు నిర్జలీకరణ ప్రమాదాన్ని పెంచుతాయి. త్వరగా డాక్టర్‌ని సంప్రదించండి.'
      }
    },
    date: '2026-07-15',
    syncStatus: 'synced'
  },
  {
    id: 'PAT-104928',
    name: 'Geeta Bai',
    age: 60,
    gender: 'Female',
    vitals: { temperature: '98.8', heartRate: '76', systolic: '120', diastolic: '80' },
    symptoms: 'Patient has a mild cough, runny nose, and throat irritation for 2 days. No breathing difficulties, no fever.',
    triageResult: {
      triageColor: 'GREEN',
      conditionPossibilities: {
        en: 'Common cold / mild upper respiratory tract irritation.',
        hi: 'सामान्य सर्दी-जुकाम / हल्की ऊपरी श्वसन नली में जलन।',
        te: 'సాధారణ జలుబు / తేలికపాటి ఎగువ శ్వాసకోశ ఇరిటేషన్.'
      },
      firstAidInstructions: {
        en: [
          'Recommend warm saltwater gargles 3-4 times a day.',
          'Advise absolute rest and drinking warm fluids (herbal teas, warm water).',
          'Monitor temperature and breathing.'
        ],
        hi: [
          'दिन में 3-4 बार गुनगुने नमक के पानी से गरारे करने की सलाह दें।',
          'पर्याप्त आराम और गुनगुने तरल पदार्थ (काढ़ा, गुनगुना पानी) पीने को कहें।',
          'तापमान और सांस लेने की स्थिति पर नजर रखें।'
        ],
        te: [
          'రోజుకు 3-4 సార్లు గోరువెచ్చని ఉప్పు నీటితో పుక్కిలించమని సలహా ఇవ్వండి.',
          'పూర్తి విశ్రాంతి మరియు వెచ్చని ద్రవాలు (గోరువెచ్చని నీరు, హెర్బల్ టీ) త్రాగమని చెప్పండి.',
          'ఉష్ణోగ్రత మరియు శ్వాసను గమనించండి.'
        ]
      },
      redFlags: {
        en: ['Development of chest pain', 'Breathing difficulty', 'Fever develops above 101F'],
        hi: ['छाती में दर्द होना', 'सांस लेने में तकलीफ', 'बुखार 101°F से ऊपर जाना'],
        te: ['ఛాతీ నొప్పి రావడం', 'శ్వాస తీసుకోవడంలో ఇబ్బంది', 'జ్వరం 101°F కంటే ఎక్కువ పెరగడం']
      },
      translatedSummary: {
        en: 'GREEN Status: Mild cold/respiratory symptoms. Stable home-care management.',
        hi: 'सामान्य (GREEN): हल्का सर्दी-जुकाम। मरीज स्थिर है, आराम करें और गुनगुना पानी पिएं।',
        te: 'సాధారణం (GREEN): తేలికపాటి జలుబు. విశ్రాంతి తీసుకోండి మరియు వేడి నీరు తాగండి.'
      }
    },
    date: '2026-07-17',
    syncStatus: 'synced'
  }
];

export const getStoredPatients = () => {
  try {
    const raw = localStorage.getItem('asha_patients');
    if (!raw) {
      localStorage.setItem('asha_patients', JSON.stringify(INITIAL_PATIENTS));
      return INITIAL_PATIENTS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      localStorage.setItem('asha_patients', JSON.stringify(INITIAL_PATIENTS));
      return INITIAL_PATIENTS;
    }
    return parsed;
  } catch {
    localStorage.setItem('asha_patients', JSON.stringify(INITIAL_PATIENTS));
    return INITIAL_PATIENTS;
  }
};

export const saveStoredPatients = (patients) => {
  localStorage.setItem('asha_patients', JSON.stringify(patients));
};
