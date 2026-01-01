import React from 'react'
import { motion } from 'framer-motion'
import { Container, Row, Col, Card } from 'react-bootstrap'
import { FaExternalLinkAlt, FaCode } from 'react-icons/fa'
import './Projects.css'

const Projects = () => {
  const projects = [
    {
      title: 'Chat App',
      tech: 'Node.js, Socket.io, JavaScript',
      status: 'Live',
      liveUrl: 'https://realtime-chat-app-gamma-eight.vercel.app/',
      githubUrl: 'https://github.com/nidh-cyber',
      description: 'Real-time messaging application with enhanced user engagement and performance optimization.',
      achievements: [
        'Enhanced user engagement by 120% post-launch through real-time messaging',
        'Achieved 99% uptime by migrating backend to Vercel',
        'Improved code efficiency by 35% via component refactoring',
        'Added typing indicators and message status updates'
      ],
      gradient: 'gradient-1'
    },
    {
      title: 'YouTube Clone',
      tech: 'Next.js, Socket.io, JavaScript',
      status: 'Live',
      liveUrl: 'https://react-tube-ecru.vercel.app/',
      githubUrl: 'https://github.com/nidh-cyber',
      description: 'Video streaming platform clone with real-time features and seamless communication.',
      achievements: [
        'Achieved 120% user engagement increase with real-time features',
        'Ensured platform reliability with 99% uptime',
        'Increased code efficiency by 35% through refactoring',
        'Integrated search and filter functionality, improving discoverability by 25%'
      ],
      gradient: 'gradient-2'
    }
  ]

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <section id="projects" className="projects-section">
      <Container>
        <motion.h2
          className="section-title text-center mb-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          Projects
        </motion.h2>
        <Row className="g-4">
          {projects.map((project, index) => (
            <Col key={index} lg={6}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeInUp}
                transition={{ delay: index * 0.2 }}
              >
                <Card className={`project-card ${project.gradient}`}>
                  <Card.Body>
                    <div className="project-header">
                      <h3 className="project-title">{project.title}</h3>
                      <span className="project-status">{project.status}</span>
                    </div>
                    <p className="project-tech">{project.tech}</p>
                    <p className="project-description">{project.description}</p>
                    <ul className="project-achievements">
                      {project.achievements.map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                    </ul>
                    <div className="project-links">
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="project-link project-link-live"
                      >
                        <FaExternalLinkAlt /> Live Demo
                      </a>
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="project-link project-link-github"
                      >
                        <FaCode /> Source Code
                      </a>
                    </div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Projects
