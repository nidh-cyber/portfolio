import React from 'react'
import { motion } from 'framer-motion'
import { Container, Row, Col } from 'react-bootstrap'
import { FaBriefcase } from 'react-icons/fa'
import './Experience.css'

const Experience = () => {
  const experiences = [
    {
      title: 'Specialist Programmer',
      company: 'Infosys',
      period: 'Feb 2023 – Present',
      achievements: [
        'Delivered .NET Core/.NET Framework apps ingesting large datasets from SQL Server, MQ, and text files into Aerospike DB, enabling analytics for 10K+ users',
        'Designed optimized MySQL schemas with indexing and stored procedures, improving query efficiency by 60%',
        'Implemented intraday Aerospike updates to synchronize account type changes in real time, reducing monitoring delays by 24 hours and lowering firm\'s operational risk by approximately 30%'
      ]
    },
    {
      title: 'Graduate Engineer Trainee',
      company: 'HCL',
      period: 'Nov 2023 – Jan 2024',
      achievements: [
        'Optimized MySQL schemas with indexes and stored procedures to improve high-volume data performance',
        'Implemented secure JWT & OAuth authentication ensuring reliable user access across applications'
      ]
    }
  ]

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <section id="experience" className="experience-section">
      <Container>
        <motion.h2
          className="section-title text-center mb-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          Experience
        </motion.h2>
        <Row className="justify-content-center">
          <Col lg={10}>
            <div className="timeline">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  className="timeline-item"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.2 }}
                >
                  <div className="timeline-marker">
                    <FaBriefcase />
                  </div>
                  <div className="timeline-content">
                    <h3 className="timeline-title">{exp.title}</h3>
                    <h4 className="timeline-company">{exp.company}</h4>
                    <p className="timeline-period">{exp.period}</p>
                    <ul className="timeline-achievements">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Experience
