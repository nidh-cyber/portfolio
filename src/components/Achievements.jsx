import React from 'react'
import { motion } from 'framer-motion'
import { Container, Row, Col } from 'react-bootstrap'
import { FaTrophy, FaStar, FaMedal, FaChartLine } from 'react-icons/fa'
import './Achievements.css'

const Achievements = () => {
  const achievements = [
    {
      icon: <FaTrophy />,
      title: 'CodeChef Project Her 1.0',
      description: 'Ranked 804th by Infinite Loop',
      gradient: 'gradient-1'
    },
    {
      icon: <FaStar />,
      title: 'HackerRank',
      description: '5-star rating in Problem Solving and C++',
      gradient: 'gradient-2'
    },
    {
      icon: <FaMedal />,
      title: 'CodeChef Starters',
      description: 'Secured 446th rank globally',
      gradient: 'gradient-3'
    },
    {
      icon: <FaChartLine />,
      title: 'LeetCode',
      description: 'Max rating of 1346',
      gradient: 'gradient-1'
    }
  ]

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <section id="achievements" className="achievements-section">
      <Container>
        <motion.h2
          className="section-title text-center mb-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          Achievements
        </motion.h2>
        <Row className="g-4">
          {achievements.map((achievement, index) => (
            <Col key={index} md={6} lg={3}>
              <motion.div
                className={`achievement-card ${achievement.gradient}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <div className="achievement-icon">
                  {achievement.icon}
                </div>
                <h3 className="achievement-title">{achievement.title}</h3>
                <p className="achievement-description">{achievement.description}</p>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Achievements
