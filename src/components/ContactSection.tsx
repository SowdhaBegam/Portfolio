import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { EnhancedButton } from './ui/enhanced-button'
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from 'lucide-react'

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "sowdhabegam.cse.acet@gmail.com",
    action: "mailto:sowdhabegam.cse.acet@gmail.com"
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+91 88254 43936",
    action: "tel:+918825443936"
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Puducherry, India",
    action: "#"
  }
]

const socialLinks = [
  { icon: Github, name: "GitHub", url: "https://github.com/SowdhaBegam", color: "hover:text-neon-blue" },
  { icon: Linkedin, name: "LinkedIn", url: "https://www.linkedin.com/in/sowdhaa027/", color: "hover:text-neon-purple" },
  { icon: Mail, name: "Email", url: "mailto:sowdhabegam.cse.acet@gmail.com", color: "hover:text-neon-blue" }
]

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient-accent">
            Let's Work Together
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to bring your ideas to life? Let's discuss your project and create something amazing together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="glass-strong hover:shadow-xl hover:shadow-primary/10 transition-all duration-500">
              <CardHeader>
                <CardTitle className="text-2xl text-gradient-primary">Send Me a Message</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <form action="https://formspree.io/f/mnqepwqg" method="POST" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">First Name</label>
                      <Input name="firstName" placeholder="John" required className="glass border-primary/20 focus:border-primary/50 focus:ring-primary/30 transition-all duration-300" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">Last Name</label>
                      <Input name="lastName" placeholder="Doe" required className="glass border-primary/20 focus:border-primary/50 focus:ring-primary/30 transition-all duration-300" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Email</label>
                    <Input name="email" type="email" placeholder="john@example.com" required className="glass border-primary/20 focus:border-primary/50 focus:ring-primary/30 transition-all duration-300" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Subject</label>
                    <Input name="subject" placeholder="Project Discussion" required className="glass border-primary/20 focus:border-primary/50 focus:ring-primary/30 transition-all duration-300" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Message</label>
                    <Textarea name="message" placeholder="Tell me about your project..." rows={5} required className="glass border-primary/20 focus:border-primary/50 focus:ring-primary/30 transition-all duration-300 resize-none" />
                  </div>
                  <EnhancedButton variant="neon" size="lg" className="w-full" type="submit">
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </EnhancedButton>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-gradient-secondary">Get in Touch</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                I'm always excited to work on new projects and collaborate with passionate people. 
                Whether you have a project in mind or just want to say hello, feel free to reach out!
              </p>
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.title}
                  href={info.action}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 p-4 glass rounded-lg hover:bg-white/10 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <info.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{info.title}</h4>
                    <p className="text-muted-foreground text-sm">{info.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-gradient-primary">Follow Me</h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1 }}
                    className={`w-12 h-12 rounded-full glass flex items-center justify-center transition-all duration-300 ${social.color} hover:shadow-lg hover:shadow-current/30`}
                  >
                    <social.icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability Status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="p-6 glass rounded-lg border border-neon-blue/30"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 rounded-full bg-neon-blue animate-pulse" />
                <h4 className="font-semibold text-neon-blue">Currently Available</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                I'm available for new projects and freelance opportunities. 
                Let's discuss how we can work together!
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}