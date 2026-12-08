import campPhoto from "@/assets/medielixir/camp.png.asset.json";
import carePhoto from "@/assets/medielixir/care.png.asset.json";
import heroPhoto from "@/assets/medielixir/hero.png.asset.json";
import learningPhoto from "@/assets/medielixir/learning.png.asset.json";

export type EnquiryStatus = "New" | "Contacted" | "Resolved";
export type CampStatus = "Upcoming" | "Completed";
export type CollectionKey =
  | "benefits"
  | "services"
  | "camps"
  | "programs"
  | "gallery"
  | "testimonials"
  | "statistics";

export interface ManagedRecord {
  id: string;
  [key: string]: string | number | boolean;
}

export interface LegalSection {
  id: string;
  heading: string;
  body: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  status: EnquiryStatus;
  demo?: boolean;
}

export interface MedielixirContent {
  settings: {
    businessName: string;
    logoText: string;
    contactPerson: string;
    phone: string;
    email: string;
    address: string;
    description: string;
    copyright: string;
    facebook: string;
    instagram: string;
    linkedin: string;
    youtube: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    primaryText: string;
    primaryLink: string;
    secondaryText: string;
    secondaryLink: string;
    quickStats: { id: string; value: string; label: string }[];
  };
  about: {
    description: string;
    whoWeAre: string;
    mission: string;
    vision: string;
    commitment: string;
    image: string;
  };
  benefits: ManagedRecord[];
  services: ManagedRecord[];
  camps: ManagedRecord[];
  programs: ManagedRecord[];
  digital: {
    visible: boolean;
    patientVisible: boolean;
    patientTitle: string;
    patientDescription: string;
    androidStatus: string;
    iosStatus: string;
    earlyAccessText: string;
    earlyAccessUrl: string;
    lmsVisible: boolean;
    lmsTitle: string;
    lmsDescription: string;
    lmsButtonText: string;
    lmsUrl: string;
  };
  gallery: ManagedRecord[];
  testimonials: ManagedRecord[];
  statistics: ManagedRecord[];
  enquiries: Enquiry[];
  legal: {
    privacy: { visible: boolean; sections: LegalSection[] };
    terms: { visible: boolean; sections: LegalSection[] };
  };
  profile: {
    displayName: string;
    username: string;
    password: string;
  };
}

