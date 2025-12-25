import { motion } from "framer-motion";
import { ArrowRight, Stethoscope, Sparkles, CircleDot, Target, Minus, Sun, Plus, AlignCenter, Star } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { getWhatsAppLink } from "@/lib/constants";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Stethoscope,
  Sparkles,
  CircleDot,
  Target,
  Minus,
  Sun,
  Plus,
  AlignCenter,
  Star,
};

const services = [
  {
    id: "general-checkup",
    title: "General Checkup",
    description: "Comprehensive dental examination and consultation for maintaining optimal oral health. Regular checkups help identify issues early before they become serious problems.",
    icon: "Stethoscope",
    features: ["Oral examination", "X-rays if needed", "Treatment planning", "Preventive advice"],
  },
  {
    id: "teeth-cleaning",
    title: "Teeth Cleaning",
    description: "Professional scaling and polishing to remove plaque, tartar, and stains. Keep your teeth healthy and your smile bright with regular cleaning.",
    icon: "Sparkles",
    features: ["Plaque removal", "Tartar scaling", "Polishing", "Gum assessment"],
  },
  {
    id: "tooth-filling",
    title: "Tooth Filling",
    description: "Quality dental fillings to restore damaged or decayed teeth to their natural function. We use modern materials for durable, natural-looking results.",
    icon: "CircleDot",
    features: ["Cavity treatment", "Composite fillings", "Amalgam options", "Pain-free procedure"],
  },
  {
    id: "root-canal",
    title: "Root Canal Treatment",
    description: "Pain-free root canal therapy to save infected teeth and relieve discomfort. Modern techniques ensure comfortable, effective treatment.",
    icon: "Target",
    features: ["Infection removal", "Tooth preservation", "Pain relief", "Crown placement"],
  },
  {
    id: "tooth-extraction",
    title: "Tooth Extraction",
    description: "Safe and gentle tooth removal with minimal discomfort and quick recovery. When preservation isn't possible, extraction is done with utmost care.",
    icon: "Minus",
    features: ["Painless extraction", "Quick procedure", "Aftercare guidance", "Fast recovery"],
  },
  {
    id: "teeth-whitening",
    title: "Teeth Whitening",
    description: "Professional whitening treatments for a brighter, more confident smile. Achieve noticeable results safely under professional supervision.",
    icon: "Sun",
    features: ["Professional bleaching", "Safe procedure", "Lasting results", "Home care tips"],
  },
  {
    id: "dental-implants",
    title: "Dental Implants",
    description: "Permanent tooth replacement solutions that look and function like natural teeth. The gold standard for replacing missing teeth.",
    icon: "Plus",
    features: ["Permanent solution", "Natural appearance", "Strong & durable", "Bone preservation"],
  },
  {
    id: "orthodontics",
    title: "Orthodontics",
    description: "Braces and aligners for straightening teeth and correcting bite issues. Achieve the perfect alignment for a beautiful smile.",
    icon: "AlignCenter",
    features: ["Teeth alignment", "Bite correction", "Various options", "All ages welcome"],
  },
  {
    id: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    description: "Enhance your smile with veneers, bonding, and other aesthetic treatments. Transform your smile with our cosmetic solutions.",
    icon: "Star",
    features: ["Veneers", "Bonding", "Smile makeover", "Aesthetic solutions"],
  },
];

export default function Services() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-b from-secondary/30 to-background">
        <div className="container-width">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Services</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-2 mb-6">
              Complete Dental Care Solutions
            </h1>
            <p className="text-lg text-muted-foreground">
              From routine checkups to advanced treatments, we offer a comprehensive range of dental services to keep your smile healthy and beautiful.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-width">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Star;
              return (
                <motion.div
                  key={service.id}
                  className="group p-6 md:p-8 rounded-2xl bg-card border border-border/50 shadow-dental-card hover:shadow-dental-md transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="h-7 w-7 text-primary" />
                  </div>
                  
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-5 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary/5">
        <div className="container-width">
          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Need a Dental Consultation?
            </h2>
            <p className="text-muted-foreground mb-8">
              Contact us today to discuss your dental needs. We'll help you find the right treatment for your smile.
            </p>
            <Button asChild variant="whatsapp" size="xl">
              <a href={getWhatsAppLink("Hello! I'd like to book an appointment for dental treatment.")} target="_blank" rel="noopener noreferrer">
                Book Appointment on WhatsApp
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
