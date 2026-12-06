import type { Question, SubjectKey } from '../types/quiz';

export const QUESTION_BANK: Question[] = [
  // =========================================================================
  // CLASS 1 - 3: MATHEMATICS
  // =========================================================================
  {
    id: 'c13-math-1',
    minClass: 1,
    maxClass: 3,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Addition',
    question: 'If you have 5 mangoes and your friend gives you 3 more, how many mangoes do you have?',
    options: ['7', '8', '9', '6'],
    answer: 1,
    explanation: '5 + 3 = 8! Adding combines two groups together.',
    source: 'curated',
  },
  {
    id: 'c13-math-2',
    minClass: 1,
    maxClass: 3,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Place Value',
    question: 'In the number 47, what is the place value of the digit 4?',
    options: ['4', '40', '7', '47'],
    answer: 1,
    explanation: 'The digit 4 is in the tens place, so its place value is 4 × 10 = 40.',
    source: 'curated',
  },
  {
    id: 'c13-math-3',
    minClass: 1,
    maxClass: 3,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Money & Coins',
    question: 'Riya buys a pencil for ₹6 and an eraser for ₹4. How much does she pay in total?',
    options: ['₹8', '₹9', '₹10', '₹12'],
    answer: 2,
    explanation: '₹6 + ₹4 = ₹10. You add the prices of both items to find the total cost.',
    source: 'curated',
  },
  {
    id: 'c13-math-4',
    minClass: 1,
    maxClass: 3,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Shapes',
    question: 'How many corners (vertices) does a triangle have?',
    options: ['2', '3', '4', '5'],
    answer: 1,
    explanation: 'A triangle has 3 straight sides and 3 corners.',
    source: 'curated',
  },
  {
    id: 'c13-math-5',
    minClass: 1,
    maxClass: 3,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Multiplication',
    question: 'There are 4 autorickshaws parked in a row, and each has 3 wheels. How many wheels are there altogether?',
    options: ['7', '10', '12', '15'],
    answer: 2,
    explanation: '4 × 3 = 12 wheels! Counting in groups of 3 four times gives 3, 6, 9, 12.',
    source: 'curated',
  },
  {
    id: 'c13-math-6',
    minClass: 1,
    maxClass: 3,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Time & Calendar',
    question: 'How many minutes make 1 full hour on a clock?',
    options: ['30 minutes', '45 minutes', '60 minutes', '100 minutes'],
    answer: 2,
    explanation: 'The minute hand takes 60 minutes to complete one full circle around the clock.',
    source: 'curated',
  },

  // =========================================================================
  // CLASS 1 - 3: SCIENCE / EVS
  // =========================================================================
  {
    id: 'c13-sci-1',
    minClass: 1,
    maxClass: 3,
    subject: 'Science',
    state: 'ALL',
    topicTag: 'Plant Parts',
    question: 'Which part of the plant grows under the soil?',
    options: ['Leaf', 'Flower', 'Root', 'Fruit'],
    answer: 2,
    explanation: 'Roots grow under the soil and absorb water and minerals for the plant.',
    source: 'curated',
  },
  {
    id: 'c13-sci-2',
    minClass: 1,
    maxClass: 3,
    subject: 'Science',
    state: 'ALL',
    topicTag: 'Our Senses',
    question: 'Which sense organ helps us taste sweet laddoos and sour tamarind?',
    options: ['Nose', 'Tongue', 'Skin', 'Ears'],
    answer: 1,
    explanation: 'Our tongue has tiny taste buds that sense sweet, sour, salty, and bitter flavours.',
    source: 'curated',
  },
  {
    id: 'c13-sci-3',
    minClass: 1,
    maxClass: 3,
    subject: 'Science',
    state: 'ALL',
    topicTag: 'Water & Sky',
    question: 'What is the main natural source of heat and light on Earth?',
    options: ['The Moon', 'The Sun', 'Streetlights', 'Wind'],
    answer: 1,
    explanation: 'The Sun gives Earth warmth and daylight every morning and helps plants grow.',
    source: 'curated',
  },
  {
    id: 'c13-sci-4',
    minClass: 1,
    maxClass: 3,
    subject: 'Science',
    state: 'ALL',
    topicTag: 'Animals & Homes',
    question: 'Which of these animals lives both on land and in water?',
    options: ['Frog', 'Goat', 'Sparrow', 'Camel'],
    answer: 0,
    explanation: 'A frog is an amphibian that swims in water and hops comfortably on land.',
    source: 'curated',
  },
  {
    id: 'c13-sci-5',
    minClass: 1,
    maxClass: 3,
    subject: 'Science',
    state: 'ALL',
    topicTag: 'Healthy Habits',
    question: 'Why should we boil or filter river water before drinking it?',
    options: [
      'To change its colour',
      'To kill harmful germs',
      'To make it salty',
      'To freeze it faster',
    ],
    answer: 1,
    explanation: 'Boiling or filtering removes dirt and kills invisible germs so water is safe to drink.',
    source: 'curated',
  },

  // =========================================================================
  // CLASS 1 - 3: SOCIAL STUDIES & GK
  // =========================================================================
  {
    id: 'c13-soc-1',
    minClass: 1,
    maxClass: 3,
    subject: 'Social',
    state: 'ALL',
    topicTag: 'National Symbols',
    question: 'Which animal is the National Animal of India?',
    options: ['Lion', 'Elephant', 'Bengal Tiger', 'Peacock'],
    answer: 2,
    explanation: 'The Royal Bengal Tiger is India’s National Animal.',
    source: 'curated',
  },
  {
    id: 'c13-soc-2',
    minClass: 1,
    maxClass: 3,
    subject: 'Social',
    state: 'ALL',
    topicTag: 'National Symbols',
    question: 'How many spokes does the Ashoka Chakra in the centre of the Indian National Flag have?',
    options: ['12 spokes', '18 spokes', '24 spokes', '36 spokes'],
    answer: 2,
    explanation: 'The navy-blue Ashoka Chakra has 24 spokes representing progress and righteousness.',
    source: 'curated',
  },
  {
    id: 'c13-soc-3',
    minClass: 1,
    maxClass: 3,
    subject: 'Social',
    state: 'ALL',
    topicTag: 'Festivals of India',
    question: 'Which harvest festival is celebrated with colorful kites and til-gul sweets across many states in January?',
    options: ['Makar Sankranti', 'Diwali', 'Holi', 'Onam'],
    answer: 0,
    explanation: 'Makar Sankranti (also celebrated as Pongal, Lohri, and Uttarayan) marks the winter harvest season.',
    source: 'curated',
  },
  {
    id: 'c13-soc-4',
    minClass: 1,
    maxClass: 3,
    subject: 'Social',
    state: 'ALL',
    topicTag: 'Our Helpers',
    question: 'Who grows grains, vegetables, and fruits for all of us?',
    options: ['Pilot', 'Farmer', 'Carpenter', 'Postman'],
    answer: 1,
    explanation: 'Farmers work in fields across India to grow rice, wheat, pulses, fruits, and vegetables.',
    source: 'curated',
  },
  {
    id: 'c13-soc-5',
    minClass: 1,
    maxClass: 3,
    subject: 'Social',
    state: 'ALL',
    topicTag: 'Directions',
    question: 'If you face the rising Sun in the morning, which direction is directly behind you?',
    options: ['North', 'South', 'East', 'West'],
    answer: 3,
    explanation: 'The Sun rises in the East, so facing East puts West directly behind you.',
    source: 'curated',
  },

  // =========================================================================
  // CLASS 4 - 6: MATHEMATICS
  // =========================================================================
  {
    id: 'c46-math-1',
    minClass: 4,
    maxClass: 6,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Perimeter & Area',
    question: 'What is the perimeter of a square whose one side is 6 cm?',
    options: ['12 cm', '24 cm', '36 cm', '18 cm'],
    answer: 1,
    explanation: 'A square has 4 equal sides. Perimeter = 4 × 6 cm = 24 cm.',
    source: 'curated',
  },
  {
    id: 'c46-math-2',
    minClass: 4,
    maxClass: 6,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Fractions',
    question: 'Which fraction is equivalent to 1/2?',
    options: ['2/5', '3/6', '4/6', '3/8'],
    answer: 1,
    explanation: 'Dividing numerator and denominator of 3/6 by 3 gives 1/2.',
    source: 'curated',
  },
  {
    id: 'c46-math-3',
    minClass: 4,
    maxClass: 6,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Factors & Multiples',
    question: 'What is the Highest Common Factor (HCF) of 12 and 18?',
    options: ['2', '3', '6', '36'],
    answer: 2,
    explanation: 'Factors of 12 are 1, 2, 3, 4, 6, 12; factors of 18 are 1, 2, 3, 6, 9, 18. The greatest common one is 6.',
    source: 'curated',
  },
  {
    id: 'c46-math-4',
    minClass: 4,
    maxClass: 6,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Angles',
    question: 'What type of angle measures exactly 90 degrees?',
    options: ['Acute angle', 'Right angle', 'Obtuse angle', 'Straight angle'],
    answer: 1,
    explanation: 'A 90° angle forms a square corner and is called a right angle.',
    source: 'curated',
  },
  {
    id: 'c46-math-5',
    minClass: 4,
    maxClass: 6,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Decimals & Units',
    question: 'How many metres are there in 2.5 kilometres?',
    options: ['250 m', '2,050 m', '2,500 m', '25,000 m'],
    answer: 2,
    explanation: '1 kilometre = 1,000 metres, so 2.5 × 1,000 = 2,500 metres.',
    source: 'curated',
  },
  {
    id: 'c46-math-6',
    minClass: 4,
    maxClass: 6,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Prime Numbers',
    question: 'Which of these is the smallest prime number?',
    options: ['1', '2', '3', '5'],
    answer: 1,
    explanation: '2 is the smallest prime number and the only even prime number. 1 is neither prime nor composite.',
    source: 'curated',
  },

  // =========================================================================
  // CLASS 4 - 6: SCIENCE / EVS
  // =========================================================================
  {
    id: 'c46-sci-1',
    minClass: 4,
    maxClass: 6,
    subject: 'Science',
    state: 'ALL',
    topicTag: 'Photosynthesis',
    question: 'Which gas do plants absorb from the air to make food?',
    options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'],
    answer: 2,
    explanation: 'Plants use Carbon Dioxide, sunlight, and water during photosynthesis to produce glucose and oxygen.',
    source: 'curated',
  },
  {
    id: 'c46-sci-2',
    minClass: 4,
    maxClass: 6,
    subject: 'Science',
    state: 'ALL',
    topicTag: 'Nutrition & Vitamins',
    question: 'Deficiency of Vitamin C causes bleeding gums, a condition known as:',
    options: ['Rickets', 'Scurvy', 'Goitre', 'Night blindness'],
    answer: 1,
    explanation: 'Citrus fruits like amla, oranges, and lemons provide Vitamin C and prevent scurvy.',
    source: 'curated',
  },
  {
    id: 'c46-sci-3',
    minClass: 4,
    maxClass: 6,
    subject: 'Science',
    state: 'ALL',
    topicTag: 'Solar System',
    question: 'Which planet in our Solar System is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    answer: 1,
    explanation: 'Mars looks reddish because its surface soil is rich in iron oxide (rust).',
    source: 'curated',
  },
  {
    id: 'c46-sci-4',
    minClass: 4,
    maxClass: 6,
    subject: 'Science',
    state: 'ALL',
    topicTag: 'Electricity & Circuits',
    question: 'Which of the following materials is a good conductor of electricity?',
    options: ['Rubber', 'Plastic', 'Copper wire', 'Dry wood'],
    answer: 2,
    explanation: 'Metals like copper allow electric current to flow easily through them, whereas rubber and plastic act as insulators.',
    source: 'curated',
  },
  {
    id: 'c46-sci-5',
    minClass: 4,
    maxClass: 6,
    subject: 'Science',
    state: 'ALL',
    topicTag: 'Separation Methods',
    question: 'Which method is commonly used at home to separate tea leaves from brewed tea?',
    options: ['Magnetic separation', 'Filtration', 'Sublimation', 'Churning'],
    answer: 1,
    explanation: 'A strainer acts as a filter, letting liquid tea pass through while holding back the solid tea leaves.',
    source: 'curated',
  },

  // =========================================================================
  // CLASS 4 - 6: SOCIAL STUDIES & GK
  // =========================================================================
  {
    id: 'c46-soc-1',
    minClass: 4,
    maxClass: 6,
    subject: 'Social',
    state: 'ALL',
    topicTag: 'Indian Constitution',
    question: 'Who is known as the Father of the Indian Constitution?',
    options: ['Mahatma Gandhi', 'Dr. B.R. Ambedkar', 'Jawaharlal Nehru', 'Sardar Patel'],
    answer: 1,
    explanation: 'Dr. B.R. Ambedkar was the Chairman of the Constitution Drafting Committee.',
    source: 'curated',
  },
  {
    id: 'c46-soc-2',
    minClass: 4,
    maxClass: 6,
    subject: 'Social',
    state: 'ALL',
    topicTag: 'Indian Geography',
    question: 'Which mountain range forms the northern boundary of India?',
    options: ['Western Ghats', 'Vindhya Range', 'The Himalayas', 'Aravalli Range'],
    answer: 2,
    explanation: 'The Himalayas stretch across northern India and contain the world’s highest peaks.',
    source: 'curated',
  },
  {
    id: 'c46-soc-3',
    minClass: 4,
    maxClass: 6,
    subject: 'Social',
    state: 'ALL',
    topicTag: 'Ancient Civilisation',
    question: 'The Great Bath, a famous brick-lined water tank of the Harappan Civilisation, was found at:',
    options: ['Lothal', 'Mohenjo-daro', 'Kalibangan', 'Dholavira'],
    answer: 1,
    explanation: 'Archaeologists excavated the Great Bath at Mohenjo-daro in the Indus Valley Civilisation.',
    source: 'curated',
  },
  {
    id: 'c46-soc-4',
    minClass: 4,
    maxClass: 6,
    subject: 'Social',
    state: 'ALL',
    topicTag: 'Local Governance',
    question: 'In rural India, what is the elected local body at the village level called?',
    options: ['Lok Sabha', 'Gram Panchayat', 'Municipal Corporation', 'Vidhan Parishad'],
    answer: 1,
    explanation: 'The Gram Panchayat looks after village roads, water supply, sanitation, and local schools.',
    source: 'curated',
  },
  {
    id: 'c46-soc-5',
    minClass: 4,
    maxClass: 6,
    subject: 'Social',
    state: 'ALL',
    topicTag: 'Indian Space Program',
    question: 'Which Indian space mission successfully landed near the lunar south pole in August 2023?',
    options: ['Mangalyaan', 'Chandrayaan-3', 'Aditya-L1', 'Gaganyaan'],
    answer: 1,
    explanation: 'ISRO’s Chandrayaan-3 lander Vikram and rover Pragyan touched down safely near the Moon’s south pole.',
    source: 'curated',
  },

  // =========================================================================
  // CLASS 7 - 9: MATHEMATICS
  // =========================================================================
  {
    id: 'c79-math-1',
    minClass: 7,
    maxClass: 9,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Linear Equations',
    question: 'Solve for x: 3x + 5 = 20',
    options: ['x = 3', 'x = 5', 'x = 15', 'x = 4'],
    answer: 1,
    explanation: 'Subtract 5 from both sides: 3x = 15. Divide by 3: x = 5.',
    source: 'curated',
  },
  {
    id: 'c79-math-2',
    minClass: 7,
    maxClass: 9,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Pythagoras Theorem',
    question: 'In a right-angled triangle with legs 6 cm and 8 cm, what is the length of the hypotenuse?',
    options: ['10 cm', '12 cm', '14 cm', '48 cm'],
    answer: 0,
    explanation: 'By Pythagoras theorem: √(6² + 8²) = √(36 + 64) = √100 = 10 cm.',
    source: 'curated',
  },
  {
    id: 'c79-math-3',
    minClass: 7,
    maxClass: 9,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Percentage',
    question: 'A school library has 200 books, and 35% of them are Science books. How many Science books are there?',
    options: ['35', '60', '70', '85'],
    answer: 2,
    explanation: '35% of 200 = (35 / 100) × 200 = 70 books.',
    source: 'curated',
  },
  {
    id: 'c79-math-4',
    minClass: 7,
    maxClass: 9,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Exponents & Powers',
    question: 'What is the simplified value of 2³ × 2²?',
    options: ['16', '32', '64', '12'],
    answer: 1,
    explanation: 'Using the law of exponents aᵐ × aⁿ = aᵐ⁺ⁿ, 2³ × 2² = 2⁵ = 32.',
    source: 'curated',
  },
  {
    id: 'c79-math-5',
    minClass: 7,
    maxClass: 9,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Algebraic Identities',
    question: 'Which algebraic identity equals (a + b)²?',
    options: ['a² + b²', 'a² − 2ab + b²', 'a² + 2ab + b²', 'a² − b²'],
    answer: 2,
    explanation: 'Expanding (a + b)(a + b) gives a² + ab + ab + b² = a² + 2ab + b².',
    source: 'curated',
  },
  {
    id: 'c79-math-6',
    minClass: 7,
    maxClass: 9,
    subject: 'Math',
    state: 'ALL',
    topicTag: 'Triangles',
    question: 'What is the sum of all three interior angles of any triangle?',
    options: ['90°', '180°', '270°', '360°'],
    answer: 1,
    explanation: 'By the angle sum property of a triangle, the three interior angles always add up to 180°.',
    source: 'curated',
  },

  // =========================================================================
  // CLASS 7 - 9: SCIENCE
  // =========================================================================
  {
    id: 'c79-sci-1',
    minClass: 7,
    maxClass: 9,
    subject: 'Science',
    state: 'ALL',
    topicTag: 'Electrolysis',
    question: 'During electrolysis of water, which gas is collected at the cathode (negative electrode)?',
    options: ['Oxygen', 'Carbon Dioxide', 'Hydrogen', 'Nitrogen'],
    answer: 2,
    explanation: 'Water (H₂O) splits into positively charged Hydrogen ions attracted to the cathode and Oxygen at the anode.',
    source: 'curated',
  },
  {
    id: 'c79-sci-2',
    minClass: 7,
    maxClass: 9,
    subject: 'Science',
    state: 'ALL',
    topicTag: 'Cell Biology',
    question: 'Which cell organelle is called the "powerhouse of the cell" because it releases energy in the form of ATP?',
    options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi body'],
    answer: 1,
    explanation: 'Mitochondria carry out cellular respiration to generate ATP energy for the cell.',
    source: 'curated',
  },
  {
    id: 'c79-sci-3',
    minClass: 7,
    maxClass: 9,
    subject: 'Science',
    state: 'ALL',
    topicTag: 'Acids & Bases',
    question: 'What colour change occurs when blue litmus paper is dipped into lemon juice?',
    options: [
      'Turns red',
      'Turns green',
      'Remains blue',
      'Turns colourless',
    ],
    answer: 0,
    explanation: 'Lemon juice contains citric acid, and acids turn blue litmus paper red.',
    source: 'curated',
  },
  {
    id: 'c79-sci-4',
    minClass: 7,
    maxClass: 9,
    subject: 'Science',
    state: 'ALL',
    topicTag: 'Motion & Force',
    question: 'What is the SI unit of force named after Sir Isaac Newton?',
    options: ['Joule', 'Watt', 'Newton', 'Pascal'],
    answer: 2,
    explanation: 'Force is measured in Newtons (N), where 1 N = 1 kg·m/s².',
    source: 'curated',
  },
  {
    id: 'c79-sci-5',
    minClass: 7,
    maxClass: 9,
    subject: 'Science',
    state: 'ALL',
    topicTag: 'Light & Optics',
    question: 'According to the laws of reflection, if the angle of incidence is 35°, what is the angle of reflection?',
    options: ['35°', '55°', '70°', '90°'],
    answer: 0,
    explanation: 'The angle of reflection is always equal to the angle of incidence (35°).',
    source: 'curated',
  },

  // =========================================================================
  // CLASS 7 - 9: SOCIAL STUDIES & GK
  // =========================================================================
  {
    id: 'c79-soc-1',
    minClass: 7,
    maxClass: 9,
    subject: 'Social',
    state: 'ALL',
    topicTag: 'Republic Day',
    question: 'When did the Constitution of India come into effect?',
    options: ['15 August 1947', '26 November 1949', '26 January 1950', '2 October 1950'],
    answer: 2,
    explanation: 'India became a sovereign democratic republic on 26 January 1950 when the Constitution took effect.',
    source: 'curated',
  },
  {
    id: 'c79-soc-2',
    minClass: 7,
    maxClass: 9,
    subject: 'Social',
    state: 'ALL',
    topicTag: 'Indian Rivers',
    question: 'Which river is the longest river flowing entirely within India?',
    options: ['Ganga', 'Godavari', 'Yamuna', 'Brahmaputra'],
    answer: 1,
    explanation: 'At 1,465 km, the Godavari (often called Dakshin Ganga) is the longest river flowing entirely within India.',
    source: 'curated',
  },
  {
    id: 'c79-soc-3',
    minClass: 7,
    maxClass: 9,
    subject: 'Social',
    state: 'ALL',
    topicTag: 'Indian Parliament',
    question: 'What is the minimum age required to vote in general elections in India?',
    options: ['16 years', '18 years', '21 years', '25 years'],
    answer: 1,
    explanation: 'Under Universal Adult Franchise (61st Constitutional Amendment), every Indian citizen aged 18 or above has the right to vote.',
    source: 'curated',
  },
  {
    id: 'c79-soc-4',
    minClass: 7,
    maxClass: 9,
    subject: 'Social',
    state: 'ALL',
    topicTag: 'Freedom Movement',
    question: 'In 1930, Mahatma Gandhi led the historic Dandi March to protest against which British tax?',
    options: ['Land tax', 'Salt tax', 'Cotton tax', 'Tea tax'],
    answer: 1,
    explanation: 'Gandhiji walked 240 miles from Sabarmati Ashram to Dandi to break the British Salt Law.',
    source: 'curated',
  },

  // =========================================================================
  // STATE & UT SPECIFIC QUESTIONS (SCERT / REGIONAL HIGHLIGHTS)
  // =========================================================================
  {
    id: 'st-tg-1',
    minClass: 4,
    maxClass: 9,
    subject: 'Social',
    state: 'Telangana',
    topicTag: 'Telangana Rivers',
    question: 'Which river is known as the lifeline of Telangana and flows through Hyderabad?',
    options: ['Musi River', 'Cauvery River', 'Narmada River', 'Tapi River'],
    answer: 0,
    explanation: 'The Musi River is a tributary of the Krishna River and flows right through Hyderabad.',
    source: 'curated',
  },
  {
    id: 'st-tg-2',
    minClass: 4,
    maxClass: 9,
    subject: 'Social',
    state: 'Telangana',
    topicTag: 'Telangana Heritage',
    question: 'The UNESCO-listed Ramappa Temple in Telangana is celebrated for its floating bricks and was built during which dynasty?',
    options: ['Chola Dynasty', 'Kakatiya Dynasty', 'Pallava Dynasty', 'Maurya Dynasty'],
    answer: 1,
    explanation: 'Ramappa Temple (Rudreshwara Temple) was built in 1213 CE under the Kakatiya rulers.',
    source: 'curated',
  },
  {
    id: 'st-ap-1',
    minClass: 4,
    maxClass: 9,
    subject: 'Social',
    state: 'Andhra Pradesh',
    topicTag: 'AP Geography',
    question: 'Which major river forms a fertile delta near Rajamahendravaram in Andhra Pradesh before meeting the Bay of Bengal?',
    options: ['Godavari River', 'Mahanadi River', 'Sabarmati River', 'Periyar River'],
    answer: 0,
    explanation: 'The Godavari flows across Andhra Pradesh and creates the rich Konaseema delta.',
    source: 'curated',
  },
  {
    id: 'st-ap-2',
    minClass: 4,
    maxClass: 9,
    subject: 'Science',
    state: 'Andhra Pradesh',
    topicTag: 'Spaceport India',
    question: 'India’s primary rocket launch centre, Satish Dhawan Space Centre (SHAR), is located on which island in Andhra Pradesh?',
    options: ['Majuli', 'Sriharikota', 'Elephanta', 'Diu'],
    answer: 1,
    explanation: 'Sriharikota in Tirupati district is ISRO’s launch port for PSLV, GSLV, and LVM3 missions.',
    source: 'curated',
  },
  {
    id: 'st-mh-1',
    minClass: 4,
    maxClass: 9,
    subject: 'Social',
    state: 'Maharashtra',
    topicTag: 'Maharashtra Forts',
    question: 'Which hill fort in Maharashtra served as the capital of Chhatrapati Shivaji Maharaj’s Maratha Swarajya?',
    options: ['Raigad Fort', 'Golconda Fort', 'Mehrangarh Fort', 'Amber Fort'],
    answer: 0,
    explanation: 'Chhatrapati Shivaji Maharaj was crowned at Raigad Fort in the Sahyadri mountains in 1674.',
    source: 'curated',
  },
  {
    id: 'st-mh-2',
    minClass: 4,
    maxClass: 9,
    subject: 'Science',
    state: 'Maharashtra',
    topicTag: 'Geology',
    question: 'Lonar Lake in Buldhana district of Maharashtra is famous scientifically because it was formed by:',
    options: [
      'A glacial valley',
      'A meteorite impact crater',
      'A coral reef',
      'A river bend',
    ],
    answer: 1,
    explanation: 'Lonar Lake sits inside a basaltic impact crater created by a high-speed meteorite thousands of years ago.',
    source: 'curated',
  },
  {
    id: 'st-tn-1',
    minClass: 4,
    maxClass: 9,
    subject: 'Social',
    state: 'Tamil Nadu',
    topicTag: 'Tamil Literature',
    question: 'Who authored the classic Tamil text "Thirukkural", made up of 1,330 couplets on ethics and wisdom?',
    options: ['Kalidasa', 'Thiruvalluvar', 'Subramania Bharati', 'Avvaiyar'],
    answer: 1,
    explanation: 'Saint-poet Thiruvalluvar composed the Thirukkural, celebrated across the world for its timeless wisdom.',
    source: 'curated',
  },
  {
    id: 'st-ka-1',
    minClass: 4,
    maxClass: 9,
    subject: 'Social',
    state: 'Karnataka',
    topicTag: 'Karnataka Heritage',
    question: 'The famous stone chariot and musical pillars of Hampi in Karnataka were built under which empire?',
    options: ['Vijayanagara Empire', 'Gupta Empire', 'Ahom Kingdom', 'Pala Empire'],
    answer: 0,
    explanation: 'Hampi was the flourishing 14th–16th century capital of the Vijayanagara Empire.',
    source: 'curated',
  },
  {
    id: 'st-up-1',
    minClass: 4,
    maxClass: 9,
    subject: 'Social',
    state: 'Uttar Pradesh',
    topicTag: 'Confluence',
    question: 'At Prayagraj in Uttar Pradesh, the Triveni Sangam is the confluence of the Ganga, Yamuna, and mythical:',
    options: ['Kaveri', 'Saraswati', 'Narmada', 'Sutlej'],
    answer: 1,
    explanation: 'Prayagraj’s Sangam marks the meeting point of the Ganga, Yamuna, and the invisible Saraswati.',
    source: 'curated',
  },
  {
    id: 'st-wb-1',
    minClass: 4,
    maxClass: 9,
    subject: 'Science',
    state: 'West Bengal',
    topicTag: 'Mangroves',
    question: 'The Sundarbans delta in West Bengal is the world’s largest:',
    options: ['Alpine tundra', 'Mangrove forest', 'Salt desert', 'Bamboo canyon'],
    answer: 1,
    explanation: 'The Sundarbans mangrove forest protects the coast and is home to the Royal Bengal Tiger.',
    source: 'curated',
  },
  {
    id: 'st-dl-1',
    minClass: 4,
    maxClass: 9,
    subject: 'Social',
    state: 'Delhi',
    topicTag: 'Delhi Heritage',
    question: 'The rust-resistant Iron Pillar standing in the Qutub complex in Delhi dates back to which Indian dynasty?',
    options: ['Gupta Dynasty', 'Mughal Dynasty', 'Chera Dynasty', 'Satavahana Dynasty'],
    answer: 0,
    explanation: 'Crafted over 1,600 years ago during the Gupta period (Chandragupta II), the Iron Pillar showcases advanced ancient metallurgy.',
    source: 'curated',
  },
  {
    id: 'st-gj-1',
    minClass: 4,
    maxClass: 9,
    subject: 'Science',
    state: 'Gujarat',
    topicTag: 'Wildlife Conservation',
    question: 'Gir National Park in Gujarat is the only natural wild habitat in the world for which big cat?',
    options: ['Snow Leopard', 'Asiatic Lion', 'Clouded Leopard', 'Cheetah'],
    answer: 1,
    explanation: 'The Gir Forest of Gujarat protects the last wild population of the Asiatic Lion.',
    source: 'curated',
  },
  {
    id: 'st-rj-1',
    minClass: 4,
    maxClass: 9,
    subject: 'Social',
    state: 'Rajasthan',
    topicTag: 'Desert Geography',
    question: 'Which ancient fold mountain range runs diagonally across Rajasthan, separating the Thar Desert from eastern plains?',
    options: ['Satpura Range', 'Aravalli Range', 'Nilgiri Hills', 'Karakoram Range'],
    answer: 1,
    explanation: 'The Aravalli Range is one of the oldest fold mountain systems in the world.',
    source: 'curated',
  },
  {
    id: 'st-kl-1',
    minClass: 4,
    maxClass: 9,
    subject: 'Social',
    state: 'Kerala',
    topicTag: 'Kerala Culture',
    question: 'During Onam in Kerala, thrilling traditional snake-boat races called Vallam Kali are held on the:',
    options: ['Backwaters', 'Glacial lakes', 'Coral atolls', 'Sand dunes'],
    answer: 0,
    explanation: 'Kerala’s interconnected backwaters host colourful Vallam Kali boat races during Onam.',
    source: 'curated',
  },
  {
    id: 'st-pb-1',
    minClass: 4,
    maxClass: 9,
    subject: 'Social',
    state: 'Punjab',
    topicTag: 'Land of Five Rivers',
    question: 'The name "Punjab" literally comes from words meaning the land of five:',
    options: ['Hills', 'Rivers', 'Forests', 'Forts'],
    answer: 1,
    explanation: 'Panj (five) + Aab (water/rivers) refers to the five tributaries of the Indus system.',
    source: 'curated',
  },
  {
    id: 'st-as-1',
    minClass: 4,
    maxClass: 9,
    subject: 'Science',
    state: 'Assam',
    topicTag: 'Biodiversity',
    question: 'Kaziranga National Park in Assam is world-famous for protecting the largest population of:',
    options: [
      'Greater One-Horned Rhinoceros',
      'Nilgiri Tahr',
      'Red Panda',
      'Gharial',
    ],
    answer: 0,
    explanation: 'Kaziranga in the Brahmaputra floodplains is a UNESCO World Heritage Site safeguarding the Indian One-Horned Rhinoceros.',
    source: 'curated',
  },
  {
    id: 'st-od-1',
    minClass: 4,
    maxClass: 9,
    subject: 'Social',
    state: 'Odisha',
    topicTag: 'Coastal Lakes',
    question: 'Which large brackish water lagoon in Odisha is Asia’s largest coastal lagoon and a haven for migratory birds?',
    options: ['Dal Lake', 'Chilika Lake', 'Loktak Lake', 'Wular Lake'],
    answer: 1,
    explanation: 'Chilika Lake in Odisha welcomes thousands of migratory birds every winter and is home to Irrawaddy dolphins.',
    source: 'curated',
  },
  {
    id: 'st-br-1',
    minClass: 4,
    maxClass: 9,
    subject: 'Social',
    state: 'Bihar',
    topicTag: 'Ancient Learning',
    question: 'Which ancient residential university in Bihar attracted scholars from across Asia in the 5th century CE?',
    options: ['Nalanda', 'Taxila', 'Kanchi', 'Sarnath'],
    answer: 0,
    explanation: 'Nalanda Mahavihara in Bihar was one of the world’s earliest great international residential universities.',
    source: 'curated',
  },
  {
    id: 'st-mp-1',
    minClass: 4,
    maxClass: 9,
    subject: 'Social',
    state: 'Madhya Pradesh',
    topicTag: 'Heritage',
    question: 'The Great Stupa at Sanchi, famous for its carved stone gateways (toranas), is located in:',
    options: ['Madhya Pradesh', 'Haryana', 'Jharkhand', 'Tripura'],
    answer: 0,
    explanation: 'Commissioned originally by Emperor Ashoka, Sanchi Stupa stands near Bhopal in Madhya Pradesh.',
    source: 'curated',
  },
  {
    id: 'st-la-1',
    minClass: 4,
    maxClass: 9,
    subject: 'Science',
    state: 'Ladakh',
    topicTag: 'High Altitude Astronomy',
    question: 'Hanle in Ladakh hosts one of the world’s highest astronomical observatories because its high-altitude air is:',
    options: [
      'Warm and humid',
      'Clear, dry, and dark',
      'Full of sea mist',
      'Under thick clouds',
    ],
    answer: 1,
    explanation: 'At 4,500 metres in Ladakh, clear dry skies and low light pollution make Hanle ideal for stargazing.',
    source: 'curated',
  },
];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function countMatchingCurated(
  state: string,
  classGrade: number,
  subject: SubjectKey
): { exactCount: number; stateSpecificCount: number } {
  const exactMatches = QUESTION_BANK.filter(
    (q) =>
      classGrade >= q.minClass &&
      classGrade <= q.maxClass &&
      q.subject === subject &&
      (q.state === 'ALL' || q.state === state)
  );
  const stateSpecificCount = exactMatches.filter((q) => q.state === state).length;
  return {
    exactCount: exactMatches.length,
    stateSpecificCount,
  };
}

