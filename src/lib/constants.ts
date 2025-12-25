export const CLINIC_INFO = {
  name: "Dr. Talha Dental Clinic",
  phone: "03364705190",
  whatsappNumber: "923364705190", // International format for WhatsApp
  tagline: "Your Smile, Our Priority",
  description: "Professional dental care in Jhelum with a commitment to excellence, hygiene, and patient comfort.",
  location: "Jhelum, Pakistan",
  social: {
    instagram: "https://www.instagram.com/dr_talha_liaquat",
    facebook: "https://www.facebook.com/p/Dr-Talha-Dental-Clinic-Jhelum-100090630822552/",
  },
  mapEmbed: `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3348.2613182748323!2d73.7171393!3d32.944109499999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391f91041703ea8f%3A0xb9bf58afcd4e8e05!2sDr.%20Talha%20Dental%20Clinic%20-%20Jhelum!5e0!3m2!1sen!2s!4v1766559717892!5m2!1sen!2s`,
};

export const SERVICES = [
  {
    id: "general-checkup",
    title: "General Checkup",
    description: "Comprehensive dental examination and consultation for maintaining optimal oral health.",
    icon: "Stethoscope",
  },
  {
    id: "teeth-cleaning",
    title: "Teeth Cleaning",
    description: "Professional scaling and polishing to remove plaque and prevent gum disease.",
    icon: "Sparkles",
  },
  {
    id: "tooth-filling",
    title: "Tooth Filling",
    description: "Quality dental fillings to restore damaged or decayed teeth to their natural function.",
    icon: "CircleDot",
  },
  {
    id: "root-canal",
    title: "Root Canal Treatment",
    description: "Pain-free root canal therapy to save infected teeth and relieve discomfort.",
    icon: "Target",
  },
  {
    id: "tooth-extraction",
    title: "Tooth Extraction",
    description: "Safe and gentle tooth removal with minimal discomfort and quick recovery.",
    icon: "Minus",
  },
  {
    id: "teeth-whitening",
    title: "Teeth Whitening",
    description: "Professional whitening treatments for a brighter, more confident smile.",
    icon: "Sun",
  },
  {
    id: "dental-implants",
    title: "Dental Implants",
    description: "Permanent tooth replacement solutions that look and function like natural teeth.",
    icon: "Plus",
  },
  {
    id: "orthodontics",
    title: "Orthodontics",
    description: "Braces and aligners for straightening teeth and correcting bite issues.",
    icon: "AlignCenter",
  },
  {
    id: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    description: "Enhance your smile with veneers, bonding, and other aesthetic treatments.",
    icon: "Star",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Ahmed Khan",
    rating: 5,
    text: "Excellent service and very professional staff. Dr. Talha made my dental experience comfortable and pain-free. Highly recommended!",
  },
  {
    id: 2,
    name: "Fatima Ali",
    rating: 5,
    text: "The clinic is very clean and hygienic. The doctor explained everything clearly and the treatment was gentle. Very happy with the results.",
  },
  {
    id: 3,
    name: "Muhammad Hassan",
    rating: 5,
    text: "Best dental clinic in Jhelum. Modern equipment and friendly atmosphere. My whole family comes here for dental care.",
  },
  {
    id: 4,
    name: "Ayesha Malik",
    rating: 5,
    text: "Professional, caring, and skilled. The teeth whitening treatment gave me amazing results. Thank you, Dr. Talha!",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Expert Care",
    description: "Qualified dental professional with years of experience in modern dentistry.",
    icon: "Award",
  },
  {
    title: "Sterilized Equipment",
    description: "100% sterilized instruments and strict hygiene protocols for your safety.",
    icon: "Shield",
  },
  {
    title: "Gentle Approach",
    description: "Comfortable, pain-free treatments with a focus on patient care.",
    icon: "Heart",
  },
  {
    title: "Modern Technology",
    description: "Latest dental equipment and techniques for accurate diagnosis and treatment.",
    icon: "Microscope",
  },
  {
    title: "Affordable Prices",
    description: "Quality dental care at reasonable prices accessible to everyone.",
    icon: "Wallet",
  },
  {
    title: "Easy Appointments",
    description: "Quick scheduling via WhatsApp for your convenience.",
    icon: "Calendar",
  },
];

export function getWhatsAppLink(message?: string): string {
  const baseUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}`;
  if (message) {
    return `${baseUrl}?text=${encodeURIComponent(message)}`;
  }
  return baseUrl;
}

export function getAppointmentWhatsAppLink(name: string, phone: string, message: string): string {
  const formattedMessage = `Hello Dr. Talha Dental Clinic!

Name: ${name}
Phone: ${phone}

Message: ${message}

I would like to book an appointment.`;
  
  return getWhatsAppLink(formattedMessage);
}
