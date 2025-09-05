import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Briefcase, GraduationCap, Calendar, MapPin, Award, FileBadge2 } from 'lucide-react'

const experiences = [
  {
    type: 'work',
    title: 'Web Developer Intern',
    company: 'Vulture Lines Tech Management Pvt. Ltd',
    location: 'Puducherry, India',
    duration: 'Aug 2025 – Sept 2025',
    description: 'Contributed to the development of an LMS Portal using React.js, Node.js, and MySQL. Designed and optimized UI components for better user experience. Implemented REST API integration for smooth frontend-backend communication.',
    technologies: ['React.js', 'Node.js', 'MySQL', 'REST API']
  },
  {
    type: 'work',
    title: 'Java Development Intern',
    company: 'Code Alpha',
    location: 'Remote',
    duration: 'July 2025 – Aug 2025',
    description: 'Built a Student Grade Tracker and Hotel Reservation System using Java and database integration. Designed an AI-powered Chatbot with basic NLP for automated queries. Strengthened problem-solving and object-oriented programming skills.',
    technologies: ['Java', 'Database', 'NLP', 'OOP']
  },
  {
    type: 'education',
    title: 'Bachelor of Technology (B.Tech) in Computer Science and Engineering',
    company: 'Achariya College of Engineering and Technology',
    location: 'Puducherry',
    duration: '2022 – 2026',
    description: 'CGPA: 8.14 / 10',
    technologies: []
  },
  {
    type: 'education',
    title: 'Higher Secondary Certificate (HSC) – Computer Science Stream',
    company: 'Immaculate Heart of Mary Higher Secondary School',
    location: 'Puducherry',
    duration: '2021 – 2022',
    description: 'Percentage: 80%',
    technologies: []
  },
  {
    type: 'education',
    title: 'Secondary School Leaving Certificate (SSLC)',
    company: 'Divine English High School',
    location: 'Puducherry',
    duration: '2019 – 2020',
    description: 'Percentage: 82%',
    technologies: []
  }
]

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-5" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-primary">
            Experience & Education
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            My journey through professional experiences and educational achievements 
            that shaped my skills and expertise.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-primary opacity-30" />
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative flex items-start gap-8"
              >
                {/* Timeline icon */}
                <div className="relative z-10 w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
                  {exp.type === 'work' ? (
                    <Briefcase className="h-6 w-6 text-primary-foreground" />
                  ) : (
                    <GraduationCap className="h-6 w-6 text-primary-foreground" />
                  )}
                </div>

                {/* Content card */}
                <div className="flex-1 min-w-0">
                  <Card className="glass hover:shadow-xl hover:shadow-primary/10 transition-all duration-500">
                    <CardHeader className="pb-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <CardTitle className="text-xl text-gradient-secondary">
                          {exp.title}
                        </CardTitle>
                        <Badge 
                          variant={exp.type === 'work' ? 'default' : 'secondary'}
                          className="w-fit"
                        >
                          {exp.type === 'work' ? 'Experience' : 'Education'}
                        </Badge>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4" />
                          <span className="font-medium text-foreground">{exp.company}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span>{exp.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{exp.duration}</span>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="pt-0">
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {exp.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <Badge 
                            key={tech} 
                            variant="outline" 
                            className="text-xs border-primary/30 text-primary hover:bg-primary/10 transition-colors duration-300"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      {/* Certifications & Achievements Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mt-20 mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-primary">
          Certifications & Achievements
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
          Recognitions and certifications that highlight my commitment to learning and excellence.
        </p>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="glass p-6 rounded-lg text-left col-span-2 group hover:shadow-glow hover:scale-[1.02] transition-all duration-300"
          >
            <div className="flex items-center gap-2 mb-2">
              <Award className="text-yellow-400 animate-bounce h-6 w-6" />
              <h3 className="text-lg font-semibold text-gradient-secondary">Achievements</h3>
            </div>
            <ul className="list-disc pl-5 text-left text-muted-foreground space-y-1">
              <li>2nd Runner-Up – Technovate for India Conclave 2024 (Times of India & Talrop).</li>
              <li>Best Team Award – CareNest Project, National-Level Hackathon (ACET).</li>
              <li>Best Project Winner – Eureka 2.0, Achariya College of Engineering & Technology.</li>
              <li>Presented Research Paper – DST-SERB International Conference.</li>
              <li>1st Prize – English Debate Competition, Talent Day (ACET).</li>
            </ul>
          </motion.div>
          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            viewport={{ once: true }}
            className="glass p-6 rounded-lg text-left col-span-2 group hover:shadow-glow hover:scale-[1.02] transition-all duration-300"
          >
            <div className="flex items-center gap-2 mb-2">
              <FileBadge2 className="text-blue-400 animate-spin h-6 w-6" />
              <h3 className="text-lg font-semibold text-gradient-secondary">Certifications</h3>
            </div>
            <ul className="list-disc pl-5 text-left text-muted-foreground space-y-1">
              <li>Java Programming Internship – CodeAlpha (2025)</li>
              <li>Web Development Internship – Vulture Lines Tech Management Pvt. Ltd. (2025)</li>
              <li>HTML & CSS Course – GUVI (2025)</li>
              <li>Figma Fundamentals – Simplilearn (2025)</li>
              <li>Masterclass in MERN Full-Stack Development – Novitech (2025)</li>
              <li>MongoDB Atlas Administrator Path Certificate – MongoDB (2024)</li>
              <li>Eureka 2.0 & 4.0 Participation Certificate – ACET (2024)</li>
              <li>Introduction to Cybersecurity – Cisco Networking Academy (2024)</li>
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}