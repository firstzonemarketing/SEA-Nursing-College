export const media = (path) => `${import.meta.env.BASE_URL}sea-media/${path.replace(/^images\//,'').replace(/\.(jpe?g|png|gif)$/i,'.webp')}`
export const phone = '+917353945999'
export const secondPhone = '+919986923185'
export const email = 'seaeduinfo@seaedu.ac.in'
export const secondEmail = 'seaclgeduinfo@seaedu.ac.in'
export const address = 'Ayyappa Nagar, Devasandra Main Road, K.R. Puram, Bengaluru 560049, India'
export const official = 'https://seanursing.edu.in/'

export const courses = [
  { slug:'gnm', title:'Diploma in General Nursing', short:'A professional nursing diploma focused on patient assessment and care across age groups.', duration:'3 years', category:'Diploma', image:'images/misc/dgn.jpg', detail:'The GNM programme is designed to provide students with the basic knowledge, skills and attitudes necessary to enter the healthcare system as a professional nurse. Students develop skills and judgement in assessing, planning, implementing and evaluating nursing care for all age groups.', outline:['Biological Science','Behavioral Science','Fundamentals of Nursing','Community Health Nursing','Medical Surgical Nursing I & II','Mental Health Nursing','Computer Education','Midwifery and Gynecology','Pediatric Nursing'], affiliation:'Karnataka State Diploma in Nursing Examination Board, Bengaluru · KNC · INC', eligibility:'10+2 / PUC / PDC or equivalent in Arts, Commerce or Science. The college site lists a minimum age of 17 years, a maximum age of 35 years, and 45% (General) or 35% (SC/ST Karnataka students).' },
  { slug:'bsc-nursing', title:'B.Sc Nursing', short:'A four-year degree in nursing science, practice and research.', duration:'4 years', category:'Undergraduate', image:'images/misc/bscn.jpg', detail:'The four-year graduate programme emphasises basic human sciences, pathophysiological changes, scope of disease, treatment and research to develop students as professional nurses, educators and nurse practitioners. Nursing practice includes promotive, preventive, curative and rehabilitative care.', outline:['Anatomy','Physiology','Nutrition','Bio-chemistry','Microbiology','Introduction to Computers','Pharmacology','Medical Surgical Nursing','Community Health','Nursing Education','Child Health Nursing','Mental Health Nursing','Nursing Administration'], affiliation:'Rajiv Gandhi University of Health Sciences · KNC · INC', eligibility:'The college lists 10+2 / PUC / PDC or equivalent with Physics, Chemistry and Biology, 45% aggregate, and English as mandatory. Minimum age 17 years by December 31 of the commencing academic year; maximum age 35 years.' },
  { slug:'post-basic-nursing', title:'Post Basic B.Sc Nursing', short:'A degree pathway for diploma-qualified nurses to advance professional practice.', duration:'2 years', category:'Undergraduate', image:'images/misc/pbn.jpg', detail:'The Post Basic B.Sc degree builds on skills and competencies acquired at diploma level. The programme prepares graduates to make independent decisions in nursing situations, support individuals and communities, conduct nursing research, and assume teacher, supervisor and manager roles.', outline:['Nursing Foundations','Nutrition & Dietetics','Biochemistry & Biophysics','Maternal Nursing','Child Health Nursing','Medical & Surgical Nursing','Community Health Nursing','Mental Health Nursing','Introduction to Nursing Administration','Introduction to Nursing Research & Statistics'], affiliation:'Rajiv Gandhi University of Health Sciences · KNC · INC', eligibility:'The college lists a Diploma in General Nursing and Midwifery and registration as a Registered Nurse and Registered Midwife (or equivalent). No experience after GNM is required; maximum age listed is 45 years. Other-state students must hold Karnataka Nursing Council registration.' },
  { slug:'msc-nursing', title:'M.Sc Nursing', short:'Postgraduate study preparing nurses for specialist, education, leadership and research roles.', duration:'2 years', category:'Postgraduate', image:'images/misc/mscn.jpg', detail:'The programme prepares nurses for leadership positions and specialist, consultant, educator, administrator and researcher roles. Its stated objectives include advanced nursing competence, leadership, research, evidence use and the ability to plan changes in nursing practice and healthcare delivery.', outline:['Advanced Concepts of Health & Nursing','Biological & Psychosocial Foundations of Nursing','Education and Nursing Education','Bio-statistics, Research Methodology & Nursing Research','Nursing Administration'], affiliation:'Rajiv Gandhi University of Health Sciences · KNC · INC', eligibility:'The college lists a B.Sc Nursing, B.Sc (Hons.) Nursing or Post Basic B.Sc Nursing qualification, one year of clinical or teaching experience, and registration as a Registered Nurse and Registered Midwife (or equivalent). PB B.Sc graduates with one year after GNM may apply directly, as stated on the college site.' }
]

