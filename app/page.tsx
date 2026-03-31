import Hero from "./components/Hero";
export default function Home() {
  return (
    <main className="bg-white">
      {/* Portada con el sobre */}
      <Hero />

      {/* Sección simple de Detalles (Aparece al hacer scroll hacia abajo) */}
      <section className="py-24 bg-white text-center border-t border-red-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-serif text-red-950 mb-16">Los Detalles</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-10 border border-red-100 bg-stone-50 rounded-sm">
              <h3 className="text-2xl font-serif text-red-900 mb-4">Ceremonia Religiosa</h3>
              <p className="text-xl text-stone-800 mb-2">5:00 PM</p>
              <p className="text-stone-600">Templo de San Antonio</p>
            </div>
            
            <div className="p-10 border border-red-100 bg-stone-50 rounded-sm">
              <h3 className="text-2xl font-serif text-red-900 mb-4">Recepción</h3>
              <p className="text-xl text-stone-800 mb-2">7:00 PM</p>
              <p className="text-stone-600">Hacienda Los Olivos</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}