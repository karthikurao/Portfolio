// src/components/ModernResumeSection.tsx
'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Download, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Github, 
  Linkedin,
  ChevronDown,
  ChevronUp,
  Briefcase,
  GraduationCap,
  Code,
  Rocket,
  Award
} from 'lucide-react'
import { resumeData } from '@/lib/resume-data'

const resumeUrl = '/resume.pdf'

interface ResumeSection {
  id: string;
  title: string;
  icon: React.ReactNode;
}

const sections: ResumeSection[] = [
  { id: 'experience', title: 'Experience', icon: <Briefcase className="h-5 w-5" /> },
  { id: 'education', title: 'Education', icon: <GraduationCap className="h-5 w-5" /> },
  { id: 'skills', title: 'Skills', icon: <Code className="h-5 w-5" /> },
  { id: 'projects', title: 'Projects', icon: <Rocket className="h-5 w-5" /> },
  { id: 'certifications', title: 'Certifications', icon: <Award className="h-5 w-5" /> },
]

export default function ModernResumeSection() {
  const [activeSection, setActiveSection] = useState<string>('experience')
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set([0]))

  const toggleExpanded = (index: number) => {
    const newExpanded = new Set(expandedItems)
    if (newExpanded.has(index)) {
      newExpanded.delete(index)
    } else {
      newExpanded.add(index)
    }
    setExpandedItems(newExpanded)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section id="resume" className="py-20 px-4 bg-slate-800 text-white">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Resume
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Comprehensive overview of my professional experience, education, and skills
          </p>
        </motion.div>

        {/* Personal Info Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-r from-slate-900 to-slate-800 border-slate-700">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2">{resumeData.personal.name}</h3>
                  <p className="text-xl text-purple-400 mb-4">{resumeData.personal.title}</p>
                  <p className="text-slate-300 leading-relaxed">{resumeData.summary}</p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-slate-300">
                    <Mail className="h-4 w-4 text-purple-400" />
                    <a href={`mailto:${resumeData.personal.email}`} className="hover:text-purple-400 transition-colors">
                      {resumeData.personal.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <Phone className="h-4 w-4 text-purple-400" />
                    <span>{resumeData.personal.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <MapPin className="h-4 w-4 text-purple-400" />
                    <span>{resumeData.personal.location}</span>
                  </div>
                  <div className="flex items-center gap-4 mt-4">
                    <a 
                      href={resumeData.personal.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a 
                      href={resumeData.personal.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                    <a href={resumeUrl} download>
                      <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                        <Download className="mr-2 h-4 w-4" />
                        Download PDF
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Section Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {sections.map((section) => (
            <Button
              key={section.id}
              variant={activeSection === section.id ? "default" : "outline"}
              onClick={() => setActiveSection(section.id)}
              className={`flex items-center gap-2 ${
                activeSection === section.id
                  ? "bg-purple-600 hover:bg-purple-700 text-white"
                  : "border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
              }`}
            >
              {section.icon}
              {section.title}
            </Button>
          ))}
        </motion.div>

        {/* Content Section */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="space-y-6"
          >
            {/* Experience Section */}
            {activeSection === 'experience' && (
              <div className="space-y-6">
                {resumeData.experience.map((exp, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    <Card className="bg-slate-900 border-slate-700 hover:border-purple-500/50 transition-colors">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-xl text-white">{exp.title}</CardTitle>
                            <p className="text-purple-400 font-medium">{exp.company}</p>
                            <p className="text-slate-400 text-sm">{exp.location} • {exp.duration}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleExpanded(index)}
                            className="text-slate-400 hover:text-white"
                          >
                            {expandedItems.has(index) ? <ChevronUp /> : <ChevronDown />}
                          </Button>
                        </div>
                      </CardHeader>
                      <AnimatePresence>
                        {expandedItems.has(index) && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <CardContent className="pt-0">
                              <ul className="space-y-2">
                                {exp.description.map((desc, i) => (
                                  <li key={i} className="text-slate-300 flex items-start gap-2">
                                    <span className="text-purple-400 mt-2">•</span>
                                    {desc}
                                  </li>
                                ))}
                              </ul>
                            </CardContent>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Education Section */}
            {activeSection === 'education' && (
              <div className="space-y-6">
                {resumeData.education.map((edu, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    <Card className="bg-slate-900 border-slate-700">
                      <CardContent className="p-6">
                        <h3 className="text-xl font-semibold text-white mb-2">{edu.degree}</h3>
                        <p className="text-purple-400 font-medium mb-1">{edu.institution}</p>
                        <p className="text-slate-400 text-sm mb-2">{edu.location} • {edu.duration}</p>
                        {edu.gpa && (
                          <p className="text-slate-300">GPA: <span className="text-purple-400">{edu.gpa}</span></p>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Skills Section */}
            {activeSection === 'skills' && (
              <div className="space-y-6">
                {resumeData.skills.map((skillGroup, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    <Card className="bg-slate-900 border-slate-700">
                      <CardContent className="p-6">
                        <h3 className="text-xl font-semibold text-white mb-4">{skillGroup.category}</h3>
                        <div className="flex flex-wrap gap-2">
                          {skillGroup.items.map((skill, i) => (
                            <Badge 
                              key={i}
                              variant="secondary"
                              className="bg-purple-600/20 text-purple-300 border-purple-500/30 hover:bg-purple-600/30 transition-colors"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Projects Section */}
            {activeSection === 'projects' && (
              <div className="grid md:grid-cols-2 gap-6">
                {resumeData.projects.map((project, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    <Card className="bg-slate-900 border-slate-700 h-full hover:border-purple-500/50 transition-colors">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-xl font-semibold text-white">{project.name}</h3>
                          {project.link && (
                            <a 
                              href={project.link} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-purple-400 hover:text-purple-300 transition-colors"
                            >
                              <ExternalLink className="h-5 w-5" />
                            </a>
                          )}
                        </div>
                        <p className="text-slate-300 mb-4">{project.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, i) => (
                            <Badge 
                              key={i}
                              variant="outline"
                              className="text-slate-400 border-slate-600"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Certifications Section */}
            {activeSection === 'certifications' && resumeData.certifications && (
              <div className="space-y-6">
                {resumeData.certifications.map((cert, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    <Card className="bg-slate-900 border-slate-700">
                      <CardContent className="p-6">
                        <h3 className="text-xl font-semibold text-white mb-2">{cert.name}</h3>
                        <p className="text-purple-400 font-medium mb-1">{cert.issuer}</p>
                        <p className="text-slate-400">{cert.date}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