export const DEFAULT_CONTENT: MedielixirContent = {
  settings: {
    businessName: "Medielixir",
    logoText: "Medielixir",
    contactPerson: "RAMPRASAD KRISHNARAJ BHAT",
    phone: "9876543210",
    email: "support@medielixir.com",
    address: "Mumbai, Maharashtra, India",
    description:
      "Medielixir brings people and healthcare professionals together through thoughtful patient support, community initiatives, and continuing medical education.",
    copyright: "Copyright © 2026 Medielixir. All Rights Reserved.",
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
  },
  hero: {
    eyebrow: "YOUR HEALTH, OUR PRIORITY",
    title: "Empowering Better Healthcare Through Innovation & Care",
    description:
      "Medielixir brings together healthcare services, patient support, emergency safety solutions, and medical education to build healthier communities.",
    image: heroPhoto.url,
    primaryText: "Explore Our Services",
    primaryLink: "#services",
    secondaryText: "Contact Us",
    secondaryLink: "#contact",
    quickStats: [
      { id: "hero-stat-camps", value: "50+", label: "Medical camps" },
      { id: "hero-stat-patients", value: "5,000+", label: "Patients supported" },
      { id: "hero-stat-programs", value: "25+", label: "Healthcare programs" },
      { id: "hero-stat-professionals", value: "100+", label: "Medical professionals" },
    ],
  },
  about: {
    description:
      "Medielixir is a healthcare and digital health services initiative focused on making healthcare more accessible, organized, and effective. We work towards improving patient care, supporting healthcare professionals, promoting medical awareness, and strengthening community healthcare through thoughtful initiatives.",
    whoWeAre:
      "A healthcare initiative connecting people, care teams, and communities through practical support and education.",
    mission:
      "Make trusted healthcare support easier to access, understand, and coordinate for the communities we serve.",
    vision:
      "A healthier future where every community can take part in informed, compassionate care.",
    commitment:
      "We lead with empathy, respect, and a steady commitment to more connected community healthcare.",
    image: carePhoto.url,
  },
  benefits: [
    { id: "benefit-patient", title: "Patient-Centered Approach", description: "Care and support shaped around people, not processes.", icon: "heart", active: true },
    { id: "benefit-community", title: "Community Healthcare Focus", description: "Initiatives built with local needs and access in mind.", icon: "users", active: true },
    { id: "benefit-education", title: "Professional Medical Education", description: "Continuing learning for a connected care community.", icon: "book", active: true },
    { id: "benefit-access", title: "Accessible Healthcare Support", description: "Clear guidance that helps people navigate care.", icon: "hands", active: true },
    { id: "benefit-digital", title: "Innovative Digital Health Solutions", description: "Thoughtful technology that supports human care.", icon: "spark", active: true },
    { id: "benefit-commitment", title: "Commitment to Better Healthcare", description: "A practical, long-term focus on healthier communities.", icon: "shield", active: true },
  ],
  services: [
    { id: "service-camps", title: "Medical Camps", description: "Bringing preventive health checks and awareness closer to local communities.", detail: "We organize community healthcare camps, health screening initiatives, medical awareness activities, and preventive healthcare programs in partnership with healthcare professionals.", image: campPhoto.url, icon: "cross", active: true },
    { id: "service-patient", title: "Patient Care & Medication Management", description: "Practical coordination and guidance for patients and caregivers.", detail: "Patient care coordination, medication management support, healthcare assistance, and clear patient awareness resources help people feel more supported through their care journey.", image: carePhoto.url, icon: "heart", active: true },
    { id: "service-emergency", title: "Emergency Safety Support", description: "Helping communities build awareness and preparedness.", detail: "We share emergency preparedness awareness, community safety information, and coordination guidance to help people understand the steps available during urgent situations.", image: heroPhoto.url, icon: "shield", active: true },
    { id: "service-cme", title: "Continuing Medical Education", description: "Learning programs that support healthcare professionals.", detail: "Our continuing medical education initiatives include doctor training, healthcare workshops, and professional knowledge-sharing programs for a stronger care community.", image: learningPhoto.url, icon: "book", active: true },
    { id: "service-digital", title: "Digital Health Services", description: "Technology-enabled initiatives that make care more connected.", detail: "We develop digital healthcare initiatives and information-management approaches that support accessible patient guidance and more coordinated care.", image: heroPhoto.url, icon: "mobile", active: true },
    { id: "service-community", title: "Healthcare Community Programs", description: "Bringing patients, professionals, and communities together.", detail: "Community health awareness, patient education, and healthcare professional engagement help build trusted relationships across the healthcare community.", image: campPhoto.url, icon: "users", active: true },
  ],
  camps: [
    { id: "camp-andheri", title: "Community Wellness & Screening Camp", location: "Andheri East, Mumbai", date: "2027-01-18", description: "A neighborhood day focused on basic health screenings and practical wellness guidance.", details: "A community-focused screening camp with general health checks, preventive wellness conversations, and patient guidance in partnership with local healthcare professionals.", image: campPhoto.url, status: "Upcoming", active: true },
    { id: "camp-thane", title: "Family Health Awareness Day", location: "Thane West, Maharashtra", date: "2027-02-08", description: "Health awareness and preventive care resources for families and caregivers.", details: "An accessible family health event with awareness sessions, guidance on preventive care, and community conversations led by healthcare professionals.", image: carePhoto.url, status: "Upcoming", active: true },
    { id: "camp-dadar", title: "Heart Health Community Camp", location: "Dadar, Mumbai", date: "2026-11-16", description: "A community initiative focused on heart-health awareness and early screening.", details: "This completed camp brought residents together for basic health screening, heart-health awareness, and conversations about when to seek professional care.", image: heroPhoto.url, status: "Completed", active: true },
    { id: "camp-navi-mumbai", title: "Healthy Neighbourhood Camp", location: "Vashi, Navi Mumbai", date: "2026-10-04", description: "Local health checks and simple, actionable wellness information.", details: "A completed neighborhood camp offering basic health checks, health education, and signposting to appropriate local care resources.", image: campPhoto.url, status: "Completed", active: true },
    { id: "camp-powai", title: "Community Care & Awareness Camp", location: "Powai, Mumbai", date: "2026-09-20", description: "A community day for patient support and preventive healthcare awareness.", details: "Residents joined healthcare professionals for preventive health conversations, basic screening support, and guidance for patients and caregivers.", image: carePhoto.url, status: "Completed", active: true },
  ],
  programs: [
    { id: "program-awareness", title: "Community Health Awareness", description: "Accessible conversations that help communities make informed health choices.", image: campPhoto.url, active: true },
    { id: "program-preventive", title: "Preventive Healthcare Initiative", description: "Encouraging early awareness, regular checks, and practical prevention.", image: carePhoto.url, active: true },
    { id: "program-patient", title: "Patient Support Program", description: "Guidance for patients and caregivers navigating everyday care needs.", image: heroPhoto.url, active: true },
    { id: "program-doctor", title: "Doctor Education Workshop", description: "Professional learning and knowledge sharing for healthcare teams.", image: learningPhoto.url, active: true },
    { id: "program-medication", title: "Medication Awareness Program", description: "Clear, responsible information to support medication understanding.", image: carePhoto.url, active: true },
  ],
  digital: {
    visible: true,
    patientVisible: true,
    patientTitle: "Medielixir Patient App",
    patientDescription: "Your healthcare companion, designed to make patient support, healthcare information, and care management more accessible.",
    androidStatus: "Coming Soon",
    iosStatus: "Coming Soon",
    earlyAccessText: "Get early access",
    earlyAccessUrl: "#contact",
    lmsVisible: true,
    lmsTitle: "Doctor Education LMS Portal",
    lmsDescription: "An online learning platform designed to support doctors and healthcare professionals through continuing medical education and professional development programs.",
    lmsButtonText: "Access portal",
    lmsUrl: "#contact",
  },
  gallery: [
    { id: "gallery-camp-1", title: "Care, close to home", category: "Medical Camps", image: campPhoto.url, active: true },
    { id: "gallery-care-1", title: "A listening moment", category: "Community", image: carePhoto.url, active: true },
    { id: "gallery-learning-1", title: "Learning together", category: "Workshops", image: learningPhoto.url, active: true },
    { id: "gallery-camp-2", title: "Community screening day", category: "Medical Camps", image: heroPhoto.url, active: true },
    { id: "gallery-care-2", title: "Patient-first support", category: "Community", image: carePhoto.url, active: true },
    { id: "gallery-learning-2", title: "Knowledge in action", category: "Workshops", image: learningPhoto.url, active: true },
    { id: "gallery-camp-3", title: "A healthier neighbourhood", category: "Medical Camps", image: campPhoto.url, active: true },
    { id: "gallery-community-3", title: "Connected care teams", category: "Community", image: heroPhoto.url, active: true },
  ],
  testimonials: [
    { id: "testimonial-1", name: "Ananya Desai", designation: "Community participant", quote: "The health camp made it easier for our family to ask questions and understand what to do next.", image: carePhoto.url, active: true, demo: true },
    { id: "testimonial-2", name: "Dr. Rohan Mehta", designation: "General physician", quote: "The education sessions create a thoughtful space for professionals to share knowledge and learn together.", image: learningPhoto.url, active: true, demo: true },
    { id: "testimonial-3", name: "Priya Kulkarni", designation: "Caregiver", quote: "Having clear guidance helped me feel more confident supporting my father through his care routine.", image: carePhoto.url, active: true, demo: true },
    { id: "testimonial-4", name: "Dr. Neha Iyer", designation: "Healthcare professional", quote: "I appreciate the focus on practical, community-centred healthcare initiatives.", image: learningPhoto.url, active: true, demo: true },
    { id: "testimonial-5", name: "Aarav Shah", designation: "Community volunteer", quote: "The team made health information feel approachable and welcoming for everyone who attended.", image: campPhoto.url, active: true, demo: true },
  ],
  statistics: [
    { id: "stat-camps", value: 50, suffix: "+", label: "Medical camps organized", active: true },
    { id: "stat-patients", value: 5000, suffix: "+", label: "Patients reached", active: true },
    { id: "stat-professionals", value: 100, suffix: "+", label: "Healthcare professionals", active: true },
    { id: "stat-programs", value: 25, suffix: "+", label: "Healthcare programs", active: true },
  ],
  enquiries: [
    { id: "ME-26001", name: "Aditi Sharma", email: "aditi.sharma@example.com", phone: "9876501234", subject: "Community medical camp", message: "We would like to learn about hosting a health camp in our neighbourhood.", date: "2026-12-05", status: "New", demo: true },
    { id: "ME-26002", name: "Dr. Arjun Nair", email: "arjun.nair@example.com", phone: "9812345670", subject: "CME workshop partnership", message: "Please share more information about upcoming doctor education programs.", date: "2026-12-03", status: "Contacted", demo: true },
    { id: "ME-26003", name: "Meera Patil", email: "meera.patil@example.com", phone: "9920345678", subject: "Patient support information", message: "I am looking for information about care coordination for my parent.", date: "2026-11-29", status: "New", demo: true },
    { id: "ME-26004", name: "Siddharth Rao", email: "siddharth.rao@example.com", phone: "9820112233", subject: "Digital health platform", message: "I would like to hear when the patient app is available.", date: "2026-11-26", status: "Resolved", demo: true },
    { id: "ME-26005", name: "Nisha Fernandes", email: "nisha.fernandes@example.com", phone: "9892001122", subject: "Volunteer enquiry", message: "How can healthcare professionals support your community programs?", date: "2026-11-22", status: "Contacted", demo: true },
  ],
  legal: {
    privacy: {
      visible: true,
      sections: [
        { id: "privacy-intro", heading: "Introduction", body: "This Privacy Policy explains how Medielixir handles information when you visit this website or contact us. We aim to be clear about the information submitted through our website and how it is used." },
        { id: "privacy-collect", heading: "Information We Collect", body: "If you use the contact form, we may receive the name, email address, phone number, subject, and message you choose to provide. Basic technical information may also be processed by the service that hosts this website." },
        { id: "privacy-use", heading: "How Information Is Used", body: "Information submitted through the contact form is used to review and respond to your enquiry, follow up on a request, and improve our communication. We do not use this demo website to collect medical records or provide clinical care." },
        { id: "privacy-protection", heading: "Data Protection", body: "We take reasonable care with information shared with us. This website is a frontend demonstration and does not provide a secure medical-record system; please do not submit sensitive health information through the contact form." },
        { id: "privacy-third-party", heading: "Third-Party Services", body: "The website may be hosted by third-party infrastructure providers. This page does not claim that Medielixir uses a particular certification, security standard, or regulatory compliance program." },
        { id: "privacy-storage", heading: "Cookies and Local Storage", body: "This demonstration may use browser local storage to remember website content and demo admin settings on your device. Clearing browser storage removes this locally saved demonstration data." },
        { id: "privacy-rights", heading: "User Rights", body: "You may contact us to ask about information you have submitted or request that we correct or remove it. We will review requests in context and respond using the contact details provided." },
        { id: "privacy-contact", heading: "Contact Information", body: "For privacy questions, contact support@medielixir.com or write to Medielixir, Mumbai, Maharashtra, India." },
        { id: "privacy-updates", heading: "Policy Updates", body: "We may update this policy when our website or practices change. The latest version will be shown on this page with its current content." },
      ],
    },
    terms: {
      visible: true,
      sections: [
        { id: "terms-intro", heading: "Introduction", body: "These Terms of Use apply when you visit the Medielixir website. By using the website, you agree to use it responsibly and in accordance with these terms." },
        { id: "terms-website", heading: "Website Usage", body: "You may use this website to learn about Medielixir's initiatives and to contact us. Do not misuse the website, interfere with its operation, or submit unlawful or misleading information." },
        { id: "terms-health-info", heading: "Healthcare Information Disclaimer", body: "Website content is provided for general informational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment." },
        { id: "terms-medical-advice", heading: "Medical Advice Disclaimer", body: "Always seek the advice of a qualified healthcare professional about a medical condition or treatment. Never disregard professional advice or delay seeking it because of information on this website. If you believe you are experiencing an emergency, contact local emergency services." },
        { id: "terms-digital", heading: "Digital Services", body: "References to the Medielixir Patient App and Doctor Education LMS Portal describe planned or illustrative services unless a page clearly states that a service is available. Placeholder links are not an offer of clinical care." },
        { id: "terms-ip", heading: "Intellectual Property", body: "Unless otherwise indicated, the text and design presented on this website are provided by Medielixir for its informational use. You may not reproduce materials in a misleading way or claim them as your own." },
        { id: "terms-liability", heading: "Limitation of Liability", body: "To the extent permitted by applicable law, Medielixir is not responsible for loss arising from reliance on general website information, service interruptions, or third-party content. Nothing in these terms removes rights that cannot be limited by law." },
        { id: "terms-links", heading: "External Links", body: "External links are provided for convenience. Medielixir does not control and is not responsible for the content or practices of external websites." },
        { id: "terms-changes", heading: "Changes to Terms", body: "We may update these terms as the website evolves. Continued use of the website after changes are posted means you accept the updated terms." },
        { id: "terms-contact", heading: "Contact Information", body: "Questions about these terms can be sent to support@medielixir.com or to Medielixir, Mumbai, Maharashtra, India." },
      ],
    },
  },
  profile: { displayName: "Medielixir Admin", username: "admin", password: "Admin@123" },
};

export const ADMIN_SESSION_KEY = "medielixir-admin-session";
export const CONTENT_STORAGE_KEY = "medielixir-site-content-v1";