export const faculty = [
  ['Ramya A R','Associate Professor','Medical Surgical Nursing','7 years','f2.jpg'],
  ['Dr. Surekha Appireddygari','Associate Professor','Medical Surgical Nursing','7 years','f3.jpg'],
  ['Dr. Anu K Wells','Associate Professor','Medical Surgical Nursing','3.8 years','f15.jpg'],
  ['Ileyaraja S','Lecturer','Medical Surgical Nursing','2.8 years','f4.jpg'],
  ['Jacline Jabangany','Vice Principal','OBG','16 years','f5.jpg'],
  ['Yashodamma R','Associate Professor','OBG','9 years','f6.jpg'],
  ['K. Swarana Jyothi','Lecturer','OBG','3 years','f7.jpg'],
  ['Geetha K','Professor','Child Health Nursing','10 years','f17.jpg'],
  ['Gadhi Kavitha','Professor','Child Health Nursing','13 years','f8.jpg'],
  ['Rajashree Kar','Lecturer','Child Health Nursing','0.5 years','f9.jpg'],
  ['Parvathi Pilla','Lecturer','Child Health Nursing','0.5 years','f10.jpg'],
  ['Baby Shalini','Associate Professor','Community Health Nursing','10 years','f11.jpg'],
  ['Davidchandra Singh','Lecturer','Community Health Nursing','0.5 years','f12.jpg'],
  ['Geetha N','Assistant Lecturer','Department not specified','14 years','f16.jpg'],
  ['Pradeepa G','Assistant Lecturer','Department not specified','1.6 years','f13.jpg'],
  ['Nandhu Priya','Assistant Lecturer','Department not specified','1.5 years','f14.jpg']
].map(([name,role,department,experience,image])=>({name,role,department,experience,image:`images/faculties/${image}`}))

export const facilities = [
  { title:'Clinical facilities', text:'Clinical training for B.Sc Nursing, GNM, Post Basic B.Sc and M.Sc students. The college describes supervised learning across medical, surgical, obstetrical, paediatric, radiology, outpatient, ICU and OT services.', image:'images/clinical-facilities/c1.jpg', gallery:'images/clinical-facilities' },
  { title:'Nursing laboratories', text:'The college lists AV aids, Fundamental of Nursing, Anatomy, Nutrition & Bio-Chemistry, Community, Pediatric, OBG and Computer laboratories.', image:'images/misc/clb1.jpg', gallery:'images/misc' },
  { title:'Library & digital library', text:'The college reports 4,000 books, 220 print journals, 250+ e-resources, 100 journal back volumes and 240 theses and dissertations.', image:'images/library/l1.jpg', gallery:'images/library' },
  { title:'Auditorium', text:'A campus venue for meetings and college functions.', image:'images/misc/aud1.jpg', gallery:'images/misc' },
  { title:'Hostel', text:'Separate furnished hostels for boys and girls. The college lists food, RO water, hot water, Wi-Fi, laundry, security, power backup, cafeteria and round-the-clock medical facilities.', image:'images/misc/hos1.jpg', gallery:'images/misc' },
  { title:'Lecture halls & AV aids', text:'The college describes airy, spacious, well-ventilated lecture halls and audio-visual instructional materials for learning.', image:'images/gallery/gb3.jpg', gallery:'images/gallery' },
  { title:'SEA Nursing campus', text:'The college’s About page shows the SEA Nursing College building and describes a campus with landscaped gardens, buildings and open spaces.', image:'images/misc/abt.jpg', gallery:'images/misc' }
]

let galleryIndex = 1
export const gallery = [
  ['Blood Donation Camp',3],['Independence Day',2],['Nurses Day',1],['Onam',4],['Teachers Day',2],['Graduation Day',3],['Indian Constitution Day',2],['Mental Health Program',1],['Pulse Polio',2],['Staff Development',2],['Workshop',6]
].flatMap(([title,count],group)=>Array.from({length:count},()=>({title,image:`images/gal/g${galleryIndex++}.jpg`,group})))

