import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip'
import { EnhancedButton } from './ui/enhanced-button'
import { ExternalLink, Github, Eye } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: "CodeBook",
  description: "A coding practice platform with an integrated compiler, problem sets, and leaderboard system. Provides students with real-time coding challenges to improve programming skills.",
    technologies: ["HTML", "CSS", "JavaScript","React.js", "Node.js","Express.js"],
  image: "https://i.pinimg.com/736x/ff/25/cf/ff25cfd30b522033c8a615c96a67630f.jpg",
    category: "Web App",
    featured: true
  },
  {
    id: 2,
    title: "CareNest",
  description: "A smart elderly care platform offering health tracking, caretaker management, and emergency alerts. Provides holistic care support by connecting families, caregivers, and elders.",
    technologies: [ "HTML", "CSS", "JavaScript","React.js", "Node.js","Express.js","Tailwind CSS","vite"],
  image: "https://plus.unsplash.com/premium_photo-1663100660770-ee436c2e033a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQxfHx8ZW58MHx8fHx8",
    category: "Full-Stack",
    featured: true
  },
  {
    id: 3,
    title: "Smart Tourism",
  description: "A digital city guide for Pondicherry providing tourism spots, transport details, and local services. Provides real-time recommendations and easy navigation for travelers.",
    technologies: ["React", "MYSQL","FastAPI"],
  image: "https://media.istockphoto.com/id/1005124822/photo/asian-tourist-using-mobile-appication-technology-booking-hotel-online.jpg?s=2048x2048&w=is&k=20&c=5JIiDpbdb4Y4HmK68cJkKjK1MYde9YeUMLEhuZ8svl0=",
    category: "Web App",
    featured: false
  },
  {
    id: 4,
    title: "LMS Portal",
  description: "A learning management system for students and educators with course management and progress tracking. Provides assignments, quizzes, and analytics for interactive learning.",
    technologies: ["React", "Node.js", "MongoDB", "Express","Figma"],
  image: "https://media.istockphoto.com/id/1499883210/photo/word-lms-with-learning-management-system-related-icons-learning-management-system-concept-for.jpg?s=612x612&w=0&k=20&c=xzzuiR5cQqQddJDR6x4urMC-bzLsWdR-cUGFzRX2H8U=",
    category: "Full-Stack",
    featured: false
  },
  {
    id: 5,
    title: "AI Chatbot",
  description: "A personalized chatbot designed to introduce me, showcase my skills, and answer queries about my projects. Provides an interactive portfolio assistant for a more engaging profile.",
    technologies: [ "React","AI","FastAPI"],
  image: "https://plus.unsplash.com/premium_photo-1726079247110-5e593660c7b2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    category: "AI/ML",
    featured: true
  },
  {
    id: 6,
    title: "Travelmate",
  description: "A travel companion platform where users can share and explore reviews, ratings, and feedback on destinations. Provides travelers with community-driven insights and experiences.",
    technologies: ["React", "Node.js", "OpenWeatherMap API","Tailwind CSS","Vite"],
  image: "https://media.istockphoto.com/id/1160835418/photo/booking-holiday-and-ticket-online-concept-with-a-computer-display-planes-and-famous-world.jpg?s=612x612&w=0&k=20&c=GC2wZ6InHwk3f3yi21B_4nQa9McLZWIFOX-wVZ4jAYk=",
    category: "Mobile/Web App",
    featured: false
  }
]

const categories = ["All", "Full-Stack", "Frontend", "UI/UX Design", "Web App", "AI/ML", "Mobile/Web App"]

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-primary">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            A showcase of my best work spanning full-stack development, UI/UX design, 
            and innovative digital solutions.
          </p>
          
          {/* Category filters */}
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <Badge 
                key={category}
                variant="secondary" 
                className="glass px-4 py-2 cursor-pointer hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
              >
                {category}
              </Badge>
            ))}
          </div>
        </motion.div>

        {/* Featured Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Card className="glass overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 h-full">
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {project.featured && (
                    <Badge className="absolute top-3 left-3 bg-gradient-primary text-primary-foreground">
                      Featured
                    </Badge>
                  )}
                  
                  <Badge 
                    variant="secondary" 
                    className="absolute top-3 right-3 glass text-xs"
                  >
                    {project.category}
                  </Badge>
                  
                  {/* Hover overlay with buttons */}
                  <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <EnhancedButton variant="glass" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      Preview
                    </EnhancedButton>
                    <EnhancedButton variant="glass" size="sm">
                      <Github className="h-4 w-4 mr-1" />
                      Code
                    </EnhancedButton>
                  </div>
                </div>
                
                <CardHeader className="pb-3">
                  <CardTitle className="text-xl group-hover:text-gradient-primary transition-all duration-300">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <Badge 
                        key={tech} 
                        variant="outline" 
                        className="text-xs border-primary/30 text-primary"
                      >
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Badge variant="outline" className="text-xs border-muted cursor-pointer">
                            +{project.technologies.length - 3}
                          </Badge>
                        </TooltipTrigger>
                        <TooltipContent>
                          <div className="flex flex-col gap-1">
                            {project.technologies.slice(3).map((tech) => (
                              <span key={tech} className="text-xs text-primary">{tech}</span>
                            ))}
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <EnhancedButton variant="outline" size="sm" className="flex-1">
                      <ExternalLink className="h-3 w-3 mr-1" />
                      Live Demo
                    </EnhancedButton>
                    <EnhancedButton variant="ghost" size="sm" className="flex-1">
                      <Github className="h-3 w-3 mr-1" />
                      GitHub
                    </EnhancedButton>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <EnhancedButton variant="hero" size="lg">
            View All Projects
            <ExternalLink className="ml-2 h-4 w-4" />
          </EnhancedButton>
        </motion.div>
      </div>
    </section>
  )
}