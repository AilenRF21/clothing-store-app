export default function Footer() {
  return (
    <footer className="bg-[#D9D1E9] text-[#262121] py-20 px-10 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 text-sm font-bold uppercase tracking-widest">
        <div className="space-y-6">
          <h4 className="text-base font-extrabold underline underline-offset-8 decoration-1">Somos Style K-Us</h4>
          <nav className="flex flex-col space-y-3">
            <a href="#" className="hover:line-through transition-all">Quiénes somos</a>
            <a href="#" className="hover:line-through transition-all">Términos y condiciones</a>
            <a href="#" className="hover:line-through transition-all">Contacto</a>
          </nav>
        </div>
        <div className="space-y-6">
          <h4 className="text-base font-extrabold underline underline-offset-8 decoration-1">Tienda Online</h4>
          <nav className="flex flex-col space-y-3">
            <a href="#" className="hover:line-through transition-all">Cómo comprar</a>
            <a href="#" className="hover:line-through transition-all">Medios de pago</a>
            <a href="#" className="hover:line-through transition-all">Formas de entrega</a>
          </nav>
        </div>
        <div className="space-y-6">
          <h4 className="text-base font-extrabold underline underline-offset-8 decoration-1">Contáctanos</h4>
          <nav className="flex flex-col space-y-3">
            <a href="#" className="hover:line-through transition-all">Nuestro Instagram</a>
            <a href="#" className="hover:line-through transition-all">Email</a>
            <a href="#" className="hover:line-through transition-all">WhatsApp</a>
          </nav>
        </div>
      </div>
      <div className="text-center text-xs text-[#262121]/60 mt-20 pt-10 border-t border-[#262121]/20 uppercase tracking-[0.3em]">
        © 2026 Style K-Us. Buenos Aires, Argentina.
      </div>
    </footer>
  );
}