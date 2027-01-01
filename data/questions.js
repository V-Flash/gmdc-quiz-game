/* =====================================================================
 * GMDC QUIZ QUESTION BANK (EASY TO EDIT)
 * ---------------------------------------------------------------------
 * HOW TO CHANGE A QUESTION OR ANSWER:
 *   1. Edit `text` for the question wording.
 *   2. Edit the 4 strings inside `options`  [A, B, C, D].
 *   3. Set `answer` to the index of the RIGHT option:
 *        0 = Option A (1st option)
 *        1 = Option B (2nd option)
 *        2 = Option C (3rd option)
 *        3 = Option D (4th option)
 *   4. Edit `fact` for the "Did You Know?" explanation shown after answering.
 *   5. Save this file and refresh index.html!
 *
 * NOTE:
 *   • Keep 10 items inside `primary` for the 10-stage ladder.
 *   • `backup` questions are used by the "Change Question" lifeline.
 * ===================================================================== */

window.GMDC_QUESTIONS = {
  primary: [
    {
      id: 'q1',
      category: 'Corporate Heritage',
      text: 'In which year was Gujarat Mineral Development Corporation Ltd. (GMDC) established by the Government of Gujarat?',
      options: ['1956', '1963', '1971', '1980'],
      answer: 1, // B -> 1963
      fact: 'Incorporated on May 15, 1963, GMDC has spent over six decades fueling India’s industrial and mineral growth.'
    },
    {
      id: 'q2',
      category: 'Headquarters',
      text: 'Where is GMDC’s registered corporate headquarters, “Khanij Bhavan”, located?',
      options: ['Sector 11, Gandhinagar', 'Bhuj, Kutch', 'Vastrapur, Ahmedabad', 'Alkapuri, Vadodara'],
      answer: 2, // C -> Vastrapur, Ahmedabad
      fact: 'Khanij Bhavan stands on 132 Ft. Ring Road near Gujarat University Ground in Vastrapur, Ahmedabad – 380052.'
    },
    {
      id: 'q3',
      category: 'Core Minerals',
      text: 'Which energy mineral forms the core of GMDC’s operations, making it India’s largest merchant seller of this fuel?',
      options: ['Lignite', 'Anthracite Coal', 'Natural Gas', 'Oil Shale'],
      answer: 0, // A -> Lignite
      fact: 'GMDC is India’s largest merchant seller and second-largest producer of lignite, serving roughly 1,500 industrial customers.'
    },
    {
      id: 'q4',
      category: 'Industrial Minerals',
      text: 'GMDC’s Ambadungar mine and Kadipani plant in Chhota Udepur are India’s only major domestic source of which mineral?',
      options: ['Silica Sand', 'Bentonite', 'Fluorspar', 'Ball Clay'],
      answer: 2, // C -> Fluorspar
      fact: 'Ambadungar holds 11.6 million tonnes of fluorspar (fluorite), essential for hydrofluoric acid, refrigerants, steel flux, and aluminium.'
    },
    {
      id: 'q5',
      category: 'Thermal Power',
      text: 'What is the installed power capacity of GMDC’s lignite-based Akrimota Thermal Power Station (ATPS) at Nanichher, Kutch?',
      options: ['125 MW', '250 MW', '400 MW', '500 MW'],
      answer: 1, // B -> 250 MW
      fact: 'ATPS consists of two 125 MW units (250 MW total) in Lakhpat Taluka, Kutch, undergoing the strategic “Project Disha” turnaround.'
    },
    {
      id: 'q6',
      category: 'Renewable Energy',
      text: 'Alongside thermal power, approximately how much Wind and Solar renewable capacity does GMDC operate across Gujarat?',
      options: ['55 MW', '110 MW', '206 MW', '350 MW'],
      answer: 2, // C -> 206 MW
      fact: 'GMDC operates 200.9 MW of wind farms and a 5 MW solar plant (~205.9 MW total), bringing total installed power capacity to ~456 MW.'
    },
    {
      id: 'q7',
      category: 'Bauxite & Non-Fuel',
      text: 'Which group of mines in Kutch anchors GMDC’s largest non-lignite revenue mineral, Bauxite?',
      options: ['Gadhsisa group', 'Shivrajpur group', 'Tadkeshwar group', 'Rajpardi group'],
      answer: 0, // A -> Gadhsisa group
      fact: 'Together with Mevasa (Devbhumi Dwarka), the Gadhsisa group supplies 8 tailored bauxite grades to aluminium and cement industries.'
    },
    {
      id: 'q8',
      category: 'Critical Minerals',
      text: 'At which location in Banaskantha district is GMDC developing an underground polymetallic Copper project?',
      options: ['Kadipani', 'Umarsar', 'Ambaji', 'Bhavnagar'],
      answer: 2, // C -> Ambaji
      fact: 'The Ambaji Copper Project spans ~184 hectares with around 7.3 million tonnes of copper, lead, zinc, and trace silver reserves.'
    },
    {
      id: 'q9',
      category: 'Safety & Research',
      text: 'What is the name of the mining safety, automation, and innovation institute promoted by GMDC at Dev Dholera?',
      options: ['G-SAFE', 'iCEM', 'M-CORE', 'K-MINE'],
      answer: 1, // B -> iCEM
      fact: 'iCEM (International Centre of Excellence in Mining Safety & Automation) partners globally with Monash University and the University of Cambridge.'
    },
    {
      id: 'q10',
      category: 'VGGS 2027 • Critical Minerals',
      text: 'Featured as an official VGGS 2027 Emerging Sector alongside EVs, Semiconductors, and Green Energy, which GMDC project in Chhota Udepur anchors Gujarat’s critical mineral strategy?',
      options: ['Ambaji Copper Project', 'Ambadungar Rare Earth Elements (REE) Project', 'Gadhsisa Bauxite Project', 'Tadkeshwar Lignite Project'],
      answer: 1, // B -> Ambadungar Rare Earth Elements (REE) Project
      fact: 'Critical Minerals is one of VGGS 2027’s official Emerging Sectors alongside Electric Vehicles, Semiconductors, and Green Energy. GMDC anchors this strategy through its Ambadungar REE project in Chhota Udepur and downstream rare-earth oxide processing initiatives.'
    }
  ],

  // Fresh replacement questions for the "Change Question" lifeline
  backup: [
    {
      id: 'b1',
      category: 'Industrial Minerals',
      text: 'Besides Bentonite and Ball Clay, GMDC mines Silica Sand in Gujarat. Which industry primarily relies on Silica Sand?',
      options: ['Glass manufacturing', 'Petroleum refining', 'Paper bleaching', 'Edible oil refining'],
      answer: 0, // A -> Glass manufacturing
      fact: 'Silica sand is vital for glassmaking and foundries; GMDC’s ball clay powers ceramics and bentonite serves industrial drilling fluids.'
    },
    {
      id: 'b2',
      category: 'Rare Earth Elements',
      text: 'With which premier UK university did GMDC partner in June 2026 to launch a Rare Earth Supply Chain Observatory at iCEM?',
      options: ['University of Oxford', 'Imperial College London', 'University of Cambridge', 'University of Edinburgh'],
      answer: 2, // C -> University of Cambridge
      fact: 'The £600,000 two-year GMDC–Cambridge initiative builds AI-enabled tracking across the “mine-to-magnet” rare earth supply chain.'
    },
    {
      id: 'b3',
      category: 'Limestone & Kutch',
      text: 'With which cement company did GMDC sign a 40-year limestone supply agreement from Western Kutch’s Lakhpat-Punrajpur mine?',
      options: ['JK Cement', 'Dalmia Bharat', 'Shree Cement', 'ACC Limited'],
      answer: 0, // A -> JK Cement
      fact: 'Holding over 2.5 billion tonnes of cement-grade limestone in Kutch, GMDC signed a 40-year agreement with JK Cement.'
    },
    {
      id: 'b4',
      category: 'Sustainability & CSR',
      text: 'Which fast-growing fodder grass does GMDC cultivate on reclaimed mining land and distribute free in Banni and Lakhpat?',
      options: ['Elephant Reed', 'Napier grass', 'Alfalfa clover', 'Timothy hay'],
      answer: 1, // B -> Napier grass
      fact: 'GMDC leads ecological reclamation with afforestation, biochar, Jeevamrut soil care, and Napier grass fodder supporting local communities.'
    },
    {
      id: 'b5',
      category: 'Manganese Revival',
      text: 'At which historic Gujarat site has GMDC restarted operations to recover low-grade manganese from decade-old dumps?',
      options: ['Umarsar', 'Shivrajpur', 'Mata-no-Madh', 'Tadkeshwar'],
      answer: 1, // B -> Shivrajpur
      fact: 'Alongside reviving Shivrajpur dumps, GMDC signed an MoU with MOIL to develop manganese-bearing areas in the Pani region.'
    },
    {
      id: 'b6',
      category: 'Future Ventures',
      text: 'Which flagship GMDC coal block in Odisha holds over 1 billion tonnes of geological resources (alongside Burapahar, studied for UCG)?',
      options: ['Panandhro West', 'Lakhpat East', 'Baitarni West', 'Shivrajpur South'],
      answer: 2, // C -> Baitarni West
      fact: 'Baitarni West (~1.1B tonnes resources, 15 MTPA planned peak) and Burapahar (Underground Coal Gasification studies) strengthen national energy security.'
    },
    {
      id: 'b7',
      category: 'VGGS 2027 • Emerging Sectors',
      text: 'At VGGS 2027, Critical Minerals is featured as an official Emerging Sector alongside Electric Vehicles, Semiconductors, and which other sector?',
      options: ['Green Energy', 'Textile Spinning', 'Shipbreaking', 'Paper Manufacturing'],
      answer: 0, // A -> Green Energy
      fact: 'VGGS 2027 spotlights Critical Minerals alongside Electric Vehicles, Semiconductors, and Green Energy — enabled by GMDC’s Ambadungar REE and downstream rare-earth oxide processing initiatives.'
    }
  ]
};
