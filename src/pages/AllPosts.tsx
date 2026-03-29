import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Search } from 'lucide-react';

export default function AllPosts() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } },
  };

  const allPosts = [
    { title: "The Symphony of Glyphs", desc: "A typographic journey through languages", date: "Mar 20, 2026", link: "/post", isInternal: true },
    { title: "Aura Design System", desc: "A minimalist UI kit for modern web apps", date: "Feb 14, 2026", link: "#", isInternal: false },
    { title: "Lumina", desc: "Digital garden for creative writing", date: "Jan 05, 2026", link: "#", isInternal: false },
    { title: "Flow State", desc: "Productivity tool for deep work", date: "Nov 12, 2025", link: "#", isInternal: false },
    { title: "Zenith", desc: "A meditation on digital minimalism", date: "Oct 28, 2025", link: "#", isInternal: false }
  ];

  return (
    <main className="max-w-2xl mx-auto px-6 py-24 md:py-32 relative z-20">
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-16">
        
        <motion.div variants={itemVariants}>
          <Link to="/" className="inline-flex items-center text-sm font-medium text-blue-900/60 hover:text-black dark:text-blue-200/60 dark:hover:text-white transition-colors group">
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
        </motion.div>

        <header className="space-y-8">
          <motion.h1 
            variants={itemVariants}
            className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-black dark:text-white leading-tight"
          >
            All Writing & Work
          </motion.h1>
          
          {/* Minimalist Search UI */}
          <motion.div variants={itemVariants} className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-900/40 dark:text-blue-200/40 group-focus-within:text-blue-900 dark:group-focus-within:text-blue-200 transition-colors" />
            <input 
              type="text" 
              placeholder="Search by title or keyword..." 
              className="w-full bg-transparent border border-blue-900/20 dark:border-blue-200/20 rounded-full py-3 pl-12 pr-4 text-black dark:text-white placeholder:text-blue-900/40 dark:placeholder:text-blue-200/40 focus:outline-none focus:border-blue-900/40 dark:focus:border-blue-200/40 transition-colors font-light"
            />
          </motion.div>
        </header>

        <motion.section variants={itemVariants} className="space-y-8">
          {allPosts.map((project, i) => {
            const LinkComponent = project.isInternal ? Link : 'a';
            return (
              <LinkComponent 
                key={i}
                to={project.isInternal ? project.link : undefined}
                href={!project.isInternal ? project.link : undefined}
                className="group block space-y-2 border-b border-blue-900/20 dark:border-blue-200/20 pb-6 transition-colors hover:border-blue-900 dark:hover:border-blue-200"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-black dark:text-white group-hover:italic transition-all">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-blue-900/40 dark:text-blue-200/40 group-hover:text-blue-900 dark:group-hover:text-blue-200 transition-colors" />
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-blue-950/70 dark:text-blue-100/70 font-light">{project.desc}</p>
                  <time className="text-xs text-blue-900/40 dark:text-blue-200/40 font-light">{project.date}</time>
                </div>
              </LinkComponent>
            );
          })}
        </motion.section>

      </motion.div>
    </main>
  );
}
