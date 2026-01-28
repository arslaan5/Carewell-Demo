import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import doctor1 from "@/assets/doctor-1.jpg";
import doctor2 from "@/assets/doctor-2.jpg";
import doctor3 from "@/assets/doctor-3.jpg";
import doctor4 from "@/assets/doctor-4.jpg";

const doctors = [
  {
    name: "Dr. Rajesh Sharma",
    specialty: "General Medicine",
    experience: "18+ Years",
    image: doctor1,
  },
  {
    name: "Dr. Priya Patel",
    specialty: "Gynecology",
    experience: "12+ Years",
    image: doctor2,
  },
  {
    name: "Dr. Anil Verma",
    specialty: "Orthopaedics",
    experience: "20+ Years",
    image: doctor3,
  },
  {
    name: "Dr. Sneha Gupta",
    specialty: "General Surgery",
    experience: "10+ Years",
    image: doctor4,
  },
];

const Doctors = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="doctors" className="section-padding bg-muted/30">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium mb-4">
            Our Team
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Meet Our <span className="gradient-text">Expert Doctors</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our team of highly qualified and experienced doctors is dedicated to
            providing the best medical care with compassion and expertise.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doctor, index) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card rounded-2xl overflow-hidden card-hover border border-border"
            >
              <div className="relative overflow-hidden">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {doctor.name}
                </h3>
                <p className="text-primary font-medium text-sm mb-2">
                  {doctor.specialty}
                </p>
                <p className="text-muted-foreground text-sm">
                  {doctor.experience} Experience
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Doctors;
