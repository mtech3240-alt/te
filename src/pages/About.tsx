import { motion } from "framer-motion";
import { ArrowRight, Award, Users, Clock, Heart, Shield, CheckCircle } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { CLINIC_INFO, getWhatsAppLink } from "@/lib/constants";

const milestones = [
  { year: "2014", title: "Clinic Established", description: "Started serving the community of Jhelum" },
  { year: "2017", title: "Expanded Services", description: "Added advanced dental treatments" },
  { year: "2020", title: "Modern Equipment", description: "Upgraded to latest dental technology" },
  { year: "2024", title: "1000+ Patients", description: "Milestone of trusted patient care" },
];

const values = [
  { icon: Heart, title: "Patient-First Care", description: "Every decision is made with your comfort and health in mind." },
  { icon: Shield, title: "Strict Hygiene", description: "100% sterilized equipment and rigorous safety protocols." },
  { icon: Award, title: "Excellence", description: "Committed to delivering the highest quality dental care." },
  { icon: Users, title: "Community Trust", description: "Proud to serve families across Jhelum with integrity." },
];

export default function About() {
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
            <span className="text-primary font-medium text-sm uppercase tracking-wider">About Us</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-2 mb-6">
              Your Trusted Dental Care Partner in Jhelum
            </h1>
            <p className="text-lg text-muted-foreground">
              {CLINIC_INFO.name} is dedicated to providing exceptional dental care with a gentle, patient-focused approach. We believe everyone deserves a healthy, beautiful smile.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-width">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded with a vision to provide quality dental care accessible to everyone in Jhelum, Dr. Talha Dental Clinic has grown to become a trusted name in dental health.
                </p>
                <p>
                  Our clinic combines modern dental technology with compassionate care, ensuring every patient receives personalized treatment in a comfortable, welcoming environment.
                </p>
                <p>
                  We understand that visiting the dentist can be stressful for many people. That's why we've created a calm, friendly atmosphere where your comfort is our priority. Our gentle approach to dental care has helped thousands of patients overcome their dental anxiety.
                </p>
              </div>

              <div className="flex items-center gap-6 mt-8">
                <div className="text-center">
                  <p className="font-display text-3xl font-bold text-primary">10+</p>
                  <p className="text-sm text-muted-foreground">Years Experience</p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div className="text-center">
                  <p className="font-display text-3xl font-bold text-primary">1000+</p>
                  <p className="text-sm text-muted-foreground">Happy Patients</p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div className="text-center">
                  <p className="font-display text-3xl font-bold text-primary">15+</p>
                  <p className="text-sm text-muted-foreground">Treatments</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    className="p-6 rounded-2xl bg-card border border-border/50 shadow-dental-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -4 }}
                  >
                    <span className="text-2xl font-display font-bold text-primary">{milestone.year}</span>
                    <h3 className="font-medium text-foreground mt-2">{milestone.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{milestone.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-width">
          <motion.div
            className="text-center max-w-2xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Values</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              What Drives Us Every Day
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="p-6 rounded-2xl bg-card border border-border/50 shadow-dental-card text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="section-padding">
        <div className="container-width">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Commitment</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
                What You Can Expect From Us
              </h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                "Thorough examination and honest diagnosis",
                "Clear explanation of all treatment options",
                "Gentle, pain-minimized procedures",
                "100% sterilized instruments every time",
                "Affordable pricing with no hidden fees",
                "Flexible appointment scheduling",
                "Follow-up care and guidance",
                "Modern equipment and techniques",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </motion.div>
              ))}
            </div>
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
              Ready to Experience Quality Dental Care?
            </h2>
            <p className="text-muted-foreground mb-8">
              Contact us today to schedule your appointment. We look forward to welcoming you to our clinic.
            </p>
            <Button asChild variant="whatsapp" size="xl">
              <a href={getWhatsAppLink("Hello! I'd like to learn more about your clinic.")} target="_blank" rel="noopener noreferrer">
                Contact on WhatsApp
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
