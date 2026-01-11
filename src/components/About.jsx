import { motion } from 'framer-motion'

const About = () => {
  const achievements = [
    {
      title: 'Завершен курс Frontend-разработки',
      description: 'Прошла полный курс по Frontend-разработке в Bootcamp OKURMEN',
      icon: '🎓',
    },
    {
      title: 'Создано 3+ проектов',
      description: 'Разработала несколько полноценных веб-приложений',
      icon: '💻',
    },
    {
      title: 'Работа с современными технологиями',
      description: 'Опыт работы с React, Redux, Tailwind CSS и другими',
      icon: '⚡',
    },
  ]

  const works = [
    {
      title: 'Адаптивная верстка',
      description: 'Создание адаптивных интерфейсов с использованием Flexbox, CSS Grid и Media Queries',
    },
    {
      title: 'Работа с API',
      description: 'Интеграция REST API и GraphQL в веб-приложения',
    },
    {
      title: 'Командная работа',
      description: 'Опыт работы в команде с использованием Git и GitHub',
    },
  ]

  return (
    <section id="about" className="py-20 px-4 min-h-screen flex items-center">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Обо мне
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Начинающий Frontend-разработчик с базовыми и практическими знаниями HTML, CSS, JavaScript и React. 
            Прошла курс по Frontend-разработке, умею создавать адаптивные интерфейсы и работать с API. 
            Стремлюсь развиваться в сфере веб- и мобильной разработки и применять знания на реальных проектах.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Мои достижения */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="mr-3">🏆</span>
              Мои достижения
            </h3>
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg hover:scale-105 transition-transform duration-300"
                >
                  <div className="flex items-start">
                    <span className="text-3xl mr-4">{achievement.icon}</span>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">
                        {achievement.title}
                      </h4>
                      <p className="text-gray-600 text-sm">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Мои работы */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="mr-3">💼</span>
              Мои работы
            </h3>
            <div className="space-y-4">
              {works.map((work, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="p-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg hover:scale-105 transition-transform duration-300"
                >
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {work.title}
                  </h4>
                  <p className="text-gray-600 text-sm">{work.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Контакты */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center flex items-center justify-center">
            <span className="mr-3">📞</span>
            Контакты
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Telegram */}
            <motion.a
              href="https://t.me/elizaui"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 text-center group"
            >
              <div className="text-4xl mb-3">✈️</div>
              <h4 className="font-semibold text-gray-800 mb-2">Telegram</h4>
              <p className="text-blue-600 group-hover:text-blue-700 transition-colors">@elizaui</p>
            </motion.a>

            {/* Телефон */}
            <motion.a
              href="tel:+996770346762"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.6 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 text-center group"
            >
              <div className="text-4xl mb-3">📱</div>
              <h4 className="font-semibold text-gray-800 mb-2">Телефон</h4>
              <p className="text-green-600 group-hover:text-green-700 transition-colors">0770346762</p>
            </motion.a>

            {/* Email */}
            <motion.a
              href="mailto:sergazyevnaeliza@gmail.com"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.7 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 text-center group"
            >
              <div className="text-4xl mb-3">📧</div>
              <h4 className="font-semibold text-gray-800 mb-2">Email</h4>
              <p className="text-cyan-600 group-hover:text-cyan-700 transition-colors text-sm break-all">sergazyevnaeliza@gmail.com</p>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
