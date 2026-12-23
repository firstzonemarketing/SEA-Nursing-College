export const verifiedInformation = {
  institution: {
    trustEstablished: '2000',
    affiliation: 'The college describes itself as affiliated to RGUHS and recognized by INC and KNC. GNM is separately described as affiliated to Karnataka State Diploma in Nursing Examination Board, KNC and INC.',
    vision: 'To evolve skilled and value-based resource professionals, provide opportunities without discrimination, support growth of personality and character, education and empowerment, and prepare students for future challenges through quality education.',
    mission: 'To provide higher education with equal opportunity and equip students with academic, social, scientific and spiritual values, while developing insight into transparent governance and public service.',
    goal: 'Committed to quality education, provide creative learning opportunities, thrust for practical analysis and problem solving teaching methodologies to enable students to become resourceful nurses.',
    motto: 'NURSE: just another word to describe a person strong enough to tolerate anything and soft enough to understand anyone',
    objectives: ['Provide quality higher education with equal opportunity.', 'Support students’ academic, social, scientific and spiritual values.', 'Develop knowledge, attitude and skill for professional nursing practice.', 'Prepare students to serve people across the lifespan.']
  },
  admissionDocuments: ['10+2 / PUC / PDC qualifying examination marks statement', 'SSLC certificate showing date of birth', 'Four recent passport-size photographs', 'SC/ST certificate, if applicable', 'Transfer certificate', 'Conduct certificate from the last institution attended', 'Medical fitness certificate from a registered medical practitioner', 'Migration certificate for students from outside Karnataka'],
  pending: {
    fees: 'Current fee schedule and payment/refund instructions',
    dates: 'Current admission calendar, deadlines and academic calendar',
    intake: 'Current approved intake by programme and M.Sc specialty',
    syllabus: 'Current approved syllabus, academic structure and examination rules',
    clinical: 'Current clinical rotation schedule, named training partners and internship requirements',
    approvals: 'Current affiliation, recognition and approval orders with validity dates',
    placements: 'Current year-wise placement and higher-study data, cohort definitions and salary information approved for publication',
    privacy: 'Form data recipient, privacy notice, storage and retention policy'
  }
}

