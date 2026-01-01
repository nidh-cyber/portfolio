import React from 'react'
import { motion } from 'framer-motion'
import { Container, Row, Col } from 'react-bootstrap'
import { FaGraduationCap, FaMapMarkerAlt } from 'react-icons/fa'
import './Education.css'

const Education = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <section id="education" className="education-section">
      <Container>
        <motion.h2
          className="section-title text-center mb-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          Education
        </motion.h2>
        <Row className="justify-content-center">
          <Col lg={8}>
            <motion.div
              className="education-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInUp}
            >
              <div className="education-icon">
                <FaGraduationCap />
              </div>
              <h3 className="education-degree">
                Bachelor of Technology (B.Tech)
              </h3>
              <p className="education-field">
                Electronics and Communication Engineering
              </p>
              <h4 className="education-university">
                Madan Mohan Malaviya University of Technology
              </h4>
              <div className="education-details">
                <span className="education-period">2019 – 2023</span>
                <span className="education-location">
                  <FaMapMarkerAlt /> Gorakhpur, Uttar Pradesh
                </span>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Education
