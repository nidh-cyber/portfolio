import React from 'react'
import { motion } from 'framer-motion'
import { Container, Row, Col } from 'react-bootstrap'
import './Skills.css'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      skills: ['HTML', 'CSS', 'Javascript', 'C#', 'C', 'C++', 'SQL']
    },
    {
      title: 'Core Concepts',
      skills: ['Data Structures', 'Algorithms', 'OOP', 'DBMS']
    },
    {
      title: 'Technologies',
      skills: ['React', 'Redux', '.Net Core', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL', 'MongoDB', 'REST API', 'JWT']
    },
    {
      title: 'Tools',
      skills: ['Git', 'Postman', 'VS code', 'Visual Studio']
    }
  ]

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <section id="skills" className="skills-section">
      <Container>
        <motion.h2
          className="section-title text-center mb-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          Technical Skills
        </motion.h2>
        <Row className="g-4">
          {skillCategories.map((category, index) => (
            <Col key={index} md={6} lg={3}>
              <motion.div
                className="skill-category"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <h3 className="skill-category-title">{category.title}</h3>
                <div className="skill-tags">
                  {category.skills.map((skill, i) => (
                    <motion.span
                      key={i}
                      className="skill-tag"
                      whileHover={{ scale: 1.1, y: -3 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Skills
