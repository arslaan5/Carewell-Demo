import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Mail, Clock, AlertCircle } from "lucide-react";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="section-padding bg-muted/30">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium mb-4">
            Get in Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Contact & <span className="gradient-text">Location</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We're here to help. Reach out to us for appointments, queries, or emergencies.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Emergency Banner */}
            <div className="bg-destructive/10 border border-destructive/20 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-destructive/20 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    24/7 Emergency Helpline
                  </h3>
                  <a
                    href="tel:+917551234567"
                    className="text-2xl font-bold text-destructive hover:underline"
                  >
                    +91 755-123-4567
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-card rounded-2xl p-6 border border-border">
                <MapPin className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Address</h3>
                <p className="text-muted-foreground text-sm">
                  123 Healthcare Avenue,<br />
                  Near City Mall, Arera Colony,<br />
                  Bhopal, MP 462001
                </p>
              </div>

              <div className="bg-card rounded-2xl p-6 border border-border">
                <Phone className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Phone</h3>
                <p className="text-muted-foreground text-sm">
                  Reception: +91 755-123-4567<br />
                  Appointment: +91 755-123-4568
                </p>
              </div>

              <div className="bg-card rounded-2xl p-6 border border-border">
                <Mail className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Email</h3>
                <p className="text-muted-foreground text-sm">
                  info@carewellhospital.com<br />
                  appointments@carewellhospital.com
                </p>
              </div>

              <div className="bg-card rounded-2xl p-6 border border-border">
                <Clock className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Hours</h3>
                <p className="text-muted-foreground text-sm">
                  OPD: 9:00 AM - 8:00 PM<br />
                  Emergency: 24/7
                </p>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-[400px] lg:h-full min-h-[400px] rounded-2xl overflow-hidden border border-border"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117252.90693579368!2d77.35089871640623!3d23.210613899999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c428f8fd68fbd%3A0x2155716d572d4f8!2sBhopal%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1704800000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Carewell Hospital Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
