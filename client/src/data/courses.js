import { resolveLocalImage, slugify } from '@/lib/courses.js';
export const QUALIFICATIONS = [
  'MBBS',
  'BDS',
  'BAMS / BHMS',
  'MD / MS',
  'MDS',
  'Diploma in Medicine',
  'Nursing / Allied Health',
  'Aesthetic Medicine Professional',
  'Other',
];
export const CITIES = [
  'Delhi / NCR',
  'Mumbai',
  'Bangalore',
  'Chennai',
  'Hyderabad',
  'Kolkata',
  'Pune',
  'Ahmedabad',
  'Jaipur',
  'Lucknow',
  'Chandigarh',
  'Other',
];
export const EMPTY_ENROLL_FORM = {
  name: '',
  email: '',
  phone: '',
  qualification: '',
  address: '',
  location: '',
};
export const FALLBACK_COURSES = [
  {
    course_name: 'Online Certificate Course in Cosmetology',
    duration: '3 Months',
    mode: 'Online',
    fee: '₹20,000 + Taxes',
    eligible: ['MBBS Doctors', 'BDS Doctors', 'AYUSH Doctors', 'Beginners'],
    curriculum: [
      {
        title: 'Basic Skin & Hair Science',
        image: 'images/basic_skin_hair_science.jpg',
      },
      {
        title: 'Skin anatomy and physiology',
        image: 'images/skin_anatomy_physiology.jpg',
      },
      {
        title: 'Skin types and analysis',
        image: 'images/skin_types_analysis.jpg',
      },
      {
        title: 'Hair anatomy and physiology',
        image: 'images/hair_anatomy_physiology.jpg',
      },
      {
        title: 'Hair growth cycle',
        image: 'images/hair_growth_cycle.jpg',
      },
      {
        title: 'Common skin and hair disorders',
        image: 'images/skin_hair_disorders.jpg',
      },
      {
        title: 'Aesthetic Skin Science',
        image: 'images/aesthetic_skin_science.jpg',
      },
      {
        title: 'Acne, pigmentation, melasma, dark circles',
        image: 'images/acne_pigmentation.jpg',
      },
      {
        title: 'Chemical peels (types, protocols)',
        image: 'images/chemical_peels.jpg',
      },
      {
        title: 'PRP & GFC basics',
        image: 'images/prp_gfc.jpg',
      },
      {
        title: 'Basic aesthetic procedures',
        image: 'images/basic_aesthetic_procedures.jpg',
      },
      {
        title: 'Consultation & clinic setup',
        image: 'images/consultation_clinic_setup.jpg',
      },
    ],
  },
  {
    course_name: 'Certificate Course in Cosmetology',
    duration: '3 Months',
    mode: 'Hybrid',
    fee: '₹55,000 + Taxes',
    eligible: ['MBBS Doctors', 'BDS Doctors', 'AYUSH Doctors', 'Beginners'],
    curriculum: [
      {
        title: 'Skin & Hair Science',
        image: 'images/skin_hair_science.jpg',
      },
      {
        title: 'Aesthetic Skin Science',
        image: 'images/aesthetic_skin.jpg',
      },
      {
        title: 'Chemical Peels (Superficial to Deep)',
        image: 'images/deep_chemical_peels.jpg',
      },
      {
        title: 'PRP / GFC protocols',
        image: 'images/prp_protocols.jpg',
      },
      {
        title: 'Basic procedures',
        image: 'images/basic_procedures.jpg',
      },
      {
        title: 'Consultation & treatment planning',
        image: 'images/treatment_planning.jpg',
      },
      {
        title: 'Clinic setup & hygiene',
        image: 'images/clinic_hygiene.jpg',
      },
      {
        title: 'Hands-on training: peels, PRP',
        image: 'images/hands_on_peels_prp.jpg',
      },
    ],
  },
  {
    course_name: 'PG Diploma in Facial Aesthetics',
    duration: '4 Months',
    mode: 'Online / Offline',
    fee: '₹25,000 - ₹65,000 + Taxes',
    eligible: ['MBBS Doctors', 'BDS Doctors', 'Practitioners'],
    curriculum: [
      {
        title: 'Facial anatomy & aging',
        image: 'images/facial_anatomy_aging.jpg',
      },
      {
        title: 'Botox (techniques, dosage)',
        image: 'images/botox_techniques.jpg',
      },
      {
        title: 'Dermal fillers',
        image: 'images/dermal_fillers.jpg',
      },
      {
        title: 'Threads',
        image: 'images/threads.jpg',
      },
      {
        title: 'PRP / Mesotherapy',
        image: 'images/mesotherapy.jpg',
      },
      {
        title: 'Advanced chemical peels',
        image: 'images/advanced_peels.jpg',
      },
      {
        title: 'Laser basics',
        image: 'images/laser_basics.jpg',
      },
      {
        title: 'Acne & scar management',
        image: 'images/acne_scars.jpg',
      },
      {
        title: 'Hands-on: Botox, fillers, threads',
        image: 'images/hands_on_injectables.jpg',
      },
    ],
  },
  {
    course_name: 'Fellowship in Facial Aesthetics',
    duration: '6 Months',
    mode: 'Online / Offline',
    fee: '₹35,000 - ₹80,000 + GST',
    eligible: ['Medical Professionals'],
    curriculum: [
      {
        title: 'Skin & Hair science',
        image: 'images/skin_hair.jpg',
      },
      {
        title: 'Chemical peels (advanced)',
        image: 'images/advanced_peel.jpg',
      },
      {
        title: 'Skin rejuvenation treatments',
        image: 'images/skin_rejuvenation.jpg',
      },
      {
        title: 'Hair treatments & trichology',
        image: 'images/trichology.jpg',
      },
      {
        title: 'Mesotherapy',
        image: 'images/mesotherapy.jpg',
      },
      {
        title: 'Laser treatments',
        image: 'images/laser_treatment.jpg',
      },
      {
        title: 'Electrocautery',
        image: 'images/electrocautery.jpg',
      },
      {
        title: 'Body contouring',
        image: 'images/body_contouring.jpg',
      },
      {
        title: 'PRP techniques',
        image: 'images/prp.jpg',
      },
      {
        title: 'Botox & fillers',
        image: 'images/botox_fillers.jpg',
      },
      {
        title: 'Threads',
        image: 'images/thread_lift.jpg',
      },
      {
        title: 'Clinic setup & marketing',
        image: 'images/clinic_marketing.jpg',
      },
    ],
  },
  {
    course_name: 'Master Course in Blepharoplasty',
    duration: '2 Days',
    mode: 'Hands-on',
    fee: '₹75,000 + GST',
    eligible: ['Doctors'],
    curriculum: [
      {
        title: 'Eyelid anatomy',
        image: 'images/eyelid_anatomy.jpg',
      },
      {
        title: 'Patient selection',
        image: 'images/patient_selection.jpg',
      },
      {
        title: 'Surgical techniques',
        image: 'images/blepharoplasty_surgery.jpg',
      },
      {
        title: 'Pre & post-operative care',
        image: 'images/post_op_care.jpg',
      },
      {
        title: 'Complications management',
        image: 'images/complications.jpg',
      },
      {
        title: 'Hands-on surgical training',
        image: 'images/surgical_training.jpg',
      },
    ],
  },
  {
    course_name: 'Master Course in Fat Grafting',
    duration: 'Short-term',
    mode: 'Hands-on',
    fee: 'USD 900',
    eligible: ['Doctors'],
    curriculum: [
      {
        title: 'Fat harvesting',
        image: 'images/fat_harvesting.jpg',
      },
      {
        title: 'Processing techniques',
        image: 'images/fat_processing.jpg',
      },
      {
        title: 'Injection techniques',
        image: 'images/fat_injection.jpg',
      },
      {
        title: 'Facial applications',
        image: 'images/facial_application.jpg',
      },
      {
        title: 'Complications management',
        image: 'images/fat_complications.jpg',
      },
      {
        title: 'Hands-on training',
        image: 'images/fat_training.jpg',
      },
    ],
  },
  {
    course_name: 'Master Course in Hair Transplant',
    duration: '3 Days',
    mode: 'Hands-on',
    fee: '₹75,000 + Taxes',
    eligible: ['Doctors'],
    curriculum: [
      {
        title: 'Hair anatomy',
        image: 'images/hair_anatomy.jpg',
      },
      {
        title: 'FUE technique',
        image: 'images/fue_technique.jpg',
      },
      {
        title: 'Graft handling',
        image: 'images/graft_handling.jpg',
      },
      {
        title: 'Implantation techniques',
        image: 'images/hair_implantation.jpg',
      },
      {
        title: 'Hairline design',
        image: 'images/hairline_design.jpg',
      },
      {
        title: 'Complications management',
        image: 'images/hair_complications.jpg',
      },
      {
        title: 'Hands-on practice',
        image: 'images/hair_training.jpg',
      },
    ],
  },
  {
    course_name: 'Master Course in Dimpleplasty',
    duration: '1 Day',
    mode: 'Hands-on',
    fee: '₹40,000 + GST',
    eligible: ['Doctors'],
    curriculum: [
      {
        title: 'Facial anatomy',
        image: 'images/facial_anatomy.jpg',
      },
      {
        title: 'Patient selection',
        image: 'images/patient_selection.jpg',
      },
      {
        title: 'Surgical technique',
        image: 'images/dimploplasty.jpg',
      },
      {
        title: 'Post-op care',
        image: 'images/post_op.jpg',
      },
      {
        title: 'Complications',
        image: 'images/complications.jpg',
      },
      {
        title: 'Hands-on demo',
        image: 'images/demo.jpg',
      },
    ],
  },
  {
    course_name: 'Skin Therapist Signature Series',
    duration: '1 Month + 1 Week Practical',
    mode: 'Online / Offline',
    fee: '₹25,000 - ₹55,000 + Taxes',
    eligible: ['Therapists', 'Nurses', 'Salon Professionals', 'Beginners'],
    curriculum: [
      {
        title: 'Skin & hair anatomy',
        image: 'images/skin_hair_anatomy.jpg',
      },
      {
        title: 'Safety & hygiene',
        image: 'images/safety_hygiene.jpg',
      },
      {
        title: 'Facial techniques',
        image: 'images/facial_techniques.jpg',
      },
      {
        title: 'Chemical peels',
        image: 'images/chemical_peel.jpg',
      },
      {
        title: 'Advanced aesthetic treatments',
        image: 'images/advanced_aesthetic.jpg',
      },
      {
        title: 'Electrotherapy devices',
        image: 'images/electrotherapy.jpg',
      },
      {
        title: 'Hair & scalp treatments',
        image: 'images/hair_scalp.jpg',
      },
      {
        title: 'Body contouring',
        image: 'images/body_contouring.jpg',
      },
      {
        title: 'Client management',
        image: 'images/client_management.jpg',
      },
      {
        title: 'Business & marketing',
        image: 'images/marketing.jpg',
      },
      {
        title: 'Hands-on training',
        image: 'images/hands_on.jpg',
      },
    ],
  },
  {
    course_name: 'MFA Course',
    subTitle: 'Master in Facial Aesthetics & Clinical Cosmetology Track',
    parentCourse: 'MFA Course',
    isParentCourse: true,
    badge: 'Flagship Master Course',
    duration: 'Modular 3-4 Days / Comprehensive Track',
    location: 'Delhi',
    mode: 'Live Model Hands-On',
    fee: 'EMI Option Available',
    eligible: ['Doctors', 'Dentists', 'Nurses', 'Medical Professionals'],
    coverImage: '/home1/Mastership-in-Facial-Aesthetics.png',
    subCourses: [
      {
        name: 'Masters in Semi-Permanent Makeup (PMU)',
        slug: 'masters-in-semi-permanent-makeup-pmu',
        duration: '3 Days Extensive Course',
        location: 'Delhi',
        image: '/home1/Permanent-Makeup.jpg',
      },
      {
        name: 'Masters in Injectable Course',
        slug: 'masters-in-injectable-course',
        duration: '4 Days Extensive Course',
        location: 'Delhi',
        image: '/home1/Mastership-in-Facial-Aesthetics.png',
      },
      {
        name: 'Certificate in Clinical Cosmetology',
        subtitle: 'Aesthetic Skin Technician Course',
        slug: 'certificate-in-clinical-cosmetology',
        duration: '4 Days Extensive Course',
        location: 'Delhi',
        badge: 'Govt. of India Certificate Provided',
        image: '/home1/Clinical-Cosmetology-1.jpg',
      },
    ],
    curriculum: [
      {
        title: 'Module 1: Masters in Semi-Permanent Makeup (PMU)',
        image: '/home1/Permanent-Makeup.jpg',
        subTopics: [
          'Eyebrow Techniques: Microblading, Ombré, Powder & Combo Brows',
          'Eyebrow Mapping, Pigment Selection & Stroke Patterns',
          'Lip Neutralization & Lip Blush, Scalp Micropigmentation (Dot & Line Method)',
          'BB Glow Therapy, Stretch Mark Camouflage & Correction of Botched PMU',
          'Hands-on on Latex Sheets, Fruits & Live Models with Needle Handling',
        ],
      },
      {
        title: 'Module 2: Masters in Injectable Course',
        image: '/home1/Mastership-in-Facial-Aesthetics.png',
        subTopics: [
          'Day 1: Botulinum Toxin — Facial Anatomy, Basic to Advanced Botox, Live Hands-on',
          'Day 2: Threads — Mono & Cog Threads Overview, Insertion Training & Live Model Hands-on',
          'Day 3: Derma Fillers — Hyaluronic Fillers, Forehead, Cheek, Lips, Tear Trough, Jawline',
          'Day 4: PRP, GFC, Exosomes & Mesotherapy — Growth Factor Science, Spin/Activation & Face/Scalp Live Practice',
        ],
      },
      {
        title: 'Module 3: Certificate in Clinical Cosmetology (Aesthetic Skin Technician)',
        image: '/home1/Clinical-Cosmetology-1.jpg',
        subTopics: [
          'Day 1: Skin Science & Chemical Peels Formulations & Protocols',
          'Day 2: Lasers & Light Therapies (Laser Toning, Tattoo, Mole/Skin Tag & Hair Reduction)',
          'Day 3: Advanced Medi-Facials (HydraFacial, Carbon Laser, Korean Glass, Exosome, Fire & Ice)',
          'Day 4: Body Contouring & Non-Surgical Tech (HIFU, MNRF, Cool Sculpting Fat Reduction)',
        ],
      },
    ],
  },
  {
    course_name: 'Masters in Semi-Permanent Makeup (PMU)',
    parentCourse: 'MFA Course',
    isMfaCourse: true,
    badge: 'MFA Course Track',
    duration: '3 Days Extensive Course',
    location: 'Delhi',
    mode: 'Live Model Hands-On',
    fee: 'EMI Option Available',
    eligible: ['Doctors', 'Dentists', 'Nurses', 'Medical Professionals'],
    coverImage: '/home1/Permanent-Makeup.jpg',
    curriculum: [
      {
        title: 'Curriculum Highlights: Brow & Lip Artistry',
        image: '/home1/Permanent-Makeup.jpg',
        subTopics: [
          'Eyebrow Techniques: Microblading, Ombré, Powder, Combo',
          'Eyebrow Mapping, Pigment Selection, Stroke Patterns',
          'Lip Neutralization & Lip Blush',
        ],
      },
      {
        title: 'Scalp Micropigmentation & Skin Camouflage',
        image: '/home1/Laser-Light-Hair-Removal.png',
        subTopics: [
          'Scalp Micropigmentation: Dot & Line Method',
          'Stretch Mark Camouflage',
          'BB Glow Therapy',
          'Correction of Botched PMU Work',
        ],
      },
      {
        title: 'Professional Hands-on Clinical Training',
        image: '/home1/Clinical-Cosmetology-1.jpg',
        subTopics: [
          'Practice on Latex Sheets & Fruits',
          'Live Model Practice under Faculty Supervision',
          'Machine & Needle Handling, Needle Depth & Speed Protocols',
          'Color Theory & Pigmentology',
        ],
      },
      {
        title: 'Safety, Ethics & Practice Growth',
        image: '/home1/young-woman-lies-with-closed-eyes-cosmetologist-making-procedure.jpg',
        subTopics: [
          'Sterilization & Hygiene Protocols',
          'Branding, Marketing & Ethics for PMU Artists',
          'Certification & Portfolio Development',
        ],
      },
    ],
  },
  {
    course_name: 'Masters in Injectable Course',
    parentCourse: 'MFA Course',
    isMfaCourse: true,
    badge: 'MFA Course Track',
    duration: '4 Days Extensive Course',
    location: 'Delhi',
    mode: 'Live Model Hands-On',
    fee: 'EMI Option Available',
    eligible: ['Doctors', 'Dentists', 'Nurses', 'Medical Professionals'],
    coverImage: '/home1/Mastership-in-Facial-Aesthetics.png',
    curriculum: [
      {
        title: 'Day 1 - Botulinum Toxin',
        image: '/home1/Mastership-in-Facial-Aesthetics.png',
        subTopics: [
          'Facial Anatomy & Skin Layer Analysis',
          "Botox for Basic Indications (Forehead, Glabella, Crow's feet)",
          'Advanced Botox Applications (Masseter, Neck bands, Micro-botox)',
          'Live Demo & Hands-on Practice',
        ],
      },
      {
        title: 'Day 2 - Threads',
        image: '/home1/cosmetic-surgery-img2-2025.jpg',
        subTopics: [
          'Threads Overview: Mono & Cog Threads',
          'Theory: Mechanism of Action, Indications & Contraindications',
          'Practical Training on Thread Insertion vectors',
          'Live Model Hands-On for Threads',
        ],
      },
      {
        title: 'Day 3 - Derma Fillers',
        image: '/home1/young-woman-lies-with-closed-eyes-cosmetologist-making-procedure.jpg',
        subTopics: [
          'Hyaluronic Acid Fillers Rheology & Product Selection',
          'Techniques: Forehead, Cheek Augmentation',
          'Nasolabial Fold, Tear Trough Jawline Contouring',
          'Lip Augmentation, Hand Fillers & Skin Rejuvenation with Fillers',
          'Hands-On Practice on Patients',
        ],
      },
      {
        title: 'Day 4 - PRP, GFC, Exosomes & Mesotherapy',
        image: '/home1/Laser-Light-Therapy-Treatment.png',
        subTopics: [
          'Platelet Biology & Growth Factor Science',
          'PRP Processing: Single/Double Spin, Activation Protocols',
          'Applications: Skin Rejuvenation, Hair Restoration, Dental Aesthetics',
          'GFC, Exosome Therapy & Mesotherapy Techniques',
          'Live Practice for Face & Scalp',
        ],
      },
    ],
  },
  {
    course_name: 'Certificate in Clinical Cosmetology',
    subTitle: 'Aesthetic Skin Technician Course',
    parentCourse: 'MFA Course',
    isMfaCourse: true,
    badge: 'Govt. Certified',
    certificateBadge: 'Govt. of India Certificate Provided',
    duration: '4 Days Extensive Course',
    location: 'Delhi',
    mode: 'Live Model Hands-On',
    fee: 'EMI Option Available',
    eligible: ['Doctors', 'Dentists', 'Nurses', 'Medical Professionals'],
    coverImage: '/home1/Clinical-Cosmetology-1.jpg',
    curriculum: [
      {
        title: 'Day 1 - Skin Science & Peels',
        image: '/home1/Clinical-Cosmetology-1.jpg',
        subTopics: [
          'Skin Types & Diagnosing Skin Conditions',
          'Chemical Peels: Indications & Techniques (Superficial to Medium depth)',
          'Skin Care Formulations & Post-peel Protocols',
        ],
      },
      {
        title: 'Day 2 - Lasers & Light Therapies',
        image: '/home1/Laser-Light-Hair-Removal.png',
        subTopics: [
          'Laser Toning & Skin Rejuvenation',
          'Tattoo Removal Techniques with Q-Switched Nd:YAG',
          'Mole & Skin Tag Removal procedures',
          'Laser Hair Reduction protocols',
        ],
      },
      {
        title: 'Day 3 - Advanced Medi-Facials',
        image: '/home1/young-woman-lies-with-closed-eyes-cosmetologist-making-procedure.jpg',
        subTopics: [
          'HydraFacial deep cleanse and serum infusion',
          'Carbon Laser Facial (Hollywood Glow)',
          'Korean Glass Facial formulation',
          'Exosome Facial, Snail Facial, Fire & Ice Facial',
          'Laser Facial Protocols',
        ],
      },
      {
        title: 'Day 4 - Body Contouring & Non-Surgical Tech',
        image: '/home1/cosmetic-surgery-img2-2025.jpg',
        subTopics: [
          'HIFU (High-Intensity Focused Ultrasound) for Face & Neck lifting',
          'MNRF (Microneedling Radiofrequency) for Scars & Skin tightening',
          'Cool Sculpting: Non-Invasive Fat Reduction',
        ],
      },
    ],
  },
].map((item) => {
  const r = item.coverImage
    ? resolveLocalImage(item.coverImage)
    : item.curriculum?.[0]?.image
      ? resolveLocalImage(item.curriculum[0].image)
      : '';
  return {
    ...item,
    slug: item.slug || slugify(item.course_name),
    coverImage: r,
    curriculum: (item.curriculum ?? []).map((item2) => ({
      ...item2,
      image: resolveLocalImage(item2.image),
      subTopics: Array.isArray(item2.subTopics) ? item2.subTopics : [],
    })),
  };
});