export const events = [
  { title:'World Heart Day — Walkathon at Trust-In Hospital', date:'30 September 2026', text:'SEA College joined a World Heart Day walkathon at Trust-In Hospital under the theme “Don’t Miss a Beat”, focused on identifying hidden heart disease.', image:'images/news/WHD2026/whd.jpg' },
  { title:'World Heart Day — Awareness Programme at SEA', date:'30 September 2026', text:'The Medical-Surgical Nursing department marked World Heart Day at SEA School and College of Nursing.', image:'images/news/whdsea/whdsea.jpg' },
  { title:'World Heart Day — Walkathon at Medicover', date:'27 September 2026', text:'Students took part in a World Heart Day walkathon at Medicover Hospital.', image:'images/news/whdmedicover2026/whd.jpg' },
  { title:'Gowri Habba Celebration', date:'19 September 2026', text:'Students celebrated Gowri Habba at the SEA auditorium with devotion and festive activities.', image:'images/news/gowrihabba/gowrihabba.jpg' },
  { title:'BIG FM Impact Award', date:'18 September 2026', text:'The college congratulated Mrs. Anupama K., Joint Secretary and Treasurer, and Ms. Vinisha S. Yadav, Vice President, on the award.', image:'images/news/bfm26/bfm.jpg' },
  { title:'Teachers’ Day Celebration', date:'10 September 2026', text:'SEA Group of Institutions celebrated Teachers’ Day with its staff and students.', image:'images/news/Teachers-day-2026/td.jpg' }
]

export const testimonials = [
  {name:'Ms. Sneha Banerjee',programme:'GNM',batch:'2017–2020',image:'images/testimonials/t1.jpg',text:'My experience was so good with teachers and the principal. They helped me a lot in studies and listened to and sorted out every small problem.'},
  {name:'Ms. Urbi Gosh',programme:'GNM',batch:'2018–2020',image:'images/testimonials/t2.jpg',text:'One of the good nursing colleges in Bangalore with separate residential hostels for boys and girls. Teaching facilities are excellent and the atmosphere is very good.'},
  {name:'Mrs. Abimbola Rosemary Adeola',programme:'B.Sc Nursing',batch:'2015–2019',image:'images/testimonials/t3.jpg',text:'Amazing teachers taught me not only about books but life itself. Clinical experience and laboratory demonstration helped me explore and develop my skills.'},
  {name:'Ms. Anupa',programme:'B.Sc Nursing',batch:'2016–2020',image:'images/testimonials/t4.jpg',text:'The institute and especially the teachers have been supportive. The four years of my course acted like a foundation for the bright future.'},
  {name:'Ms. Nongthombam Somaluxmi',programme:'B.Sc Nursing',batch:'2017–2021',image:'images/testimonials/t5.jpg',text:'The infrastructure and facilities helped me upskill my learning. The teachers taught us with different techniques which helped us understand easily.'},
  {name:'Ms. Okey-Ezeufo Chidera Olivia',programme:'Post Basic B.Sc Nursing',batch:'2016–2020',image:'images/testimonials/t6.jpg',text:'I had a wonderful set of years at SEACON, and the staff were wonderful and always willing to help if you had a problem.'},
  {name:'Mrs. D. Preethi Immanuel',programme:'Post Basic B.Sc Nursing',batch:'2017–2020',image:'images/testimonials/t7.jpg',text:'Dedicated faculty were ready to help us. The college also gave a platform for extracurricular talents, workshops and seminars.'},
  {name:'Mr. Usman Bashir Sharifai',programme:'Post Basic B.Sc Nursing',batch:'2019–2021',image:'images/testimonials/t8.jpg',text:'I acquired lots of knowledge and practical experience. The facilities and friendly, supportive tutors made it a conducive place to study.'},
  {name:'Mrs. Anu K. Wells',programme:'M.Sc Nursing',batch:'2016–2018',image:'images/testimonials/t9.jpg',text:'The programme gave high-quality learning experiences, with evidence-based practice and equal importance to clinical skills and theoretical knowledge. I am thankful to the principal and teachers for the learning experiences.'},
  {name:'Ms. Sanjem Sagita Devi',programme:'M.Sc Nursing',batch:'2017–2019',image:'images/testimonials/t10.jpg',text:'My overall experience was amazing. Teachers were friendly and provided opportunities to grow and explore my skills.'},
  {name:'Ms. Sanjukta Akoijam',programme:'M.Sc Nursing',batch:'2018–2020',image:'images/testimonials/t11.jpg',text:'I had great teachers at every step and the opportunity to attain quality education. These experiences will prepare me better for the future.'},
  {name:'Ms. Bhawani Puri',programme:'GNM',batch:'2016–2019',image:'images/testimonials/t12.jpg',text:'I thank each and every teacher who helped me throughout my journey. This journey could not have happened without your support. Thank you, SEA CON family, for this wonderful support.'}
]