export const informationPages = {
  vision: { path: '/vision-mission', title: 'Vision & Mission', eyebrow: 'OUR PURPOSE', image: 'images/misc/abt.jpg', intro: 'Published institutional statements and objectives from SEA College of Nursing.', sections: [
    { title: 'Our vision', body: verifiedInformation.institution.vision },
    { title: 'Our mission', body: verifiedInformation.institution.mission },
    { title: 'Our goal', body: verifiedInformation.institution.goal },
    { title: 'Our motto', body: verifiedInformation.institution.motto },
    { title: 'Objectives published by the college', items: verifiedInformation.institution.objectives }
  ] },
  trustees: { path: '/trustees', title: 'Board of Trustees', eyebrow: 'LEADERSHIP', image: 'images/core-team/princi.jpg', intro: 'Trustee names and designations listed on the SEA College website.', sections: [
    { title: 'Published trustees', items: ['Sri A. Krishnappa — Founder, S.E.A.E.T.; Ex-Minister, Government of Karnataka', 'Mrs. Manjula Krishnappa — Chairperson, S.E.A. Group of Institutions', 'Mr. D.T. Srinivas — Secretary, S.E.A.E.T.; qualifications and prior roles listed on the official page', 'Mrs. Poornima K. Srinivas — C.E.O., S.E.A.E.T.; MLA-Hiriyur as listed on the site', 'Mrs. K. Anupama — Joint Secretary, S.E.A.E.T.', 'Prof. (Dr.) K. Viyyanna Rao — Director, SEA Group of Institutions'] },
    { title: 'Management confirmation needed', items: ['Confirm current appointments and exact titles.', 'Add biographies, qualifications and achievements only after approval.', 'Confirm publication permission for profile photographs.'], pending: true }
  ] },
  principal: { path: '/principal', title: 'Principal’s Message', eyebrow: 'LEADERSHIP', image: 'images/core-team/princi.jpg', intro: 'Dr. Hemam Sangeeta Devi is identified by the college as Principal, with RNRM and M.Sc. (N) credentials in Medical Surgical Nursing.', sections: [
    { title: 'Message from the Principal', body: 'The published message emphasizes equipping students with attitude, knowledge, skill and talent to provide quality care, and describes faculty support for nursing education and practice.' },
    { title: 'Published experience and contact', items: ['The college lists 17 years of experience in Medical Surgical Nursing.', 'Phone: +91 998 692 3185.', 'Email: seaclgeduinfo@seaedu.ac.in.'] },
    { title: 'Profile details to confirm', items: ['Current appointment and credentials', 'Updated professional biography and achievements', 'Approval to publish the current portrait and direct contact details'], pending: true }
  ] },
  foreign: { path: '/admissions/foreign-national', title: 'Foreign National Admissions', eyebrow: 'INTERNATIONAL APPLICANTS', image: 'images/gallery/gb1.jpg', intro: 'The college states that international applicants need an equivalency certificate from the Association of Indian Universities, New Delhi, followed by review by the Karnataka State Nursing Council and university.', sections: [
    { title: 'Published information', items: ['The stated requirement applies to GNM, B.Sc Nursing, Post Basic B.Sc Nursing and M.Sc Nursing.', 'The applicant’s qualification is assessed for equivalence to Indian Nursing Council requirements.'] },
    { title: 'Confirm with admissions', items: ['Current document checklist and application route', 'Current deadlines, fees and payment process', 'Visa or immigration guidance, if provided by the college', 'Current equivalency and registration steps'], pending: true }
  ] },
  results: { path: '/results', title: 'Results', eyebrow: 'ACADEMIC RECORD', image: 'images/gallery/gb2.jpg', intro: 'The public results page contains a 2020–2021 results table. It is historical information and should not be read as a current result.', sections: [
    { title: 'Published 2020–2021 figures', items: ['GNM: distinction 18.3%; first class 59%; pass 19.67%; remarks total 96.97%.', 'B.Sc Nursing: distinction 22.22%; first class 74.08%; pass 3.70%; remarks total 100%.', 'Post Basic B.Sc Nursing: distinction 22.3%; first class 27.7%; pass 50%; remarks total 100%.', 'M.Sc Nursing: the source says “Not written in the year of 2020–2021.”'] },
    { title: 'Newer results', body: 'Year-wise results after 2020–2021 were not found on the public results page.', pending: true }
  ] },
  placements: { path: '/placements', title: 'Placements', eyebrow: 'CAREER SUPPORT', image: 'images/clinical-facilities/c1.jpg', intro: 'The college website describes campus interviews and says it has 100% placement records every year. The claim needs a defined reporting period and cohort before being presented as a current statistic.', sections: [
    { title: 'Published placement information', items: ['Recruiters are described as visiting for campus interviews for final-year diploma and undergraduate students.', 'The page mentions Japan and Germany and OET/IELTS preparation for UK placement.', 'NIRF 2024 reports historical course-group placement counts and median salaries for specific graduating cohorts.'] },
    { title: 'Historical cohort data in SEA’s NIRF 2024 submission', items: ['UG 3-year group: 2020–21, 51 graduates, 31 placed, median salary ₹1,68,000, 20 in higher studies; 2021–22, 31 graduates, 21 placed, ₹1,92,000, 10 in higher studies; 2022–23, 23 graduates, 19 placed, ₹2,16,000, 4 in higher studies.', 'UG 4-year group: 2020–21, 27 graduates, 27 placed, median salary ₹2,22,000; 2021–22, 38 graduates, 38 placed, ₹2,28,000; 2022–23, 32 graduates, 30 placed, ₹2,28,000, 2 in higher studies.', 'PG 2-year group: 2020–21, 3 graduates, 3 placed, median salary ₹2,40,000; 2021–22, 0 graduates and 0 placed; 2022–23, 3 graduates, 3 placed, ₹2,40,000.'] },
    { title: 'Current report needed', items: ['Year and cohort for each placement statistic', 'Number eligible, number placed and calculation method', 'Approved recruiter names/logos and roles', 'Current higher-study figures and salary data, if approved'], pending: true }
  ] },
  clinical: { path: '/clinical-facilities', title: 'Clinical Facilities', eyebrow: 'PRACTICE & CARE', image: 'images/clinical-facilities/c1.jpg', intro: 'The college describes supervised patient-care learning and lists medical, surgical, obstetrical, anesthesiology, laboratory, pediatric, radiology, outpatient, ICU and OT services.', sections: [
    { title: 'Training details to confirm', items: ['Current hospital/clinical partner names and permission to publish', 'Programme-wise placement and rotation information', 'Clinical hours, supervision and internship requirements', 'Current hospital photographs and captions'], pending: true }
  ] },
  library: { path: '/facilities/library', title: 'Library', eyebrow: 'LEARNING RESOURCES', image: 'images/library/l1.jpg', intro: 'The college reports 4,000 books, 220 print journals (124 national and 96 international), 250+ e-resources, 100 journal back volumes and 240 theses and dissertations.', sections: [
    { title: 'Confirm current library details', items: ['Holdings and “as of” date', 'Opening hours, seating capacity and access rules', 'Current digital resources and RGUHS Helinet availability', 'Accessible services and current library photographs'], pending: true }
  ] },
  auditorium: { path: '/facilities/auditorium', title: 'Auditorium', eyebrow: 'CAMPUS FACILITIES', image: 'images/misc/aud1.jpg', intro: 'The homepage describes a spacious auditorium for meetings and college functions.', sections: [{ title: 'Details to confirm', items: ['Capacity, equipment and accessibility', 'Current events hosted and approved photographs'], pending: true }] },
  hostel: { path: '/facilities/hostel', title: 'Hostel', eyebrow: 'STUDENT LIFE', image: 'images/misc/hos1.jpg', intro: 'The college describes separate furnished boys’ and girls’ hostels and lists food, RO water, hot water, Wi-Fi, laundry, security and power backup. The hostel page also mentions a cafeteria, round-the-clock medical facilities and a separate hostel for international students.', sections: [{ title: 'Details to confirm', items: ['Current capacity, room types, fees and application process', 'Hostel rules, meal arrangements and contact person', 'Current separate boys’ and girls’ hostel photographs', 'Which listed amenities are currently available'], pending: true }] },
  computer: { path: '/facilities/computer-lab', title: 'Computer Lab', eyebrow: 'CAMPUS FACILITIES', image: 'images/misc/clb1.jpg', intro: 'The college describes updated hardware/software, Wi-Fi and computer learning for nursing education, research and health information systems.', sections: [{ title: 'Details to confirm', items: ['Current device/software inventory and capacity', 'Student access schedule and updated photographs'], pending: true }] },
  faq: { path: '/faq', title: 'Frequently Asked Questions', eyebrow: 'HELP & GUIDANCE', image: 'images/gallery/gb3.jpg', intro: 'A distinct FAQ page could not be confirmed from the site links reviewed.', sections: [{ title: 'Questions to confirm with the college', items: ['Which programmes are accepting applications?', 'What are the current eligibility rules and deadlines?', 'What documents should applicants prepare?', 'How can applicants confirm fees, hostel availability and clinical-training details?'], pending: true }] },
  help: { path: '/help-desk', title: 'Help Desk', eyebrow: 'CONTACT SUPPORT', image: 'images/slider/bg-3.jpg', intro: 'A distinct Help Desk destination or service process could not be verified.', sections: [{ title: 'Management details needed', items: ['Responsible office and contact person', 'Active phone/email and response hours', 'Topics handled and expected response process'], pending: true }] },
  support: { path: '/support', title: 'Support', eyebrow: 'CONTACT SUPPORT', image: 'images/slider/bg-3.jpg', intro: 'A distinct Support destination could not be verified from the public website.', sections: [{ title: 'Management details needed', items: ['Confirm whether this should be a separate page', 'Provide approved support contacts and service information'], pending: true }] }
}

