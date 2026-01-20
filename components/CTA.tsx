export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ¿Listo para comenzar?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Únete a miles de usuarios que ya están transformando su forma de trabajar.
          </p>
          <button className="bg-white text-primary-700 px-10 py-5 rounded-lg font-bold text-lg hover:bg-primary-50 transition-all duration-300 transform hover:scale-105 shadow-xl">
            Obtener Acceso Ahora
          </button>
        </div>
      </div>
    </section>
  )
}

