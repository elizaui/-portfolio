import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Персональный сайт-портфолио',
      description: 'Создала адаптивное персональное портфолио с использованием HTML, CSS и JavaScript. Разместила проекты и форму обратной связи. Хостинг на GitHub Pages или Netlify.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop',
      link: 'https://github.com/elizaui/portfolio',
      period: '2025 - Present',
    },
    {
      id: 2,
      title: 'ToDo App (React)',
      description: 'Разработала приложение для управления задачами с использованием React и LocalStorage. Использовала React Hooks и переиспользуемые компоненты. Адаптивный дизайн и чистый UI.',
      technologies: ['React', 'JavaScript', 'CSS', 'LocalStorage'],
      image: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&h=600&fit=crop',
      link: 'https://github.com/elizaui/todo-app',
      period: '2025',
    },
    {
      id: 3,
      title: 'Landing Page (командный проект)',
      description: 'Разработала адаптивный лендинг по дизайну из Figma. Использовала Flexbox, CSS Grid и media queries. Командная работа с использованием Git и GitHub.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Figma'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      link: 'https://github.com/elizaui/landing-page',
      period: '2024 - 2025',
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 min-h-screen">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Мои проекты
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/80 backdrop-blur-sm rounded-[15px] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-cyan-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {project.period}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-gradient-to-r from-blue-100 to-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full text-center bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                >
                  Подробнее
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Link
            to="/projects"
            className="inline-block bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            Посмотреть все проекты
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