export function selectCuratedQuiz(
  state: string,
  classGrade: number,
  subject: SubjectKey,
  count = 5
): Question[] {
  // 1. State-specific questions matching class & subject
  const stateExact = shuffleArray(
    QUESTION_BANK.filter(
      (q) =>
        classGrade >= q.minClass &&
        classGrade <= q.maxClass &&
        q.subject === subject &&
        q.state === state
    )
  );

  // 2. All-India NCERT questions matching class & subject
  const nationalExact = shuffleArray(
    QUESTION_BANK.filter(
      (q) =>
        classGrade >= q.minClass &&
        classGrade <= q.maxClass &&
        q.subject === subject &&
        q.state === 'ALL'
    )
  );

  const selected: Question[] = [];
  const usedIds = new Set<string>();

  for (const q of [...stateExact, ...nationalExact]) {
    if (selected.length >= count) break;
    if (!usedIds.has(q.id)) {
      selected.push(q);
      usedIds.add(q.id);
    }
  }

  // 3. Fallback: same subject in adjacent class bands if needed
  if (selected.length < count) {
    const subjectFallback = shuffleArray(
      QUESTION_BANK.filter(
        (q) =>
          q.subject === subject &&
          (q.state === 'ALL' || q.state === state) &&
          !usedIds.has(q.id)
      )
    );
    for (const q of subjectFallback) {
      if (selected.length >= count) break;
      selected.push(q);
      usedIds.add(q.id);
    }
  }

  // 4. Final fallback: any question matching class band
  if (selected.length < count) {
    const classFallback = shuffleArray(
      QUESTION_BANK.filter(
        (q) =>
          classGrade >= q.minClass &&
          classGrade <= q.maxClass &&
          !usedIds.has(q.id)
      )
    );
    for (const q of classFallback) {
      if (selected.length >= count) break;
      selected.push(q);
      usedIds.add(q.id);
    }
  }

  return selected;
}
