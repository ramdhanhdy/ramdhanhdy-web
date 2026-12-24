import { motion } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { posts } from '../lib/content';
import { curtainTransition } from '../lib/curtain';
import Overview3D from '../components/work/Overview3D';
import ViewToggle from '../components/ViewToggle';
import Meta from '../components/Meta';

const MotionList = motion.ul;
const MotionListItem = motion.li;

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

function PostList() {
  const navigate = useNavigate();

  const handleClick = (e, slug) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    curtainTransition(() => navigate(`/blog/${slug}`));
  };

  return (
    <div 
      className="w-full h-full overflow-y-auto no-scrollbar pt-32 sm:pt-40 pb-24 px-4 md:px-8 lg:px-12"
      style={{
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 120px)',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 120px)'
      }}
    >
      <MotionList
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex flex-col max-w-[90vw] mx-auto"
      >
        {posts.map((post, index) => (
          <MotionListItem key={post.slug} variants={itemVariants} className="group relative">
            <a
              href={`/blog/${post.slug}`}
              onClick={(e) => handleClick(e, post.slug)}
              className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 w-full"
            >
              {/* Year superscript style */}
              <span className="text-neon text-sm md:text-base font-mono mt-2 md:mt-3 flex-shrink-0 transition-opacity duration-300 opacity-60 group-hover:opacity-100">
                {new Date(post.date).getFullYear()}
              </span>
              
              {/* Oversized Title */}
              <h2 className="text-[1.75rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[clamp(2.5rem,3.2vw,3.25rem)] leading-[1.12] font-medium tracking-tight text-white break-words transition-colors duration-500 ease-out group-hover:text-neon">
                {post.title}
              </h2>
            </a>
            
            {/* Subtle separator */}
            {index !== posts.length - 1 && (
              <div className="w-full h-[1px] bg-white/10 my-5 sm:my-6 md:my-8 group-hover:bg-neon/30 transition-colors duration-500" />
            )}
          </MotionListItem>
        ))}
      </MotionList>
    </div>
  );
}

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const view = searchParams.get('view') === 'overview' ? 'overview' : 'index';

  const handleViewChange = (nextView) => {
    setSearchParams(nextView === 'overview' ? { view: 'overview' } : {}, { replace: true });
  };

  return (
    <div className="page-bg relative w-full h-screen h-dvh overflow-hidden bg-black">
      <Meta
        title="Writing"
        description="Essays on data science, AI engineering, and communicating analysis to decision-makers."
      />

      <ViewToggle view={view} onChange={handleViewChange} />

      {view === 'overview' ? <Overview3D items={posts} basePath="/blog" startAtFirst /> : <PostList />}
    </div>
  );
}
