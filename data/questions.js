/* =====================================================================
 * GMDC QUIZ BILINGUAL QUESTION BANK (English + ગુજરાતી)
 * ---------------------------------------------------------------------
 * HOW TO CHANGE A QUESTION OR ANSWER:
 *   • English fields:   category, text, options [A, B, C, D], fact
 *   • Gujarati fields:  category_gu, text_gu, options_gu [A, B, C, D], fact_gu
 *   • Set `answer` to the index of the RIGHT option (shared for both):
 *        0 = Option A (1st option)
 *        1 = Option B (2nd option)
 *        2 = Option C (3rd option)
 *        3 = Option D (4th option)
 *   • Save this file and refresh index.html!
 * ===================================================================== */

window.GMDC_QUESTIONS = {
  primary: [
    {
      id: 'q1',
      category: 'Corporate Heritage',
      category_gu: 'કોર્પોરેટ વારસો',
      text: 'In which year was Gujarat Mineral Development Corporation Ltd. (GMDC) established by the Government of Gujarat?',
      text_gu: 'ગુજરાત સરકાર દ્વારા ગુજરાત મિનરલ ડેવલપમેન્ટ કોર્પોરેશન લિ. (GMDC) ની સ્થાપના કયા વર્ષમાં થઈ હતી?',
      options: ['1956', '1963', '1971', '1980'],
      options_gu: ['૧૯૫૬', '૧૯૬૩', '૧૯૭૧', '૧૯૮૦'],
      answer: 1, // B -> 1963
      fact: 'Incorporated on May 15, 1963, GMDC has spent over six decades fueling India’s industrial and mineral growth.',
      fact_gu: '૧૫ મે ૧૯૬૩ ના રોજ સ્થપાયેલ GMDC છ દાયકાથી વધુ સમયથી ભારતના ઔદ્યોગિક અને ખનિજ વિકાસને ગતિ આપી રહ્યું છે.'
    },
    {
      id: 'q2',
      category: 'Headquarters',
      category_gu: 'મુખ્ય મથક',
      text: 'Where is GMDC’s registered corporate headquarters, “Khanij Bhavan”, located?',
      text_gu: 'GMDC નું રજિસ્ટર્ડ મુખ્ય મથક “ખનિજ ભવન” ક્યાં આવેલું છે?',
      options: ['Sector 11, Gandhinagar', 'Bhuj, Kutch', 'Vastrapur, Ahmedabad', 'Alkapuri, Vadodara'],
      options_gu: ['સેક્ટર ૧૧, ગાંધીનગર', 'ભુજ, કચ્છ', 'વસ્ત્રાપુર, અમદાવાદ', 'અલકાપુરી, વડોદરા'],
      answer: 2, // C -> Vastrapur, Ahmedabad
      fact: 'Khanij Bhavan stands on 132 Ft. Ring Road near Gujarat University Ground in Vastrapur, Ahmedabad – 380052.',
      fact_gu: 'ખનિજ ભવન ૧૩૨ ફૂટ રિંગ રોડ, ગુજરાત યુનિવર્સિટી ગ્રાઉન્ડ પાસે, વસ્ત્રાપુર, અમદાવાદ – ૩૮૦૦૫૨ ખાતે આવેલું છે.'
    },
    {
      id: 'q3',
      category: 'Core Minerals',
      category_gu: 'મુખ્ય ખનિજો',
      text: 'Which energy mineral forms the core of GMDC’s operations, making it India’s largest merchant seller of this fuel?',
      text_gu: 'કયું ઊર્જા ખનિજ GMDC ની કામગીરીનો મુખ્ય આધાર છે, જે તેને ભારતનું સૌથી મોટું મર્ચન્ટ વિક્રેતા બનાવે છે?',
      options: ['Lignite', 'Anthracite Coal', 'Natural Gas', 'Oil Shale'],
      options_gu: ['લિગ્નાઇટ', 'એન્થ્રેસાઇટ કોલસો', 'કુદરતી ગેસ', 'ઓઇલ શેલ'],
      answer: 0, // A -> Lignite
      fact: 'GMDC is India’s largest merchant seller and second-largest producer of lignite, serving roughly 1,500 industrial customers.',
      fact_gu: 'GMDC ભારતનું સૌથી મોટું મર્ચન્ટ લિગ્નાઇટ વિક્રેતા અને બીજું સૌથી મોટું ઉત્પાદક છે, જે લગભગ ૧,૫૦૦ ઔદ્યોગિક ગ્રાહકોને સેવા આપે છે.'
    },
    {
      id: 'q4',
      category: 'Industrial Minerals',
      category_gu: 'ઔદ્યોગિક ખનિજો',
      text: 'GMDC’s Ambadungar mine and Kadipani plant in Chhota Udepur are India’s only major domestic source of which mineral?',
      text_gu: 'છોટા ઉદેપુર સ્થિત GMDC ની અંબાડુંગર ખાણ અને કડીપાણી પ્લાન્ટ કયા ખનિજનો ભારતનો એકમાત્ર મોટો સ્થાનિક સ્ત્રોત છે?',
      options: ['Silica Sand', 'Bentonite', 'Fluorspar', 'Ball Clay'],
      options_gu: ['સિલિકા સેન્ડ', 'બેન્ટોનાઇટ', 'ફ્લોરસ્પાર', 'બોલ ક્લે'],
      answer: 2, // C -> Fluorspar
      fact: 'Ambadungar holds 11.6 million tonnes of fluorspar (fluorite), essential for hydrofluoric acid, refrigerants, steel flux, and aluminium.',
      fact_gu: 'અંબાડુંગરમાં ૧૧.૬ મિલિયન ટન ફ્લોરસ્પાર (ફ્લોરાઇટ)નો ભંડાર છે, જે હાઇડ્રોફ્લોરિક એસિડ, રેફ્રિજરન્ટ્સ, સ્ટીલ અને એલ્યુમિનિયમ માટે મહત્વપૂર્ણ છે.'
    },
    {
      id: 'q5',
      category: 'Thermal Power',
      category_gu: 'થર્મલ પાવર',
      text: 'What is the installed power capacity of GMDC’s lignite-based Akrimota Thermal Power Station (ATPS) at Nanichher, Kutch?',
      text_gu: 'નાનીછેર, કચ્છ ખાતે GMDC ના લિગ્નાઇટ આધારિત અક્રીમોટા થર્મલ પાવર સ્ટેશન (ATPS) ની સ્થાપિત ક્ષમતા કેટલી છે?',
      options: ['125 MW', '250 MW', '400 MW', '500 MW'],
      options_gu: ['૧૨૫ MW', '૨૫૦ MW', '૪૦૦ MW', '૫૦૦ MW'],
      answer: 1, // B -> 250 MW
      fact: 'ATPS consists of two 125 MW units (250 MW total) in Lakhpat Taluka, Kutch, undergoing the strategic “Project Disha” turnaround.',
      fact_gu: 'ATPS કચ્છના લખપત તાલુકામાં ૧૨૫ MW ના બે યુનિટ (કુલ ૨૫૦ MW) ધરાવે છે, જે “પ્રોજેક્ટ દિશા” હેઠળ અપગ્રેડ થઈ રહ્યું છે.'
    },
    {
      id: 'q6',
      category: 'Renewable Energy',
      category_gu: 'પુનઃપ્રાપ્ય ઊર્જા',
      text: 'Alongside thermal power, approximately how much Wind and Solar renewable capacity does GMDC operate across Gujarat?',
      text_gu: 'થર્મલ પાવર ઉપરાંત GMDC ગુજરાતમાં અંદાજે કેટલી પવન (Wind) અને સૌર (Solar) ઊર્જા ક્ષમતા ચલાવે છે?',
      options: ['55 MW', '110 MW', '206 MW', '350 MW'],
      options_gu: ['૫૫ MW', '૧૧૦ MW', '૨૦૬ MW', '૩૫૦ MW'],
      answer: 2, // C -> 206 MW
      fact: 'GMDC operates 200.9 MW of wind farms and a 5 MW solar plant (~205.9 MW total), bringing total installed power capacity to ~456 MW.',
      fact_gu: 'GMDC ૨૦૦.૯ MW વિન્ડ ફાર્મ અને ૫ MW સોલર પ્લાન્ટ (કુલ ~૨૦૫.૯ MW) ચલાવે છે, જેનાથી કુલ ઊર્જા ક્ષમતા ~૪૫૬ MW થાય છે.'
    },
    {
      id: 'q7',
      category: 'Bauxite & Non-Fuel',
      category_gu: 'બોક્સાઇટ અને અન્ય ખનિજો',
      text: 'Which group of mines in Kutch anchors GMDC’s largest non-lignite revenue mineral, Bauxite?',
      text_gu: 'કચ્છમાં કયો ખાણ સમૂહ GMDC ના સૌથી મોટા નોન-લિગ્નાઇટ ખનિજ બોક્સાઇટનો આધાર છે?',
      options: ['Gadhsisa group', 'Shivrajpur group', 'Tadkeshwar group', 'Rajpardi group'],
      options_gu: ['ગઢશીશા સમૂહ', 'શિવરાજપુર સમૂહ', 'તડકેશ્વર સમૂહ', 'રાજપારડી સમૂહ'],
      answer: 0, // A -> Gadhsisa group
      fact: 'Together with Mevasa (Devbhumi Dwarka), the Gadhsisa group supplies 8 tailored bauxite grades to aluminium and cement industries.',
      fact_gu: 'મેવાસા (દેવભૂમિ દ્વારકા) સાથે ગઢશીશા ખાણ સમૂહ એલ્યુમિનિયમ અને સિમેન્ટ ઉદ્યોગોને ૮ વિશિષ્ટ ગ્રેડનું બોક્સાઇટ પૂરું પાડે છે.'
    },
    {
      id: 'q8',
      category: 'Critical Minerals',
      category_gu: 'ક્રિટિકલ મિનરલ્સ',
      text: 'At which location in Banaskantha district is GMDC developing an underground polymetallic Copper project?',
      text_gu: 'બનાસકાંઠા જિલ્લામાં કયા સ્થળે GMDC ભૂગર્ભ પોલિમેટાલિક કોપર (તાંબા) પ્રોજેક્ટ વિકસાવી રહ્યું છે?',
      options: ['Kadipani', 'Umarsar', 'Ambaji', 'Bhavnagar'],
      options_gu: ['કડીપાણી', 'ઉમરસર', 'અંબાજી', 'ભાવનગર'],
      answer: 2, // C -> Ambaji
      fact: 'The Ambaji Copper Project spans ~184 hectares with around 7.3 million tonnes of copper, lead, zinc, and trace silver reserves.',
      fact_gu: 'અંબાજી કોપર પ્રોજેક્ટ ~૧૮૪ હેક્ટરમાં ફેલાયેલો છે, જેમાં અંદાજે ૭.૩ મિલિયન ટન તાંબુ, સીસું, જસત અને ચાંદીના ભંડારો છે.'
    },
    {
      id: 'q9',
      category: 'Safety & Research',
      category_gu: 'સલામતી અને સંશોધન',
      text: 'What is the name of the mining safety, automation, and innovation institute promoted by GMDC at Dev Dholera?',
      text_gu: 'દેવ ધોલેરા ખાતે GMDC દ્વારા સ્થપાયેલ માઇનિંગ સેફ્ટી, ઓટોમેશન અને ઇનોવેશન સંસ્થાનું નામ શું છે?',
      options: ['G-SAFE', 'iCEM', 'M-CORE', 'K-MINE'],
      options_gu: ['G-SAFE', 'iCEM', 'M-CORE', 'K-MINE'],
      answer: 1, // B -> iCEM
      fact: 'iCEM (International Centre of Excellence in Mining Safety & Automation) partners globally with Monash University and the University of Cambridge.',
      fact_gu: 'iCEM (ઇન્ટરનેશનલ સેન્ટર ઓફ એક્સેલન્સ ઇન માઇનિંગ સેફ્ટી એન્ડ ઓટોમેશન) મોનાશ યુનિવર્સિટી અને કેમ્બ્રિજ યુનિવર્સિટી સાથે સહયોગ કરે છે.'
    },
    {
      id: 'q10',
      category: 'VGGS 2027 • Critical Minerals',
      category_gu: 'VGGS 2027 • ક્રિટિકલ મિનરલ્સ',
      text: 'Featured as an official VGGS 2027 Emerging Sector alongside EVs, Semiconductors, and Green Energy, which GMDC project in Chhota Udepur anchors Gujarat’s critical mineral strategy?',
      text_gu: 'EVs, સેમિકન્ડક્ટર્સ અને ગ્રીન એનર્જીની સાથે VGGS 2027 ના સત્તાવાર ઉભરતા ક્ષેત્ર તરીકે સામેલ, છોટા ઉદેપુરમાં GMDC નો કયો પ્રોજેક્ટ ગુજરાતની ક્રિટિકલ મિનરલ વ્યૂહરચનાનો મુખ્ય આધાર છે?',
      options: ['Ambaji Copper Project', 'Ambadungar Rare Earth Elements (REE) Project', 'Gadhsisa Bauxite Project', 'Tadkeshwar Lignite Project'],
      options_gu: ['અંબાજી કોપર પ્રોજેક્ટ', 'અંબાડુંગર રેર અર્થ એલિમેન્ટ્સ (REE) પ્રોજેક્ટ', 'ગઢશીશા બોક્સાઇટ પ્રોજેક્ટ', 'તડકેશ્વર લિગ્નાઇટ પ્રોજેક્ટ'],
      answer: 1, // B -> Ambadungar Rare Earth Elements (REE) Project
      fact: 'Critical Minerals is one of VGGS 2027’s official Emerging Sectors alongside Electric Vehicles, Semiconductors, and Green Energy. GMDC anchors this strategy through its Ambadungar REE project in Chhota Udepur and downstream rare-earth oxide processing initiatives.',
      fact_gu: 'ક્રિટિકલ મિનરલ્સ એ ઇલેક્ટ્રિક વ્હીકલ્સ, સેમિકન્ડક્ટર્સ અને ગ્રીન એનર્જી સાથે VGGS 2027 નું સત્તાવાર ઉભરતું ક્ષેત્ર છે. GMDC છોટા ઉદેપુરના અંબાડુંગર REE પ્રોજેક્ટ અને ડાઉનસ્ટ્રીમ રેર-અર્થ ઓક્સાઇડ પ્રોસેસિંગ દ્વારા રાજ્યની આ વ્યૂહરચનાને આગળ ધપાવે છે.'
    }
  ],

  backup: [
    {
      id: 'b1',
      category: 'Industrial Minerals',
      category_gu: 'ઔદ્યોગિક ખનિજો',
      text: 'Besides Bentonite and Ball Clay, GMDC mines Silica Sand in Gujarat. Which industry primarily relies on Silica Sand?',
      text_gu: 'બેન્ટોનાઇટ અને બોલ ક્લે ઉપરાંત GMDC ગુજરાતમાં સિલિકા સેન્ડનું ખનન કરે છે. કયો ઉદ્યોગ મુખ્યત્વે સિલિકા સેન્ડ પર આધારિત છે?',
      options: ['Glass manufacturing', 'Petroleum refining', 'Paper bleaching', 'Edible oil refining'],
      options_gu: ['કાચ (Glass) ઉત્પાદન', 'પેટ્રોલિયમ રિફાઇનિંગ', 'કાગળ બ્લીચિંગ', 'ખાદ્ય તેલ રિફાઇનિંગ'],
      answer: 0,
      fact: 'Silica sand is vital for glassmaking and foundries; GMDC’s ball clay powers ceramics and bentonite serves industrial drilling fluids.',
      fact_gu: 'સિલિકા સેન્ડ કાચ બનાવવા અને ફાઉન્ડ્રી માટે મહત્વપૂર્ણ છે; બોલ ક્લે સિરામિક્સમાં અને બેન્ટોનાઇટ ડ્રિલિંગમાં ઉપયોગી છે.'
    },
    {
      id: 'b2',
      category: 'Rare Earth Elements',
      category_gu: 'રેર અર્થ એલિમેન્ટ્સ',
      text: 'With which premier UK university did GMDC partner in June 2026 to launch a Rare Earth Supply Chain Observatory at iCEM?',
      text_gu: 'જૂન ૨૦૨૬ માં iCEM ખાતે રેર અર્થ સપ્લાય ચેઇન ઓબ્ઝર્વેટરી શરૂ કરવા GMDC એ કઈ પ્રતિષ્ઠિત UK યુનિવર્સિટી સાથે ભાગીદારી કરી?',
      options: ['University of Oxford', 'Imperial College London', 'University of Cambridge', 'University of Edinburgh'],
      options_gu: ['ઓક્સફર્ડ યુનિવર્સિટી', 'ઇમ્પીરીયલ કોલેજ લંડન', 'કેમ્બ્રિજ યુનિવર્સિટી', 'એડિનબર્ગ યુનિવર્સિટી'],
      answer: 2,
      fact: 'The £600,000 two-year GMDC–Cambridge initiative builds AI-enabled tracking across the “mine-to-magnet” rare earth supply chain.',
      fact_gu: '£600,000 ની આ બે-વર્ષીય GMDC–કેમ્બ્રિજ ભાગીદારી “માઇન-ટુ-મેગ્નેટ” રેર અર્થ સપ્લાય ચેઇન માટે AI ટ્રેકિંગ વિકસાવે છે.'
    },
    {
      id: 'b3',
      category: 'Limestone & Kutch',
      category_gu: 'લાઇમસ્ટોન અને કચ્છ',
      text: 'With which cement company did GMDC sign a 40-year limestone supply agreement from Western Kutch’s Lakhpat-Punrajpur mine?',
      text_gu: 'પશ્ચિમ કચ્છની લખપત-પુનરાજપુર ખાણમાંથી ૪૦ વર્ષના લાઇમસ્ટોન સપ્લાય માટે GMDC એ કઈ સિમેન્ટ કંપની સાથે કરાર કર્યા?',
      options: ['JK Cement', 'Dalmia Bharat', 'Shree Cement', 'ACC Limited'],
      options_gu: ['JK સિમેન્ટ', 'દાલમિયા ભારત', 'શ્રી સિમેન્ટ', 'ACC લિમિટેડ'],
      answer: 0,
      fact: 'Holding over 2.5 billion tonnes of cement-grade limestone in Kutch, GMDC signed a 40-year agreement with JK Cement.',
      fact_gu: 'કચ્છમાં ૨.૫ બિલિયન ટનથી વધુ સિમેન્ટ-ગ્રેડ લાઇમસ્ટોન ભંડાર ધરાવતાં GMDC એ JK સિમેન્ટ સાથે ૪૦ વર્ષનો કરાર કર્યો છે.'
    },
    {
      id: 'b4',
      category: 'Sustainability & CSR',
      category_gu: 'પર્યાવરણ અને CSR',
      text: 'Which fast-growing fodder grass does GMDC cultivate on reclaimed mining land and distribute free in Banni and Lakhpat?',
      text_gu: 'પુનઃપ્રાપ્ત ખાણની જમીન પર GMDC કયું ઝડપથી વધતું ઘાસ ઉગાડી બન્ની અને લખપત વિસ્તારમાં વિનામૂલ્યે વહેંચે છે?',
      options: ['Elephant Reed', 'Napier grass', 'Alfalfa clover', 'Timothy hay'],
      options_gu: ['એલિફન્ટ રીડ', 'નેપિયર ઘાસ', 'આલ્ફાલ્ફા ક્લોવર', 'ટિમોથી હે'],
      answer: 1,
      fact: 'GMDC leads ecological reclamation with afforestation, biochar, Jeevamrut soil care, and Napier grass fodder supporting local communities.',
      fact_gu: 'GMDC વનીકરણ, બાયોચાર, જીવામૃત અને નેપિયર ઘાસના વાવેતર દ્વારા સ્થાનિક પશુપાલક સમુદાયોને સહાય કરે છે.'
    },
    {
      id: 'b5',
      category: 'Manganese Revival',
      category_gu: 'મેંગેનીઝ પુનરુત્થાન',
      text: 'At which historic Gujarat site has GMDC restarted operations to recover low-grade manganese from decade-old dumps?',
      text_gu: 'જૂના ઢગલાઓમાંથી લો-ગ્રેડ મેંગેનીઝ મેળવવા GMDC એ ગુજરાતના કયા ઐતિહાસિક સ્થળે કામગીરી ફરી શરૂ કરી છે?',
      options: ['Umarsar', 'Shivrajpur', 'Mata-no-Madh', 'Tadkeshwar'],
      options_gu: ['ઉમરસર', 'શિવરાજપુર', 'માતા-નો-મઢ', 'તડકેશ્વર'],
      answer: 1,
      fact: 'Alongside reviving Shivrajpur dumps, GMDC signed an MoU with MOIL to develop manganese-bearing areas in the Pani region.',
      fact_gu: 'શિવરાજપુરની સાથે GMDC એ પાણી વિસ્તારમાં મેંગેનીઝ વિકાસ માટે MOIL સાથે MoU કર્યા છે.'
    },
    {
      id: 'b6',
      category: 'Future Ventures',
      category_gu: 'ભવિષ્યના પ્રોજેક્ટ્સ',
      text: 'Which flagship GMDC coal block in Odisha holds over 1 billion tonnes of geological resources (alongside Burapahar, studied for UCG)?',
      text_gu: 'ઓડિશામાં GMDC નો કયો મુખ્ય કોલ બ્લોક ૧ બિલિયન ટનથી વધુ ભંડાર ધરાવે છે (બુરાપહારમાં UCG અભ્યાસ ચાલુ છે)?',
      options: ['Panandhro West', 'Lakhpat East', 'Baitarni West', 'Shivrajpur South'],
      options_gu: ['પાનાન્ધ્રો વેસ્ટ', 'લખપત ઈસ્ટ', 'બૈતરણી વેસ્ટ', 'શિવરાજપુર સાઉથ'],
      answer: 2,
      fact: 'Baitarni West (~1.1B tonnes resources, 15 MTPA planned peak) and Burapahar (Underground Coal Gasification studies) strengthen national energy security.',
      fact_gu: 'બૈતરણી વેસ્ટ (~૧.૧ બિલિયન ટન ભંડાર, ૧૫ MTPA ક્ષમતા) અને બુરાપહાર (અંડરગ્રાઉન્ડ કોલ ગેસિફિકેશન) દેશની ઊર્જા સુરક્ષા મજબૂત બનાવે છે.'
    },
    {
      id: 'b7',
      category: 'VGGS 2027 • Emerging Sectors',
      category_gu: 'VGGS 2027 • ઉભરતા ક્ષેત્રો',
      text: 'At VGGS 2027, Critical Minerals is featured as an official Emerging Sector alongside Electric Vehicles, Semiconductors, and which other sector?',
      text_gu: 'VGGS 2027 માં ક્રિટિકલ મિનરલ્સ એ ઇલેક્ટ્રિક વ્હીકલ્સ, સેમિકન્ડક્ટર્સ અને અન્ય કયા ક્ષેત્ર સાથે સત્તાવાર ઉભરતું ક્ષેત્ર છે?',
      options: ['Green Energy', 'Textile Spinning', 'Shipbreaking', 'Paper Manufacturing'],
      options_gu: ['ગ્રીન એનર્જી', 'ટેક્સટાઇલ સ્પિનિંગ', 'શિપબ્રેકિંગ', 'કાગળ ઉત્પાદન'],
      answer: 0,
      fact: 'VGGS 2027 spotlights Critical Minerals alongside Electric Vehicles, Semiconductors, and Green Energy — enabled by GMDC’s Ambadungar REE and downstream rare-earth oxide processing initiatives.',
      fact_gu: 'VGGS 2027 માં ક્રિટિકલ મિનરલ્સને EVs, સેમિકન્ડક્ટર્સ અને ગ્રીન એનર્જી સાથે વિશેષ મહત્વ આપવામાં આવ્યું છે — જે GMDC ના અંબાડુંગર REE પ્રોજેક્ટથી સમર્થિત છે.'
    }
  ]
};
