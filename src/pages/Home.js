import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaImages, FaUsers, FaNewspaper, FaArrowRight, FaLeaf, FaHandshake, FaHeart } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const quickLinks = [
    {
      title: 'Photo Gallery',
      description: 'Explore beautiful moments from our village',
      icon: <FaImages />,
      path: '/gallery',
      color: '#4CAF50'
    },
    {
      title: 'Panchayat Members',
      description: 'Meet our dedicated village leaders',
      icon: <FaUsers />,
      path: '/members',
      color: '#2196F3'
    },
    {
      title: 'Latest News',
      description: 'Stay updated with village developments',
      icon: <FaNewspaper />,
      path: '/news',
      color: '#FF9800'
    }
  ];

  const features = [
    {
      icon: <FaLeaf />,
      title: 'Sustainable Development',
      description: 'Promoting eco-friendly initiatives for a greener village'
    },
    {
      icon: <FaHandshake />,
      title: 'Community Unity',
      description: 'Strengthening bonds and fostering cooperation'
    },
    {
      icon: <FaHeart />,
      title: 'Village Welfare',
      description: 'Dedicated to improving lives of every villager'
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
  {/* Hero Section */}
<section className="hero">
  <div 
    className="hero-background" 
    style={{ backgroundImage: "url('https://cdndailyexcelsior.b-cdn.net/wp-content/uploads/2024/10/PANCHAYAT-BHAWAN.jpg')" }} 
  >
    <div className="hero-overlay"></div>
  </div>
  
  <motion.div 
    className="hero-content"
    variants={containerVariants}
    initial="hidden"
    animate="visible"
  >
    <motion.h1 className="hero-title" variants={itemVariants}>
      ग्राम पंचायत
      <span className="hero-subtitle">Village Panchayat</span>
    </motion.h1>
    <motion.p className="hero-description" variants={itemVariants}>
      Empowering our village through unity, development, and sustainable growth
    </motion.p>
    <motion.div className="hero-buttons" variants={itemVariants}>
      <Link to="/about" className="btn btn-primary">
        Learn More <FaArrowRight />
      </Link>
      <Link to="/contact" className="btn btn-secondary">
        Contact Us
      </Link>
    </motion.div>
  </motion.div>
</section>


      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <h2>About Our Panchayat</h2>
            <p>Building a brighter future for our village community</p>
          </motion.div>
          
          <motion.div 
            className="about-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p>
              Our Gram Panchayat is committed to the holistic development of our village. 
              We work tirelessly to improve infrastructure, education, healthcare, and 
              overall quality of life for all residents. Through community participation 
              and sustainable practices, we aim to create a model village that others 
              can learn from.
            </p>
          </motion.div>

          <motion.div 
            className="features-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                className="feature-card"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="quick-links-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <h2>Quick Access</h2>
            <p>Navigate to important sections of our website</p>
          </motion.div>

          <motion.div 
            className="quick-links-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {quickLinks.map((link, index) => (
              <motion.div 
                key={index}
                className="quick-link-card"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.03 }}
                transition={{ duration: 0.3 }}
              >
                <div className="quick-link-icon" style={{ color: link.color }}>
                  {link.icon}
                </div>
                <h3>{link.title}</h3>
                <p>{link.description}</p>
                <Link to={link.path} className="quick-link-btn">
                  Explore
                  <FaArrowRight />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="cta-content"
          >
            <h2>Join Us in Building Our Village</h2>
            <p>Your participation and feedback are essential for our village's progress</p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary">
                Get Involved
              </Link>
              <Link to="/news" className="btn btn-outline">
                Stay Updated
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
