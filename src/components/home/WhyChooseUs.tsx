import { motion } from "framer-motion";
import { Award, Shield, Heart, Microscope, Wallet, Calendar } from "lucide-react";

const features = [
  {
    title: "Expert Care",
    description: "Qualified dental professional with years of experience in modern dentistry.",
    icon: Award,
  },
  {
    title: "Sterilized Equipment",
    description: "100% sterilized instruments and strict hygiene protocols for your safety.",
    icon: Shield,
  },
  {
    title: "Gentle Approach",
    description: "Comfortable, pain-free treatments with a focus on patient care.",
    icon: Heart,
  },
  {
    title: "Modern Technology",
    description: "Latest dental equipment and techniques for accurate diagnosis.",
    icon: Microscope,
  },
  {
    title: "Affordable Prices",
    description: "Quality dental care at reasonable prices accessible to everyone.",
    icon: Wallet,
  },
  {
    title: "Easy Appointments",
    description: "Quick scheduling via WhatsApp for your convenience.",
    icon: Calendar,
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding">
      <div className="container-width">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-6">
              Your Trusted Dental Care Partner
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              At Dr. Talha Dental Clinic, we combine expertise with compassion to deliver exceptional dental care. Our commitment to hygiene, modern techniques, and patient comfort sets us apart.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.slice(0, 4).map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className={`p-6 rounded-2xl bg-card border border-border/50 shadow-dental-card ${
                  index === 0 || index === 5 ? "col-span-2 sm:col-span-1" : ""
                }`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4, boxShadow: "var(--shadow-md)" }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
