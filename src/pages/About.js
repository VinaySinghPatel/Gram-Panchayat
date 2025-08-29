import React from 'react';
import { motion } from 'framer-motion';
import { FaHistory, FaTrophy, FaLightbulb, FaUsers, FaChartLine, FaHandshake } from 'react-icons/fa';
import './About.css';

const About = () => {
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
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const achievements = [
    {
      icon: <FaTrophy />,
      title: "Best Panchayat Award 2023",
      description: "Recognized for outstanding rural development initiatives"
    },
    {
      icon: <FaChartLine />,
      title: "100% Literacy Rate",
      description: "Achieved complete literacy through community education programs"
    },
    {
      icon: <FaHandshake />,
      title: "Community Unity Award",
      description: "Honored for fostering strong community bonds"
    }
  ];

  const initiatives = [
    {
      icon: <FaLightbulb />,
      title: "Solar Energy Project",
      description: "Installed solar panels in 200 households, reducing electricity costs by 60%",
      year: "2023"
    },
    {
      icon: <FaUsers />,
      title: "Women Empowerment Program",
      description: "Trained 150 women in various skills, creating sustainable livelihoods",
      year: "2022"
    },
    {
      icon: <FaHandshake />,
      title: "Digital Literacy Campaign",
      description: "Provided computer training to 300 villagers, bridging the digital divide",
      year: "2023"
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-overlay"></div>
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>About Our Panchayat</h1>
          <p>Discover our journey, achievements, and commitment to village development</p>
        </motion.div>
      </section>

      {/* History Section */}
      <section className="history-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <div className="section-icon">
              <FaHistory />
            </div>
            <h2>Our Rich History</h2>
            <p>From humble beginnings to a model village</p>
          </motion.div>

          <motion.div 
            className="history-content"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="history-text" variants={itemVariants}>
              <h3>Early Beginnings</h3>
              <p>
                Our village was established in the early 19th century as a small agricultural settlement. 
                The first panchayat was formed in 1952, marking the beginning of local self-governance. 
                Initially, we focused on basic infrastructure like roads, wells, and community spaces.
              </p>
            </motion.div>

            <motion.div className="history-text" variants={itemVariants}>
              <h3>Growth & Development</h3>
              <p>
                Through the 1980s and 1990s, our panchayat expanded its scope to include education, 
                healthcare, and economic development. We established the first village school, 
                health center, and community hall, setting the foundation for future progress.
              </p>
            </motion.div>

            <motion.div className="history-text" variants={itemVariants}>
              <h3>Modern Era</h3>
              <p>
                In the 21st century, we embraced technology and sustainable development. 
                Our panchayat became a pioneer in implementing digital governance, 
                renewable energy projects, and eco-friendly initiatives.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="achievements-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <h2>Our Achievements</h2>
            <p>Milestones that make us proud</p>
          </motion.div>

          <motion.div 
            className="achievements-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {achievements.map((achievement, index) => (
              <motion.div 
                key={index}
                className="achievement-card"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="achievement-icon">{achievement.icon}</div>
                <h3>{achievement.title}</h3>
                <p>{achievement.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Initiatives Section */}
      <section className="initiatives-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <h2>Key Initiatives</h2>
            <p>Projects that transformed our village</p>
          </motion.div>

          <motion.div 
            className="initiatives-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {initiatives.map((initiative, index) => (
              <motion.div 
                key={index}
                className="initiative-card"
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="initiative-header">
                  <div className="initiative-icon">{initiative.icon}</div>
                  <span className="initiative-year">{initiative.year}</span>
                </div>
                <h3>{initiative.title}</h3>
                <p>{initiative.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="vision-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="vision-content"
          >
            <h2>Our Vision for the Future</h2>
            <p>
              We envision our village as a model of sustainable development, where every resident 
              enjoys a high quality of life. Our goals include achieving 100% digital literacy, 
              implementing smart farming techniques, and creating a carbon-neutral village by 2030.
            </p>
            <div className="vision-points">
              <div className="vision-point">
                <span className="point-number">01</span>
                <div>
                  <h4>Digital Transformation</h4>
                  <p>Complete digitization of all panchayat services</p>
                </div>
              </div>
              <div className="vision-point">
                <span className="point-number">02</span>
                <div>
                  <h4>Sustainable Development</h4>
                  <p>100% renewable energy and zero waste village</p>
                </div>
              </div>
              <div className="vision-point">
                <span className="point-number">03</span>
                <div>
                  <h4>Economic Prosperity</h4>
                  <p>Creating opportunities for every family to thrive</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
