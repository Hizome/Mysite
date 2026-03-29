import { motion } from 'motion/react';
import { ArrowUpRight, Github, Twitter, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } },
  };

  return (
    <main className="max-w-2xl mx-auto px-6 py-24 md:py-32 relative z-20">
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-16">
        {/* Header Section */}
        <header className="space-y-4">
          <motion.h1 
            variants={itemVariants}
            className="font-serif text-5xl md:text-6xl font-medium tracking-tight text-black dark:text-white"
          >
            Harry Deng
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            className="text-lg text-blue-950 dark:text-blue-100 font-light max-w-md leading-relaxed"
          >
            Designer & Developer focused on building clean, functional, and aesthetic digital experiences.
          </motion.p>
        </header>

        {/* About Section */}
        <motion.section variants={itemVariants} className="space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-900 dark:text-blue-300">About</h2>
          <p className="text-black dark:text-white leading-relaxed font-light">
            Currently exploring the intersection of minimalism and interactive design. 
            I believe that the best interfaces are the ones that disappear, leaving only the content and the experience.
          </p>
        </motion.section>

        {/* Selected Work */}
        <motion.section variants={itemVariants} className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-900 dark:text-blue-300">Selected Work</h2>
            <Link to="/posts" className="text-xs font-medium uppercase tracking-widest text-blue-900/60 hover:text-black dark:text-blue-200/60 dark:hover:text-white transition-colors flex items-center gap-1 group">
              All <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
          <div className="space-y-8">
            {[
              { title: "The Symphony of Glyphs", desc: "A typographic journey through languages", link: "/post", isInternal: true },
              { title: "Aura Design System", desc: "A minimalist UI kit for modern web apps", link: "#", isInternal: false },
              { title: "Lumina", desc: "Digital garden for creative writing", link: "#", isInternal: false }
            ].map((project, i) => {
              const LinkComponent = project.isInternal ? Link : 'a';
              return (
                <LinkComponent 
                  key={i}
                  to={project.isInternal ? project.link : undefined}
                  href={!project.isInternal ? project.link : undefined}
                  className="group block space-y-1 border-b border-blue-900/20 dark:border-blue-200/20 pb-4 transition-colors hover:border-blue-900 dark:hover:border-blue-200"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-2xl text-black dark:text-white group-hover:italic transition-all">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-blue-900/40 dark:text-blue-200/40 group-hover:text-blue-900 dark:group-hover:text-blue-200 transition-colors" />
                  </div>
                  <p className="text-sm text-blue-950/70 dark:text-blue-100/70 font-light">{project.desc}</p>
                </LinkComponent>
              );
            })}
          </div>
        </motion.section>

        {/* Contact & Social */}
        <motion.footer variants={itemVariants} className="pt-8 space-y-8">
          <div className="flex gap-6">
            <a href="#" className="text-blue-900/60 hover:text-black dark:text-blue-200/60 dark:hover:text-white transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="text-blue-900/60 hover:text-black dark:text-blue-200/60 dark:hover:text-white transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="mailto:hello@example.com" className="text-blue-900/60 hover:text-black dark:text-blue-200/60 dark:hover:text-white transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
          <p className="text-xs text-blue-900/50 dark:text-blue-200/50 font-light">
            © {new Date().getFullYear()} Harry Deng. Built with simplicity in mind.
          </p>
        </motion.footer>
      </motion.div>
    </main>
  );
}
