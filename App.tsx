
import React, { useState, useMemo, useEffect } from 'react';
import ProductCard from './components/ProductCard';
import { PRODUCTS, CATEGORIES } from './constants';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'Todos') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const NavLink = ({ to, children }: { to: Page, children?: React.ReactNode }) => (
    <button 
      onClick={() => navigateTo(to)}
      className={`text-sm font-bold uppercase tracking-widest relative transition-all duration-300 ${
        currentPage === to ? 'text-[#D4AF37]' : 'text-slate-400 hover:text-white'
      } after:content-[''] after:absolute after:w-0 after:h-[1px] after:bottom-[-4px] after:left-0 after:bg-[#D4AF37] after:transition-all hover:after:w-full`}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-[#f8fafc] font-sans selection:bg-[#D4AF37]/30">
      
      {/* Header Branding (Logo) */}
      <div className="fixed top-6 left-6 z-[200] hidden lg:block">
        <img 
          src="https://firebasestorage.googleapis.com/v0/b/gen-lang-client-0420780722.firebasestorage.app/o/Logos%20de%20App%2FFerTaise.png?alt=media&token=ffcd9a64-9908-46c0-b6a6-b058b010e86c" 
          alt="FerTaise Tech" 
          className="h-12 w-auto drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]"
        />
      </div>

      {/* Floating Action Button */}
      <a 
        href="https://wa.me/5512997569426" 
        target="_blank" 
        className="fixed bottom-8 right-8 z-[200] w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white text-3xl shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform active:scale-95 group"
      >
        <i className="fab fa-whatsapp"></i>
        <span className="absolute right-full mr-4 bg-white text-[#0a0805] text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">Atendimento VIP</span>
      </a>

      {/* Luxury Navigation */}
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 border-b border-white/5 ${scrolled || currentPage !== 'home' ? 'py-4 bg-[#0a0805]/95 backdrop-blur-xl' : 'py-8 bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <button onClick={() => navigateTo('home')} className="flex items-center gap-3">
            <span className="text-xl font-black tracking-tighter uppercase">FerTaise <span className="text-[#D4AF37]">Tech</span></span>
          </button>
          
          <div className="hidden lg:flex space-x-12 items-center">
            <NavLink to="home">Home</NavLink>
            <NavLink to="sobre">Sobre</NavLink>
            <NavLink to="apps">Portfólio</NavLink>
            <NavLink to="solucoes">Soluções</NavLink>
            <NavLink to="empresas">Empresas</NavLink>
            <button 
              onClick={() => navigateTo('contato')}
              className="border-2 border-[#C9A24D] text-[#C9A24D] hover:bg-[#C9A24D] hover:text-[#0a0805] px-8 py-2.5 rounded-full text-xs font-black uppercase tracking-[0.2em] transition-all duration-500 active:scale-95"
            >
              Contato
            </button>
          </div>

          <button onClick={() => setIsMenuOpen(true)} className="lg:hidden text-[#C9A24D] text-2xl">
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </nav>

      {/* Content Router */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <>
            {/* Hero Section */}
            <section className="relative pt-64 pb-32 px-6 overflow-hidden min-h-screen flex items-center">
              <div className="absolute inset-0 bg-[#000]">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-[#D4AF37]/5 blur-[150px] rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-1/3 h-full bg-blue-500/5 blur-[150px] rounded-full"></div>
              </div>
              <div className="max-w-7xl mx-auto w-full relative z-10">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C9A24D]/10 border border-[#C9A24D]/20 text-[#D4AF37] text-[10px] uppercase tracking-[0.3em] font-black mb-10">
                    <span className="flex h-2 w-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
                    Premium Software Engineering
                  </div>
                  <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.95] mb-10 tracking-tighter">
                    TECNOLOGIA <br/>
                    DE <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C9A24D] via-[#f9e272] to-[#b8860b]">ELITE</span>
                  </h1>
                  <p className="text-slate-400 text-xl md:text-2xl mb-14 leading-relaxed font-medium border-l-2 border-[#D4AF37]/30 pl-8">
                    Elevando negócios ao patamar de excelência global com ecossistemas digitais robustos e design de alto luxo.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-6">
                    <button 
                      onClick={() => navigateTo('apps')}
                      className="bg-gradient-to-r from-[#C9A24D] to-[#D4AF37] text-[#0a0805] px-12 py-6 rounded-2xl font-black text-lg hover:brightness-110 transition-all shadow-2xl active:scale-95 uppercase tracking-widest"
                    >
                      Explorar Portfólio
                    </button>
                    <button 
                      onClick={() => navigateTo('solucoes')}
                      className="bg-white/5 backdrop-blur-md text-white border border-white/10 px-12 py-6 rounded-2xl font-black text-lg hover:bg-white/10 transition-all active:scale-95 uppercase tracking-widest"
                    >
                      Soluções Sob Medida
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {currentPage === 'sobre' && (
          <section className="pt-48 pb-32 px-6 max-w-7xl mx-auto">
             <div className="max-w-4xl mx-auto">
                <span className="text-[#D4AF37] text-xs font-black uppercase tracking-[0.4em] mb-6 block">Institucional</span>
                <h2 className="text-5xl md:text-7xl font-black text-white mb-12 uppercase tracking-tighter">Sobre a <span className="text-[#D4AF37]">FerTaise Tech</span></h2>
                
                <div className="space-y-8 text-xl text-slate-400 leading-relaxed font-medium mb-20">
                   <p>
                      A FerTaise Tech é uma empresa de tecnologia focada no desenvolvimento de aplicativos, plataformas digitais e soluções WebView de alta performance. Atuamos na criação de ecossistemas digitais modernos, escaláveis e seguros, atendendo empresas, empreendedores e organizações que buscam inovação e resultados reais.
                   </p>
                   <p>
                      Nossa atuação combina tecnologia, estratégia e execução, entregando produtos digitais que conectam negócios ao futuro.
                   </p>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                   <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                      <h4 className="text-[#D4AF37] font-black uppercase tracking-widest text-sm mb-4">Missão</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">Desenvolver soluções tecnológicas inteligentes que impulsionem negócios e facilitem a transformação digital.</p>
                   </div>
                   <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                      <h4 className="text-[#D4AF37] font-black uppercase tracking-widest text-sm mb-4">Visão</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">Ser referência em tecnologia aplicada, criando produtos digitais robustos, escaláveis e acessíveis.</p>
                   </div>
                   <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
                      <h4 className="text-[#D4AF37] font-black uppercase tracking-widest text-sm mb-4">Valores</h4>
                      <ul className="text-slate-500 text-sm leading-relaxed space-y-2">
                         <li>• Inovação contínua</li>
                         <li>• Qualidade e desempenho</li>
                         <li>• Compromisso com resultados</li>
                         <li>• Ética e transparência</li>
                      </ul>
                   </div>
                </div>
             </div>
          </section>
        )}

        {currentPage === 'solucoes' && (
          <section className="pt-48 pb-32 px-6 max-w-7xl mx-auto">
             <div className="text-center mb-24">
                <span className="text-[#D4AF37] text-xs font-black uppercase tracking-[0.4em] mb-6 block">Expertise</span>
                <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter">Nossas <span className="text-[#D4AF37]">Soluções</span></h2>
             </div>

             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                   { title: 'Desenvolvimento de Apps', desc: 'Criamos aplicativos modernos utilizando arquitetura WebView e tecnologias escaláveis, garantindo performance e rápida implementação.' },
                   { title: 'Plataformas SaaS', desc: 'Desenvolvemos sistemas SaaS sob medida, preparados para múltiplos clientes, controle administrativo e crescimento contínuo.' },
                   { title: 'Sistemas WebView', desc: 'Soluções WebView otimizadas para Android, com foco em custo-benefício, escalabilidade e integração moderna.' },
                   { title: 'Soluções Personalizadas', desc: 'Projetos desenvolvidos conforme a necessidade do cliente, integrando tecnologia, automação e estratégia digital.' },
                   { title: 'Integrações Tecnológicas', desc: 'Integração com Firebase, autenticação, banco de dados em tempo real e serviços em nuvem de alto nível.' },
                   { title: 'Consultoria Digital', desc: 'Apoio estratégico para digitalização de processos e otimização de infraestrutura tecnológica corporativa.' }
                ].map((s, idx) => (
                   <div key={idx} className="p-10 rounded-[32px] bg-[#0a0805] border border-white/5 hover:border-[#D4AF37]/30 transition-all group">
                      <h4 className="text-white font-black text-xl mb-6 uppercase tracking-tight group-hover:text-[#D4AF37] transition-colors">{s.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
                   </div>
                ))}
             </div>

             <div className="mt-24 text-center">
                <button 
                  onClick={() => navigateTo('contato')}
                  className="bg-[#C9A24D] text-[#0a0805] px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-2xl hover:brightness-110 active:scale-95 transition-all"
                >
                   Solicitar Proposta
                </button>
             </div>
          </section>
        )}

        {currentPage === 'contato' && (
          <section className="pt-48 pb-32 px-6 max-w-7xl mx-auto">
             <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-20">
                <div>
                   <span className="text-[#D4AF37] text-xs font-black uppercase tracking-[0.4em] mb-6 block">Atendimento</span>
                   <h2 className="text-5xl md:text-6xl font-black text-white mb-10 uppercase tracking-tighter">Fale com a <br/><span className="text-[#D4AF37]">FerTaise Tech</span></h2>
                   <p className="text-xl text-slate-400 leading-relaxed font-medium mb-12">
                      Estamos prontos para entender seu projeto e apresentar a melhor solução tecnológica para o seu negócio. Transforme sua ideia em um produto digital profissional.
                   </p>
                   
                   <div className="space-y-6">
                      <a href="https://wa.me/5512997569426" target="_blank" className="flex items-center gap-6 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
                         <div className="w-14 h-14 rounded-xl bg-[#25D366]/10 flex items-center justify-center text-[#25D366] text-2xl group-hover:scale-110 transition-transform">
                            <i className="fab fa-whatsapp"></i>
                         </div>
                         <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">WhatsApp Business</p>
                            <p className="text-white font-bold text-lg">+55 12 99756-9426</p>
                         </div>
                      </a>
                   </div>
                </div>

                <div className="bg-[#0a0805] p-10 rounded-[40px] border border-white/5 shadow-2xl">
                   <h4 className="text-white font-black text-xl uppercase mb-10 tracking-tight">Envie sua demanda</h4>
                   <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                      <div>
                         <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Seu Nome</label>
                         <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-[#D4AF37]/50" placeholder="Ex: João Silva" />
                      </div>
                      <div>
                         <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Email Corporativo</label>
                         <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-[#D4AF37]/50" placeholder="exemplo@empresa.com" />
                      </div>
                      <div>
                         <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Sua Necessidade</label>
                         <textarea className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white h-32 focus:outline-none focus:border-[#D4AF37]/50" placeholder="Descreva brevemente seu projeto..."></textarea>
                      </div>
                      <button className="w-full bg-gradient-to-r from-[#C9A24D] to-[#D4AF37] text-[#0a0805] font-black uppercase tracking-widest py-5 rounded-xl shadow-xl hover:brightness-110 transition-all">Enviar Mensagem</button>
                   </form>
                </div>
             </div>
          </section>
        )}

        {currentPage === 'apps' && (
          <section className="pt-48 pb-32 px-6 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-10">
              <div className="max-w-xl">
                <h2 className="text-5xl font-black text-white mb-6 uppercase tracking-tighter">App <span className="text-[#D4AF37]">Showcase</span></h2>
                <p className="text-slate-500 text-lg font-medium">Excelência técnica traduzida em produtos digitais de alta performance.</p>
              </div>
              <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                {CATEGORIES.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
                      activeCategory === cat 
                      ? 'bg-[#C9A24D] text-[#0a0805] shadow-2xl shadow-[#C9A24D]/20' 
                      : 'bg-[#111] text-slate-500 hover:bg-[#1a1a1a] border border-white/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {currentPage === 'empresas' && (
          <section className="pt-48 pb-32 px-6 max-w-7xl mx-auto text-center">
            <h2 className="text-4xl font-black text-[#D4AF37] uppercase mb-8">Empresas</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Nossas soluções corporativas são desenhadas para máxima escalabilidade e segurança. Atendemos desde startups a grandes corporações com o padrão ouro da FerTaise Tech.</p>
            <button onClick={() => navigateTo('contato')} className="mt-12 bg-white/5 px-10 py-4 rounded-xl text-[#C9A24D] font-bold uppercase tracking-widest border border-white/10 hover:bg-white/10">Falar com Consultor</button>
          </section>
        )}
      </main>

      {/* Luxury Footer */}
      <footer className="bg-[#050505] pt-32 pb-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-20 mb-24">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-10">
                <img src="https://firebasestorage.googleapis.com/v0/b/gen-lang-client-0420780722.firebasestorage.app/o/Logos%20de%20App%2FFerTaise.png?alt=media&token=ffcd9a64-9908-46c0-b6a6-b058b010e86c" className="h-10 w-auto" />
                <span className="text-2xl font-black tracking-tighter uppercase">FerTaise <span className="text-[#D4AF37]">Tech</span></span>
              </div>
              <p className="text-slate-500 max-w-sm mb-10 font-medium leading-relaxed">
                Referência em engenharia de software de luxo e soluções digitais de alto impacto corporativo.
              </p>
              <div className="flex gap-6">
                 {['instagram', 'linkedin-in', 'youtube'].map(s => (
                   <a key={s} href="#" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-[#C9A24D] hover:bg-[#C9A24D] hover:text-[#0a0805] transition-all duration-300 border border-white/5">
                    <i className={`fab fa-${s}`}></i>
                   </a>
                 ))}
              </div>
            </div>
            <div>
              <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-10">Menu</h4>
              <ul className="space-y-5 text-slate-500 text-xs font-black uppercase tracking-widest">
                <li><button onClick={() => navigateTo('sobre')} className="hover:text-[#D4AF37]">Institucional</button></li>
                <li><button onClick={() => navigateTo('apps')} className="hover:text-[#D4AF37]">Portfólio</button></li>
                <li><button onClick={() => navigateTo('solucoes')} className="hover:text-[#D4AF37]">Consultoria</button></li>
                <li><button onClick={() => navigateTo('contato')} className="hover:text-[#D4AF37]">Atendimento</button></li>
              </ul>
            </div>
            <div>
               <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-10">Privacidade</h4>
               <ul className="space-y-5 text-slate-500 text-xs font-black uppercase tracking-widest">
                  <li><a href="/privacy.html" className="hover:text-[#D4AF37]">Políticas</a></li>
                  <li><a href="/terms.html" className="hover:text-[#D4AF37]">Condições</a></li>
               </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.5em]">© 2025 FerTaise Tech | O Padrão Ouro do Software</p>
            <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.5em]">Mérida • SP • Global</p>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-[210] bg-[#050505]/98 backdrop-blur-2xl transition-all duration-700 flex flex-col p-12 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="flex justify-between items-center mb-24">
          <span className="text-xl font-black uppercase tracking-tighter">FerTaise <span className="text-[#D4AF37]">Tech</span></span>
          <button onClick={() => setIsMenuOpen(false)} className="text-[#C9A24D] text-5xl font-thin">&times;</button>
        </div>
        <div className="flex flex-col gap-10 text-4xl font-black uppercase tracking-tighter">
          <button onClick={() => navigateTo('home')} className="text-left hover:text-[#D4AF37]">Home</button>
          <button onClick={() => navigateTo('sobre')} className="text-left hover:text-[#D4AF37]">Sobre</button>
          <button onClick={() => navigateTo('apps')} className="text-left hover:text-[#D4AF37]">Portfólio</button>
          <button onClick={() => navigateTo('solucoes')} className="text-left hover:text-[#D4AF37]">Soluções</button>
          <button onClick={() => navigateTo('contato')} className="text-[#D4AF37] text-left">Contato</button>
        </div>
      </div>
    </div>
  );
};

export default App;
