import { motion } from 'framer-motion'

const Contacts = () => {
  const contacts = [
    {
      type: 'phone',
      label: 'Телефон',
      value: '0770346762',
      link: 'tel:+996770346762',
      icon: '📱',
      color: 'from-green-500 to-emerald-500',
    },
    {
      type: 'telegram',
      label: 'Telegram',
      value: 'elizaui',
      link: 'https://t.me/elizaui',
      icon: '✈️',
      color: 'from-blue-400 to-blue-600',
    },
    {
      type: 'instagram',
      label: 'Instagram',
      value: '_shrgzvna_1',
      link: 'https://instagram.com/_shrgzvna_1',
      icon: '📷',
      color: 'from-pink-500 to-rose-500',
    },
    {
      type: 'github',
      label: 'GitHub',
      value: 'elizaui',
      link: 'https://github.com/elizaui',
      icon: '💻',
      color: 'from-gray-700 to-gray-900',
    },
  ]

  return (
    <section id="contacts" className="py-20 px-4 min-h-screen flex items-center bg-white/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Контакты
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Свяжитесь со мной любым удобным способом. Я всегда открыта для новых проектов и сотрудничества!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contacts.map((contact, index) => (
            <motion.a
              key={contact.type}
              href={contact.link}
              target={contact.type !== 'phone' ? '_blank' : undefined}
              rel={contact.type !== 'phone' ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`bg-gradient-to-br ${contact.color} rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform`}
            >
              <div className="text-4xl mb-4">{contact.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{contact.label}</h3>
              <p className="text-sm opacity-90">{contact.value}</p>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 mb-4">Или отправьте мне email:</p>
          <a
            href="mailto:sergazyevnaeliza@gmail.com"
            className="inline-block bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            sergazyevnaeliza@gmail.com
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Contacts