export const labPages = [
  { slug: 'av-aids', title: 'AV Aids', image: 'images/misc/cl1.jpg', intro: 'The college describes audiovisual aids as instructional material intended to make learning situations clearer, more concrete and effective.', detail: 'The official page explains that these learning materials use hearing and sight to support instruction.', pending: ['Current AV equipment inventory', 'Student use and availability', 'Current photographs'] },
  { slug: 'fundamental-nursing', title: 'Fundamental of Nursing Lab', image: 'images/misc/fng.jpg', intro: 'The college describes patient simulators, CPR mannequins, a life-form hand simulator and 12 hospital beds arranged for nursing practice.', detail: 'The source says required articles are placed in cupboards for demonstrating nursing skills.', pending: ['Current equipment inventory and capacity', 'Student activities and supervision', 'Current photographs'] },
  { slug: 'anatomy', title: 'Anatomy Lab', image: 'images/misc/cl1.jpg', intro: 'The college describes anatomy and physiology learning, including cadaver-based dissection.', detail: 'The page describes learning anatomical relationships and practical functions of the human body.', pending: ['Confirm current teaching practice and equipment', 'Capacity and student-use details', 'Current photographs'] },
  { slug: 'nutrition-biochemistry', title: 'Nutrition & Bio-Chemistry Lab', image: 'images/misc/nbcl1.jpg', intro: 'The college describes nutrition utensils and charts and student assessment of nutritional needs and calorie requirements.', detail: 'The page also provides a general description of biochemistry.', pending: ['Current biochemistry equipment inventory', 'Practical activities and capacity', 'Current photographs'] },
  { slug: 'community', title: 'Community Health Nursing Lab', image: 'images/misc/cf1.jpg', intro: 'The college lists community bags, a maternity kit for screening tests, audiovisual aids, charts, flashcards, flipcharts and models.', detail: 'The source describes practice in the lab and community.', pending: ['Current inventory and schedule', 'Student activities and supervision', 'Current photographs'] },
  { slug: 'pediatric', title: 'Pediatric Lab', image: 'images/misc/msc3.jpg', intro: 'The Child Health Nursing Lab is equipped with pediatric mannequins and articles for demonstrating procedures related to child health care.', detail: 'The college says the lab helps students develop competence and skill in pediatric nursing procedures.', pending: ['Current equipment inventory and capacity', 'Student activities and supervision', 'Current photographs'] },
  { slug: 'obg', title: 'OBG Lab', image: 'images/misc/obg1.jpg', intro: 'The college lists supplies and equipment, practice manikins, a pregnancy manikin, pelvis and skull models in the OBG Lab.', detail: 'The lab is described as supporting practice and demonstration of nursing skills for mothers and neonates.', pending: ['Current equipment inventory and capacity', 'Student activities and supervision', 'Current photographs'] },
  { slug: 'computer', title: 'Computer Lab', image: 'images/misc/clb1.jpg', intro: 'SEA describes its Computer Lab as having updated hardware/software and Wi-Fi for nursing education, research and health information systems.', detail: 'The official page describes computer learning as supporting evidence-based nursing care and research activities.', pending: ['Current device and software inventory', 'Capacity and student access schedule', 'Current photographs'] },
  { slug: 'lecture-halls', title: 'Lecture Halls', image: 'images/gallery/gb3.jpg', intro: 'The homepage describes airy, spacious and well-ventilated lecture halls.', pending: ['Number of halls and student capacity', 'Audio-visual equipment and accessibility', 'Current photographs'] }
]

export const documents = [
  { title: 'NIRF 2024 report', href: 'https://seanursing.edu.in/pdf/NIRF-2024.pdf', localHref: `${import.meta.env.BASE_URL}assets/documents/NIRF-2024.pdf`, available: true },
  { title: 'NIRF 2023 report', href: 'https://seanursing.edu.in/pdf/NIRF-2023.pdf', localHref: `${import.meta.env.BASE_URL}assets/documents/NIRF-2023.pdf`, available: true },
  { title: 'NIRF 2022 report', href: 'https://seanursing.edu.in/pdf/NIRF-2022.pdf', localHref: `${import.meta.env.BASE_URL}assets/documents/NIRF-2022.pdf`, available: true },
  { title: 'Current prospectus and course brochures', pending: true },
  { title: 'Current admission application form and fee schedule', pending: true },
  { title: 'Current syllabus and curriculum documents', pending: true },
  { title: 'Current affiliation, recognition and approval documents', pending: true },
  { title: 'Annual reports and mandatory disclosures', pending: true }
]
