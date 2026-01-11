import { motion } from 'framer-motion'

const Education = () => {
  const educationData = [
    {
      period: '2025-2029',
      institution: 'ИЭФ УНИВЕРСИТЕТ',
      specialization: 'Направление: Экономика и финансы',
      icon: '🎓',
    },
    {
      period: '2014-2025',
      institution: 'СРЕДНЯЯ ШКОЛА ИМ. М. САЛИХОВА',
      specialization: 'Дополнительное образование: Курс Frontend-разработки (IT)',
      icon: '📚',
    },
  ]

  return (
    <section id="education" className="py-20 px-4 min-h-screen flex items-center bg-white/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Образование
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-8"></div>
        </motion.div>

        <div className="space-y-8">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                <div className="text-5xl">{edu.icon}</div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2 md:mb-0">
                      {edu.institution}
                    </h3>
                    <span className="text-lg font-semibold text-cyan-600 bg-cyan-100 px-4 py-2 rounded-full">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-gray-600 text-lg">{edu.specialization}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
