import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Stethoscope,
  Scissors,
  Baby,
  Ear,
  Microscope,
  Bone,
  Heart,
  FlaskConical,
} from "lucide-react";

const departments = [
  {
    icon: Stethoscope,
    name: "General Medicine",
    description: "Comprehensive diagnosis and treatment of adult diseases",
  },
  {
    icon: Scissors,
    name: "General Surgery",
    description: "Advanced surgical procedures with minimal invasion",
  },
  {
    icon: Baby,
    name: "Gynecology",
    description: "Complete women's health and maternity care",
  },
  {
    icon: Heart,
    name: "Pediatrics",
    description: "Specialized healthcare for infants and children",
  },
  {
    icon: Ear,
    name: "ENT",
    description: "Ear, nose, and throat specialist treatments",
  },
  {
    icon: Microscope,
    name: "Dermatology",
    description: "Skin, hair, and nail disorder treatments",
  },
  {
    icon: Bone,
    name: "Orthopaedics",
    description: "Bone, joint, and muscle care specialists",
  },
  {
    icon: FlaskConical,
    name: "Diagnostics",
    description: "Lab, X-Ray, Ultrasound & imaging services",
  },
];

const Departments = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="departments" className="section-padding">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Specialized <span className="gradient-text">Departments</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We offer comprehensive healthcare services across multiple specialties,
            ensuring you receive the best care under one roof.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map((dept, index) => (
            <motion.div
              key={dept.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card rounded-2xl p-6 card-hover border border-border cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl hospital-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <dept.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                {dept.name}
              </h3>
              <p className="text-muted-foreground text-sm">{dept.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Departments;
