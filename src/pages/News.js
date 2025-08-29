import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCalendar, FaUser, FaTag, FaArrowRight, FaNewspaper } from 'react-icons/fa';
import './News.css';

const News = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Development', 'Events', 'Education', 'Health', 'Technology'];

  const newsPosts = [
    {
      id: 1,
      title: 'New Solar Street Lights Installed in Village',
      excerpt: 'Our village has taken a significant step towards sustainable development with the installation of 50 solar-powered street lights.',
      author: 'Panchayat Secretary',
      date: '2024-01-15',
      category: 'Development',
      image: 'data:image/jpeg;base64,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',
      tags: ['Solar Energy', 'Infrastructure', 'Sustainability']
    },
    {
      id: 2,
      title: 'Annual Village Festival Celebrates Cultural Heritage',
      excerpt: 'The three-day cultural festival brought together villagers to showcase traditional arts, crafts, and performances.',
      author: 'Cultural Committee',
      date: '2024-01-10',
      category: 'Events',
      image: 'data:image/jpeg;base64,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',
      tags: ['Culture', 'Festival', 'Community']
    }
  ];

  const filteredPosts = activeCategory === 'All' 
    ? newsPosts 
    : newsPosts.filter(post => post.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="news-page">
      {/* Hero Section */}
      <section className="news-hero">
        <div className="hero-overlay"></div>
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="hero-icon">
            <FaNewspaper />
          </div>
          <h1>Latest News & Updates</h1>
          <p>Stay informed about the latest developments and initiatives in our village</p>
        </motion.div>
      </section>

      {/* News Section */}
      <section className="news-section">
        <div className="container">
          {/* Category Filter */}
          <motion.div 
            className="category-filter"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {categories.map((category) => (
              <button
                key={category}
                className={`category-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* News Grid */}
          <motion.div 
            className="news-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={activeCategory}
          >
            {filteredPosts.map((post, index) => (
              <motion.article 
                key={post.id}
                className="news-card"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="news-image">
                  <img src={post.image} alt={post.title} />
                  <div className="category-badge">{post.category}</div>
                </div>
                
                <div className="news-content">
                  <div className="news-meta">
                    <span className="meta-item">
                      <FaCalendar />
                      {formatDate(post.date)}
                    </span>
                    <span className="meta-item">
                      <FaUser />
                      {post.author}
                    </span>
                  </div>
                  
                  <h3 className="news-title">{post.title}</h3>
                  <p className="news-excerpt">{post.excerpt}</p>
                  
                  <div className="news-tags">
                    {post.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="tag">
                        <FaTag />
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <button className="read-more-btn">
                    Read More
                    <FaArrowRight />
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {filteredPosts.length === 0 && (
            <motion.div 
              className="no-posts"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <p>No news posts found for this category.</p>
            </motion.div>
          )}

          {/* Newsletter Signup */}
          <motion.div 
            className="newsletter-section"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="newsletter-content">
              <h3>Stay Updated</h3>
              <p>Subscribe to our newsletter to receive the latest news and updates directly in your inbox.</p>
              <div className="newsletter-form">
                <input 
                  type="email" 
                  placeholder="Enter your email address"
                  className="newsletter-input"
                />
                <button className="newsletter-btn">
                  Subscribe
                  <FaArrowRight />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default News;
