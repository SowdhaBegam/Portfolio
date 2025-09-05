import { motion } from 'framer-motion'
import { Home, User, Briefcase, Mail, Code } from 'lucide-react'

const navigationItems = [
  { name: 'Home', href: '#home', icon: Home },
  { name: 'About', href: '#about', icon: User },
  { name: 'Projects', href: '#projects', icon: Code },
  { name: 'Experience', href: '#experience', icon: Briefcase },
  { name: 'Contact', href: '#contact', icon: Mail },
]

export default function Navigation() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.nav 
      className="fixed top-6 left-6 z-50 hidden lg:block"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 1.2 }}
    >
      <div className="bg-background/20 backdrop-blur-lg border border-white/10 rounded-2xl p-2 shadow-elegant">
        <ul className="space-y-2">
          {navigationItems.map((item, index) => (
            <motion.li
              key={item.name}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1.4 + index * 0.1 }}
            >
              <button
                onClick={() => scrollToSection(item.href)}
                className="group flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-300 rounded-xl hover:bg-white/5 hover:shadow-glow"
              >
                <item.icon className="h-4 w-4 group-hover:text-primary transition-colors duration-300" />
                <span className="group-hover:translate-x-1 transition-transform duration-300">
                  {item.name}
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.nav>
  )
}