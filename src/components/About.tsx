import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle, Award, Users, Building } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    "State-of-the-art medical equipment",
    "24/7 emergency care services",
    "Experienced & compassionate staff",
    "Patient-centered approach",
    "Modern diagnostic facilities",
    "Affordable treatment options",
  ];

  return (
    <section id="about" className="section-padding bg-muted/30">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center" ref={ref}>
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium mb-4">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Your Trusted Partner in{" "}
              <span className="gradient-text">Healthcare Excellence</span>
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              For over 15 years, Carewell Multispeciality Hospital has been at the 
              forefront of providing exceptional healthcare services to the people of 
              Bhopal and surrounding regions. Our commitment to excellence, combined 
              with our compassionate approach, makes us the preferred choice for 
              families seeking quality medical care.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              We believe in treating not just the illness, but the whole person. Our 
              team of dedicated healthcare professionals works tirelessly to ensure 
              every patient receives personalized care in a comfortable environment.
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              {
                icon: Award,
                value: "15+",
                label: "Years of Excellence",
                color: "bg-primary/10 text-primary",
              },
              {
                icon: Users,
                value: "50,000+",
                label: "Patients Treated",
                color: "bg-accent/10 text-accent",
              },
              {
                icon: Building,
                value: "12+",
                label: "Departments",
                color: "bg-secondary text-secondary-foreground",
              },
              {
                icon: Award,
                value: "30+",
                label: "Expert Doctors",
                color: "bg-primary/10 text-primary",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="bg-card rounded-2xl p-6 card-hover border border-border"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center mb-4`}
                >
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
