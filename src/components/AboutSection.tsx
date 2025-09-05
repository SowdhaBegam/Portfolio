import { motion } from 'framer-motion'
import { Card } from './ui/card'
import { Badge } from './ui/badge'
import { Code, Palette, Database, Globe, Figma, Cpu, Users, MessageCircle } from 'lucide-react'

const skills = [
  { icon: Cpu, name: "Frontend Development", level: 95, color: "text-neon-blue" },
  { icon: Database, name: "Backend Development", level: 90, color: "text-neon-purple" },
  { icon: Palette, name: "UI/UX Design", level: 88, color: "text-neon-pink" },
  { icon: Globe, name: "Full-Stack", level: 92, color: "text-neon-blue" },
  { icon: Figma, name: "Design Tools", level: 85, color: "text-neon-purple" },
  { icon: Code, name: "Problem Solving", level: 94, color: "text-neon-pink" },
  { icon: Users, name: "Team Collaboration", level: 96, color: "text-neon-purple" },
  { icon: MessageCircle, name: "Communication", level: 97, color: "text-neon-blue" },
]

const technologies = [
  "HTML","CSS","JavaScript","React.js", "TypeScript", "Node.js","Express.js","Python", "MongoDB", 
  "Java","Figma", "Adobe Creative Suite",
  "Tailwind CSS", "Vite","REST APIs"
]

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-secondary">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            I’m Sowdha Begam, a passionate Final-Year Computer Science Engineering student with a strong interest in Full-Stack Development and UI/UX Design. Skilled in React, Node.js, Tailwind CSS, JavaScript, and Java. I enjoy transforming ideas into impactful digital solutions that are both functional and user-friendly. With a problem-solving mindset and creativity, my goal is to build modern applications that enhance user experiences and contribute meaningfully to the tech world.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Profile Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="glass p-8 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500">
              <div className="flex items-center gap-6 mb-6">
                <div className="w-24 h-24 rounded-full bg-gradient-primary flex items-center justify-center text-4xl font-bold">
                  SB
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-2">Sowdha Begam S</h3>
                  <p className="text-muted-foreground">Full-Stack Developer & Designer</p>
                </div>
              </div>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Blending code and creativity to craft modern, responsive applications — transforming ideas into seamless, user-friendly digital experiences.
              </p>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Experience:</span>
                  <span className="ml-2 font-semibold">Fresher(Final Year Student)</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Projects:</span>
                  <span className="ml-2 font-semibold">5+ Academic & Personal Projects</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Location:</span>
                  <span className="ml-2 font-semibold">India</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Status:</span>
                  <span className="ml-2 font-semibold text-neon-blue">Available for Internship & Full-Time Roles</span>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Skills Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-6 text-gradient-primary">Skills & Expertise</h3>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <skill.icon className={`h-5 w-5 ${skill.color}`} />
                      <span className="font-medium">{skill.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-primary rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                      viewport={{ once: true }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-semibold mb-8 text-gradient-secondary">Technologies I Work With</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <Badge 
                  variant="secondary" 
                  className="glass px-4 py-2 text-sm font-medium hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                >
                  {tech}
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}