const features = [
  {
    icon: '🚀',
    title: 'Rápido y Eficiente',
    description: 'Optimizado para ofrecer el mejor rendimiento y velocidad en cada interacción.',
  },
  {
    icon: '🔒',
    title: 'Seguro y Confiable',
    description: 'Protección de datos de nivel empresarial con las mejores prácticas de seguridad.',
  },
  {
    icon: '💡',
    title: 'Fácil de Usar',
    description: 'Interfaz intuitiva diseñada para que cualquier persona pueda usarla sin complicaciones.',
  },
  {
    icon: '📱',
    title: 'Multiplataforma',
    description: 'Funciona perfectamente en todos tus dispositivos: escritorio, tablet y móvil.',
  },
  {
    icon: '⚡',
    title: 'Potente',
    description: 'Herramientas avanzadas que te permiten hacer más en menos tiempo.',
  },
  {
    icon: '🎨',
    title: 'Personalizable',
    description: 'Adapta la plataforma a tus necesidades con opciones de personalización flexibles.',
  },
]

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Características Principales
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Todo lo que necesitas en un solo lugar
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

