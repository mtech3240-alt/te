import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CLINIC_INFO, getWhatsAppLink } from "@/lib/constants";
import heroImage from "@/assets/hero-dental.jpg";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Modern dental clinic interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
      </div>

      {/* Animated Tooth Element */}
      <motion.div
        className="absolute right-10 top-1/3 w-64 h-64 opacity-10 hidden lg:block"
        animate={{
          rotate: [0, 5, -5, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg viewBox="0 0 100 120" fill="currentColor" className="w-full h-full text-primary">
          <path d="M50 5 C30 5 20 20 20 35 C20 50 25 60 25 80 C25 95 30 115 35 115 C40 115 42 100 45 85 C47 75 50 75 50 75 C50 75 53 75 55 85 C58 100 60 115 65 115 C70 115 75 95 75 80 C75 60 80 50 80 35 C80 20 70 5 50 5 Z" />
        </svg>
      </motion.div>

      {/* Content */}
      <div className="container-width relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Professional Dental Care in Jhelum
            </span>
          </motion.div>

          <motion.h1
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {CLINIC_INFO.name}
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {CLINIC_INFO.tagline}
          </motion.p>

          <motion.p
            className="text-base text-muted-foreground/80 mb-8 max-w-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Experience gentle, caring dental treatments with modern technology. Your comfort and smile are our top priorities.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button asChild variant="hero" size="xl">
              <a href={getWhatsAppLink("Hello! I'd like to book an appointment.")} target="_blank" rel="noopener noreferrer">
                Book Appointment
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
            <Button asChild variant="whatsapp" size="xl">
              <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5" />
                WhatsApp Now
              </a>
            </Button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            className="flex items-center gap-6 mt-12 pt-8 border-t border-border/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-primary">1000+</p>
              <p className="text-xs text-muted-foreground">Happy Patients</p>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-primary">10+</p>
              <p className="text-xs text-muted-foreground">Years Experience</p>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-center">
              <p className="font-display text-2xl font-bold text-primary">5★</p>
              <p className="text-xs text-muted-foreground">Google Rating</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
