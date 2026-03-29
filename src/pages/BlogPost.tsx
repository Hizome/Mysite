import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
// @ts-expect-error - Vite raw import
import postContent from '../content/symphony-of-glyphs.md?raw';

export default function BlogPost() {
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

  return (
    <main className="max-w-2xl mx-auto px-6 py-24 md:py-32 relative z-20">
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-16">
        
        <motion.div variants={itemVariants}>
          <Link to="/" className="inline-flex items-center text-sm font-medium text-blue-900/60 hover:text-black dark:text-blue-200/60 dark:hover:text-white transition-colors group">
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
        </motion.div>

        <header className="space-y-6">
          <motion.h1 
            variants={itemVariants}
            className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-black dark:text-white leading-tight"
          >
            The Symphony of Glyphs
          </motion.h1>
          <motion.div variants={itemVariants} className="flex items-center gap-4 text-sm text-blue-900/60 dark:text-blue-200/60">
            <time dateTime="2026-03-20">March 20, 2026</time>
            <span>·</span>
            <span>Typography</span>
          </motion.div>
        </header>

        <motion.article variants={itemVariants} className="text-lg leading-relaxed text-black dark:text-white font-light">
          <ReactMarkdown
            rehypePlugins={[rehypeRaw]}
            components={{
              p: ({node, ...props}) => <p className="mb-6" {...props} />,
              img: ({node, ...props}) => <img className="w-full rounded-2xl shadow-lg mt-12 mb-4 object-cover max-h-[500px]" {...props} />,
              hr: ({node, ...props}) => <hr className="border-blue-900/20 dark:border-blue-200/20 my-16" {...props} />
            }}
          >
            {postContent}
          </ReactMarkdown>
        </motion.article>
      </motion.div>
    </main>
  );
}
