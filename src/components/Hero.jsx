import React from 'react'
import { motion } from 'framer-motion'
import { Container, Row, Col } from 'react-bootstrap'
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'
import profileImage from '../assets/image.png'
import './Hero.css'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Row className="align-items-center justify-content-center">
            <Col xs={12} className="text-center">
              <motion.div
                className="hero-image-wrapper"
                variants={itemVariants}
              >
                <div className="image-glow"></div>
                <motion.img
                  src={profileImage}
                  alt="Nidhi Pal"
                  className="hero-image"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>

              <motion.div className="hero-content" variants={itemVariants}>
                <motion.h1
                  className="hero-title"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  Hi, I'm <span className="gradient-text">Nidhi Pal</span>
                </motion.h1>
                
                <motion.p
                  className="hero-subtitle"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  Specialist Programmer | Full-Stack Developer
                </motion.p>
                
                <motion.p
                  className="hero-description"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  Building scalable applications with .NET Core, React, and modern databases.
                  Passionate about optimizing performance and creating seamless user experiences.
                </motion.p>

                <motion.div
                  className="hero-socials"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 }}
                >
                  <motion.a
                    href="https://www.linkedin.com/in/nidhi-p1966/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    style={{ pointerEvents: 'auto', cursor: 'pointer' }}
                  >
                    <FaLinkedin />
                  </motion.a>
                  <motion.a
                    href="https://github.com/nidh-cyber"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    style={{ pointerEvents: 'auto', cursor: 'pointer' }}
                  >
                    <FaGithub />
                  </motion.a>
                  <motion.a
                    href="https://leetcode.com/u/nidhi_07/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    style={{ pointerEvents: 'auto', cursor: 'pointer' }}
                  >
                    <SiLeetcode />
                  </motion.a>
                  <motion.a
                    href="mailto:nidhipal07012001@gmail.com"
                    className="social-link"
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    style={{ pointerEvents: 'auto', cursor: 'pointer' }}
                  >
                    <FaEnvelope />
                  </motion.a>
                  <motion.a
                    href="tel:+917268860701"
                    className="social-link"
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    style={{ pointerEvents: 'auto', cursor: 'pointer' }}
                  >
                    <FaPhone />
                  </motion.a>
                </motion.div>

                <motion.div
                  className="hero-buttons"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                >
                  <motion.a
                    href="#projects"
                    className="btn btn-primary"
                    onClick={(e) => {
                      e.preventDefault()
                      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View My Work
                  </motion.a>
                  <motion.a
                    href="mailto:nidhipal07012001@gmail.com"
                    className="btn btn-secondary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Get In Touch
                  </motion.a>
                </motion.div>
              </motion.div>
            </Col>
          </Row>
        </motion.div>
      </Container>

      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="mouse"></div>
      </motion.div>
    </section>
  )
}

export default Hero