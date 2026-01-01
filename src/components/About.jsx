import React from 'react'
import { motion } from 'framer-motion'
import { Container, Row, Col } from 'react-bootstrap'
import './About.css'

const About = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <section id="about" className="about-section">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <h2 className="section-title text-center mb-5">About Me</h2>
          <Row className="justify-content-center">
            <Col lg={10}>
              <motion.div
                className="about-content"
                variants={fadeInUp}
              >
                <p className="lead text-center mb-4">
                  I'm a passionate <span className="gradient-text">Specialist Programmer</span> with 2+ years of experience 
                  building scalable applications and optimizing database performance.
                </p>
                <p className="text-center mb-4">
                  Currently working at <strong>Infosys</strong>, I specialize in developing .NET Core/.NET Framework 
                  applications that handle large datasets efficiently. My expertise includes designing optimized MySQL 
                  schemas, implementing real-time data synchronization with Aerospike DB, and building full-stack 
                  applications with React and Node.js.
                </p>
                <p className="text-center">
                  I'm passionate about performance optimization, real-time systems, and creating seamless user 
                  experiences. When I'm not coding, I enjoy competitive programming and have achieved notable 
                  rankings on platforms like CodeChef and LeetCode.
                </p>
              </motion.div>
            </Col>
          </Row>
        </motion.div>
      </Container>
    </section>
  )
}

export default About
