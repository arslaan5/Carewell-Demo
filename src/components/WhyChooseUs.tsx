import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Clock,
  Heart,
  Shield,
  DollarSign,
  Award,
  Users,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Experienced Doctors",
    description: "30+ specialized doctors with decades of combined experience",
  },
  {
    icon: Clock,
    title: "24/7 Emergency Care",
    description: "Round-the-clock emergency services for critical care",
  },
  {
    icon: Shield,
    title: "Advanced Equipment",
    description: "Latest medical technology for accurate diagnosis & treatment",
  },
  {
    icon: DollarSign,
    title: "Affordable Treatment",
    description: "Quality healthcare at prices that don't burden you",
  },
  {
    icon: Heart,
    title: "Patient-First Approach",
    description: "Personalized care tailored to your unique health needs",
  },
  {
    icon: Award,
    title: "Trusted Reputation",
    description: "15+ years of trusted service to the Bhopal community",
  },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium mb-4">
            Why Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose <span className="gradient-text">Carewell Hospital</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We combine expertise, technology, and compassion to deliver
            exceptional healthcare experiences.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-card rounded-2xl p-6 card-hover border border-border overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 hospital-gradient opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
              
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
