'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  Calculator,
  Phone,
  Mail,
  MapPin,
  Menu,
  X
} from 'lucide-react';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  // Calculadora de Caudal
  const [selectedPersons, setSelectedPersons] = useState(4);
  const calculatedCapacity = selectedPersons * 180;
  const recommendedModel = calculatedCapacity <= 1200 ? 'Kopur 1200' : 'Kopur 2500';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased selection:bg-blue-600 selection:text-white">
      
      {/* 1. HEADER TRANSPARENTE CON NAVEGACIÓN */}
      <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-24 flex items-center justify-between">
          
          {/* LOGO AQUANOVA */}
          <a href="#" className="flex items-center">
            <img
              src="https://aquanova.uno/wp-content/uploads/2025/07/an_img1logo.png"
              alt="AquaNova Logo"
              className="h-12 w-auto object-contain filter brightness-0 invert"
            />
          </a>

          {/* NAVEGACIÓN */}
          <nav className="hidden md:flex items-center space-x-10 text-sm font-medium text-white/90 tracking-wide">
            <a href="#" className="hover:text-white transition-colors">Home</a>
            <a href="#nosotros" className="hover:text-white transition-colors">Nosotros</a>
            <a href="#modelos" className="hover:text-white transition-colors">Servicios</a>
            <a href="#contacto" className="hover:text-white transition-colors">Contacto</a>
          </nav>

          {/* BOTÓN WHATSAPP */}
          <div className="hidden md:flex items-center">
            <a
              href="https://wa.me/59899000000?text=Hola%20AquaNova,%20quisiera%20informaci%C3%B3n"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-2.5 text-xs font-bold tracking-widest text-white bg-blue-600 hover:bg-blue-500 uppercase rounded-none transition-all shadow-md"
            >
              WHATSAPP
            </a>
          </div>

          {/* BOTÓN MÓVIL */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* MENÚ MÓVIL */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-blue-950/95 backdrop-blur-md px-6 py-8 space-y-4 text-white border-b border-blue-900">
            <a href="#" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm uppercase">Home</a>
            <a href="#nosotros" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm uppercase">Nosotros</a>
            <a href="#modelos" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm uppercase">Servicios</a>
            <a href="#contacto" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm uppercase">Contacto</a>
            <a
              href="https://wa.me/59899000000?text=Hola%20AquaNova"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center py-3 text-xs font-bold uppercase tracking-widest text-white bg-blue-600"
            >
              WhatsApp
            </a>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center text-center px-6 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://aquanova.uno/wp-content/uploads/2025/10/services-bg-1024x340-1.jpg')`
          }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-tr from-blue-900/80 via-sky-800/60 to-blue-600/50 mix-blend-multiply" />
        <div className="absolute inset-0 z-10 bg-blue-900/30" />

        <div className="max-w-3xl mx-auto space-y-5 pt-20 relative z-20 text-white">
          <p className="text-white/90 text-sm sm:text-base font-semibold tracking-wide">
            Gestión Inteligente Del Agua Para Tu Hogar
          </p>

          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-white drop-shadow-sm">
            Agua Con Futuro
          </h1>

          <p className="text-white/85 text-sm sm:text-base font-normal leading-relaxed max-w-2xl mx-auto pt-1">
            En <strong className="text-white font-semibold">AquaNova</strong> nos especializamos en soluciones sostenibles para aguas residuales domésticas. Instalamos plantas de tratamiento compactas y de alto rendimiento para todo tipo de viviendas y proyectos, promoviendo además la reutilización segura del agua tratada en sistemas de riego para minimizar el impacto ambiental.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <a
              href="#modelos"
              className="px-8 py-3 text-xs font-semibold tracking-widest text-white uppercase border border-white/70 hover:border-white bg-white/10 hover:bg-white/20 transition-all rounded-none"
            >
              SOLUCIONES
            </a>
            <a
              href="#nosotros"
              className="px-8 py-3 text-xs font-semibold tracking-widest text-white uppercase border border-white/70 hover:border-white bg-white/10 hover:bg-white/20 transition-all rounded-none"
            >
              NOSOTROS
            </a>
          </div>
        </div>
      </section>

      {/* 3. SECCIÓN NOSOTROS CON EL MOCKUP DEL CARTEL EN LA OFICINA */}
      <section id="nosotros" className="py-24 bg-white text-slate-800">
        <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Presencia & Compromiso</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 leading-snug">
              Tecnología Y Responsabilidad Ambiental
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Creemos en un futuro donde el cuidado del agua no sea una opción, sino una <strong className="text-slate-900 font-semibold">decisión consciente y compartida</strong>. Desarrollamos instalaciones que garantizan un tratamiento limpio, inodoro y sustentable para todo tipo de terrenos.
            </p>

            <div className="pt-2">
              <a
                href="#contacto"
                className="inline-block px-7 py-3 text-xs font-semibold tracking-widest text-blue-700 uppercase border border-blue-700 hover:bg-blue-700 hover:text-white transition-all rounded-none"
              >
                MÁS INFORMACIÓN
              </a>
            </div>
          </div>

          {/* MOCKUP CARTEL AQUANOVA */}
          <div className="lg:col-span-6">
            <div className="relative rounded-none overflow-hidden shadow-2xl border border-slate-200">
              <img
                src="https://aquanova.uno/wp-content/uploads/2025/04/mockup_cartel.jpg"
                alt="AquaNova Oficina Cartel"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 4. BANNER "SOLICITAR INFORMACIÓN" CON IMAGEN DE MONTAÑA CON NIEBLA */}
      <section className="relative py-28 px-6 text-center text-white overflow-hidden">
        
        {/* SEGUNDA IMAGEN DE FONDO: FOGS ON GREEN MOUNTAIN */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://aquanova.uno/wp-content/uploads/2025/10/fogs-on-green-mountain-1054222-1024x683-1.jpg')`
          }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-blue-950/85 via-sky-900/75 to-blue-950/85 mix-blend-multiply" />

        <div className="max-w-2xl mx-auto space-y-4 relative z-20">
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight">
            Solicitar Información
          </h2>
          <p className="text-white/85 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
            Te ofrecemos una asesoría sin costo para analizar tus necesidades y recomendarte el sistema que mejor se adapte a tu hogar, ya sea por normativa o por conciencia ecológica.
          </p>

          <div className="pt-3">
            <a
              href="#contacto"
              className="inline-block px-8 py-3 text-xs font-semibold tracking-widest text-white uppercase border border-white/80 hover:bg-white hover:text-slate-900 transition-all rounded-none"
            >
              CONTACTO
            </a>
          </div>
        </div>
      </section>

      {/* 5. SECCIÓN MODELOS KOPUR E IMAGEN DE LA PTAS */}
      <section id="modelos" className="py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Catálogo Técnico</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Plantas De Tratamiento Kopur</h2>
            <p className="text-slate-600 text-xs sm:text-sm">
              Equipos de depuración biológica de alta tecnología.
            </p>
          </div>

          {/* DESTACADO DE LA PTAS CON IMAGEN TÉCNICA RELEVADA */}
          <div className="mb-16 bg-white border border-slate-200 p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Esquema Operativo</span>
              <h3 className="text-2xl font-bold text-slate-900">Sistema Compacto De Depuración</h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Nuestras plantas biológicas realizan el tratamiento completo de efluentes sanitarios. El proceso permite obtener agua apta para reuso en riego de jardín, cumpliendo con las regulaciones medioambientales vigentes.
              </p>
            </div>
            <div className="lg:col-span-6 flex justify-center">
              <img
                src="https://aquanova.uno/wp-content/uploads/2025/07/aq_fig12.png"
                alt="Planta PTAS AquaNova"
                className="max-h-72 w-auto object-contain hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* TARJETAS KOPUR 1200 / 2500 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* KOPUR 1200 */}
            <div className="bg-white p-8 border border-slate-200 rounded-none shadow-sm flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Hasta 6 personas</span>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">Kopur 1200</h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                  Ideal para viviendas unifamiliares o cabañas. Sistema de autolimpieza Air-Lift que elimina la necesidad de camiones barométricos.
                </p>

                <ul className="space-y-2 mt-4 text-xs font-medium text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    <span>Capacidad: 1.200 L/día</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    <span>Estanque en Polietileno Virgen LLDPE</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <a
                  href="#contacto"
                  className="block w-full text-center py-3 text-xs font-bold tracking-widest text-white uppercase bg-slate-900 hover:bg-blue-600 transition-all rounded-none"
                >
                  SOLICITAR PRESUPUESTO
                </a>
              </div>
            </div>

            {/* KOPUR 2500 */}
            <div className="bg-white p-8 border-2 border-blue-600 rounded-none shadow-sm flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Hasta 13 personas</span>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">Kopur 2500</h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                  Diseñada para familias numerosas o emprendimientos. Alta eficiencia biológica con excelente capacidad de amortiguación.
                </p>

                <ul className="space-y-2 mt-4 text-xs font-medium text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    <span>Capacidad: 2.500 L/día</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    <span>5 Años de garantía total</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <a
                  href="#contacto"
                  className="block w-full text-center py-3 text-xs font-bold tracking-widest text-white uppercase bg-blue-600 hover:bg-blue-500 transition-all rounded-none"
                >
                  SOLICITAR PRESUPUESTO
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. CALCULADORA DE CAPACIDAD */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-2xl mx-auto px-6 text-center space-y-6">
          <h2 className="text-2xl font-bold">Calculá Tu Modelo</h2>

          <div className="bg-slate-800 p-6 rounded-none space-y-4 text-left border border-slate-700">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold uppercase text-slate-300">Habitantes / Integrantes:</label>
                <span className="text-blue-400 font-bold text-lg">{selectedPersons} Personas</span>
              </div>
              <input
                type="range"
                min="2"
                max="15"
                value={selectedPersons}
                onChange={(e) => setSelectedPersons(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>

            <div className="p-4 bg-slate-900 flex justify-between items-center border border-slate-700">
              <div>
                <p className="text-xs text-slate-400">Modelo Recomendado</p>
                <p className="text-xl font-bold text-blue-400">{recommendedModel}</p>
              </div>
              <a href="#contacto" className="px-5 py-2 bg-blue-600 text-xs font-bold uppercase text-white hover:bg-blue-500 transition-colors">
                Cotizar
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FORMULARIO DE CONTACTO */}
      <section id="contacto" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">Contacto</h2>
            <p className="text-slate-600 text-xs sm:text-sm">Escribinos para obtener asesoramiento técnico sin costo para tu obra o residencia.</p>
            <div className="space-y-2 text-xs font-medium text-slate-700 pt-2">
              <p>Email: contacto@aquanova.uno</p>
              <p>Uruguay</p>
            </div>
          </div>

          <div className="md:col-span-7 bg-slate-50 p-6 border border-slate-200">
            {formSubmitted ? (
              <div className="text-center py-8">
                <p className="font-bold text-slate-900">¡Mensaje Enviado Correctamente!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input type="text" required placeholder="Nombre" className="w-full border p-2 text-xs bg-white focus:outline-none focus:border-blue-600" />
                <input type="email" required placeholder="Email" className="w-full border p-2 text-xs bg-white focus:outline-none focus:border-blue-600" />
                <textarea rows={3} placeholder="Mensaje" className="w-full border p-2 text-xs bg-white focus:outline-none focus:border-blue-600"></textarea>
                <button type="submit" className="w-full py-3 bg-blue-600 text-white font-bold text-xs uppercase hover:bg-blue-500 transition-colors">
                  ENVIAR CONSULTA
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-500 py-8 text-center text-xs border-t border-slate-900">
        © {new Date().getFullYear()} AquaNova Uruguay. Todos los derechos reservados.
      </footer>

    </div>
  );
}