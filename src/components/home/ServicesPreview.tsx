import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Stethoscope, Sparkles, CircleDot, Target, Sun, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "General Checkup",
    description: "Comprehensive dental examination for optimal oral health.",
    icon: Stethoscope,
  },
  {
    title: "Teeth Cleaning",
    description: "Professional scaling and polishing for clean, healthy teeth.",
    icon: Sparkles,
  },
  {
    title: "Tooth Filling",
    description: "Quality fillings to restore damaged or decayed teeth.",
    icon: CircleDot,
  },
  {
    title: "Root Canal",
    description: "Pain-free root canal therapy to save infected teeth.",
    icon: Target,
  },
  {
    title: "Teeth Whitening",
    description: "Professional whitening for a brighter, confident smile.",
    icon: Sun,
  },
  {
    title: "Dental Implants",
    description: "Permanent tooth replacement that looks natural.",
    icon: Plus,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function ServicesPreview() {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-width">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-4">
            Comprehensive Dental Care
          </h2>
          <p className="text-muted-foreground">
            From routine checkups to advanced treatments, we provide complete dental solutions tailored to your needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group p-6 md:p-8 rounded-2xl bg-card border border-border/50 shadow-dental-card hover:shadow-dental-md transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Button asChild variant="outline" size="lg">
            <Link to="/services">
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
