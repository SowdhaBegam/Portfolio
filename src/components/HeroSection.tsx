import { motion } from 'framer-motion'
import { EnhancedButton } from './ui/enhanced-button'
import { Download, Mail, Github, Linkedin } from 'lucide-react'
import ThreeDBackground from './ThreeDBackground'
import Navigation from './Navigation'

export default function HeroSection() {
  const email = "sowdhabegam.cse.acet@gmail.com";
  const githubUrl = "https://github.com/SowdhaBegam";
  const linkedinUrl = "https://www.linkedin.com/in/sowdhaa027/";
  const resumeUrl = "/RESUME[1].pdf";
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center ">
      <ThreeDBackground />
      <Navigation />
      
      {/* Cyber grid overlay */}
      <div className="absolute inset-0 cyber-grid opacity-30" />
      
      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center overflow-visible">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-8 text-gradient-primary leading-relaxed "
            style={{lineHeight: "1.2",paddingBottom: "0.25em",display: "inline-block"}}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Sowdha Begam S
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-muted-foreground mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Full-Stack Developer | UI/UX Designer
          </motion.p>
          
          <motion.p 
            className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Turning ideas into impactful digital solutions through 
            modern full-stack development and intuitive design.
            
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <EnhancedButton variant="neon" size="xl" className="animate-glow-pulse">
               <a 
                href={`mailto:${email}`}
                style={{ display: 'flex', alignItems: 'center', color: 'inherit', textDecoration: 'none' }}
              >
                <Mail className="mr-2 h-5 w-5" />
                Hire Me
              </a>
            </EnhancedButton>
            <EnhancedButton variant="hero" size="xl">
              <a 
                href={resumeUrl}
                download
                style={{ display: 'flex', alignItems: 'center', color: 'inherit', textDecoration: 'none' }}
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </a>
            </EnhancedButton>
          </motion.div>
          
          {/* Social links */}
          <motion.div 
            className="flex gap-6 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <EnhancedButton variant="glass" size="icon" className="hover:scale-110">
                <Github className="h-5 w-5" />
              </EnhancedButton>
            </a>
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <EnhancedButton variant="glass" size="icon" className="hover:scale-110">
                <Linkedin className="h-5 w-5" />
              </EnhancedButton>
            </a>
            <a href={`mailto:${email}`} aria-label="Email">
              <EnhancedButton variant="glass" size="icon" className="hover:scale-110">
                <Mail className="h-5 w-5" />
              </EnhancedButton>
            </a>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Floating elements */}
      <motion.div 
        className="absolute top-20 left-10 w-20 h-20 rounded-full bg-gradient-primary opacity-20 blur-xl"
        animate={{ 
          y: [0, -20, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      />
      
      <motion.div 
        className="absolute bottom-20 right-10 w-16 h-16 rounded-full bg-gradient-secondary opacity-20 blur-xl"
        animate={{ 
          y: [0, 20, 0],
          scale: [1, 0.9, 1]
        }}
        transition={{ 
          duration: 5, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: 1
        }}
      />
    </section>
  )
}