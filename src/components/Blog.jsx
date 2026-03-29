import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { blogPosts } from '../constants';

export default function Blog() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section" id="blog" ref={ref}>
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <p className="section-subtitle">My thoughts</p>
        <h2 className="section-title">Blog</h2>
        <div className="section-line"></div>
      </motion.div>

      <div className="blog-grid">
        {blogPosts.map((post, index) => (
          <motion.a
            key={index}
            href={post.link}
            className="blog-card"
            style={{ textDecoration: 'none' }}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="blog-meta">
              <span className="blog-date">{post.date}</span>
              <span className="blog-read-time">{post.readTime}</span>
            </div>
            <h3 className="blog-title">{post.title}</h3>
            <p className="blog-excerpt">{post.excerpt}</p>
            <div className="blog-tags">
              {post.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--primary)',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.85rem',
                marginTop: '1rem',
              }}
            >
              Read more <FiArrowRight />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
