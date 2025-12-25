import { useState } from "react";
import { motion } from "framer-motion";
import { Send, User, Phone, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getAppointmentWhatsAppLink } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";

export function AppointmentForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.phone.trim()) {
      toast({
        title: "Please fill in required fields",
        description: "Name and phone number are required.",
        variant: "destructive",
      });
      return;
    }

    const whatsappLink = getAppointmentWhatsAppLink(
      formData.name.trim(),
      formData.phone.trim(),
      formData.message.trim() || "I would like to book an appointment."
    );
    
    window.open(whatsappLink, "_blank");
    
    toast({
      title: "Redirecting to WhatsApp",
      description: "You're being redirected to send your appointment request.",
    });
  };

  return (
    <section className="section-padding bg-primary/5">
      <div className="container-width">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Book Appointment</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-6">
              Schedule Your Visit Today
            </h2>
            <p className="text-muted-foreground mb-6 text-lg">
              Ready to take the first step towards a healthier smile? Fill out the form and we'll connect with you on WhatsApp to confirm your appointment.
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                </span>
                Quick response within hours
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                </span>
                Flexible appointment times
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                </span>
                No hidden charges or fees
              </li>
            </ul>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-card rounded-3xl p-8 md:p-10 shadow-dental-card border border-border/50"
            >
              <div className="space-y-5">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="pl-12 h-12 rounded-xl bg-secondary/50 border-border/50 focus:border-primary"
                    maxLength={100}
                    required
                  />
                </div>

                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="tel"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="pl-12 h-12 rounded-xl bg-secondary/50 border-border/50 focus:border-primary"
                    maxLength={20}
                    required
                  />
                </div>

                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
                  <Textarea
                    placeholder="Your Message (optional)"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="pl-12 pt-4 min-h-[120px] rounded-xl bg-secondary/50 border-border/50 focus:border-primary resize-none"
                    maxLength={500}
                  />
                </div>

                <Button type="submit" variant="whatsapp" size="xl" className="w-full">
                  <Send className="h-5 w-5" />
                  Send on WhatsApp
                </Button>
              </div>

              <p className="text-xs text-muted-foreground text-center mt-4">
                By submitting, you'll be redirected to WhatsApp to send your appointment request.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
