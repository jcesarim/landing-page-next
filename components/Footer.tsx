export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold text-xl mb-4">Producto</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition">Características</a></li>
              <li><a href="#" className="hover:text-white transition">Precios</a></li>
              <li><a href="#" className="hover:text-white transition">Actualizaciones</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold text-xl mb-4">Compañía</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition">Acerca de</a></li>
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
              <li><a href="#" className="hover:text-white transition">Carreras</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold text-xl mb-4">Soporte</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition">Ayuda</a></li>
              <li><a href="#" className="hover:text-white transition">Documentación</a></li>
              <li><a href="#" className="hover:text-white transition">Contacto</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold text-xl mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition">Privacidad</a></li>
              <li><a href="#" className="hover:text-white transition">Términos</a></li>
              <li><a href="#" className="hover:text-white transition">Cookies</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center">
          <p>&copy; {new Date().getFullYear()} Landing Page Next.js. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

