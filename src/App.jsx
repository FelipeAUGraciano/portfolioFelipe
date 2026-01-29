import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  ChevronDown, 
  Code2, 
  Layout, 
  Menu, 
  X,
  Palette,
  Terminal,
  Shield,
  Cloud,
  Cpu
} from 'lucide-react';

/**
 * No ambiente local (Vite), você deve manter os imports ou usar caminhos relativos.
 * Para evitar erro de compilação neste preview, os caminhos serão tratados como strings.
 */
const logoBeelive = "./src/assets/logos/beelive.png";
const logoCloudSpark = "./src/assets/logos/cloudspark.png";
const logoSCAWGAL = "./src/assets/logos/SCA.png";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const socialLinks = {
    github: "https://github.com/FelipeAUGraciano",
    linkedin: "https://www.linkedin.com/in/felipe-augusto-graciano-2b796026a/",
    email: "mailto:felipeagraciano98@gmail.com"
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const projects = [
    {
      title: "Beelive",
      category: "Software de Gestão",
      description: "Plataforma para gestão de equipes multidisciplinares em projetos complexos do ramo armamentista (IPDT/WBS).",
      myRole: "Desenvolvedor Frontend: Criação de interfaces intuitivas e integração com o Backend.",
      tags: ["React", "Management", "UX/UI"],
      icon: <Shield size={60} />,
      imageUrl: logoBeelive,
      githubUrl: "https://github.com/FelipeAUGraciano/Beelieve"
    },
    {
      title: "CloudSpark",
      category: "Inteligência Artificial & Web",
      description: "Análise de imagens de satélite CBERS4A com IA para segmentação automática de nuvens e sombras.",
      myRole: "Desenvolvedor de IA: Treinamento de modelo, preparação de dataset e deploy na AWS.",
      tags: ["Python", "AWS", "Computer Vision"],
      icon: <Cloud size={60} />,
      imageUrl: logoCloudSpark,
      githubUrl: "https://github.com/FelipeAUGraciano/cloudSpark-terminator"
    },
    {
      title: "SCA WGAL",
      category: "Fullstack & IoT",
      description: "Sistema completo de controle de acesso integrado a dispositivos IoT para portões, cancelas e sensores.",
      myRole: "Desenvolvedor Fullstack: Web, Mobile e integração direta com hardware IoT.",
      tags: ["Mobile", "IoT", "Fullstack"],
      icon: <Cpu size={60} />,
      imageUrl: logoSCAWGAL,
      githubUrl: "https://github.com/FelipeAUGraciano/SCA_Front"
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* --- Navegação --- */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          
          <div className="flex items-center gap-4 group cursor-pointer" onClick={() => scrollTo('home')}>
            <div className="relative w-12 h-12 flex items-center justify-center">
              <div className="absolute inset-0 bg-indigo-600 rounded-xl rotate-45 group-hover:animate-[spin_3s_linear_infinite] transition-transform duration-500"></div>
              <span className="relative text-white font-black text-2xl transform rotate-[315deg]">G</span>
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-xl font-black tracking-tighter uppercase group-hover:text-indigo-600 transition-colors">
                Graciano<span className="text-indigo-600">.</span>
              </span>
              <span className="text-[8px] font-bold tracking-[0.3em] text-slate-400 uppercase">Dev & Design</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-10 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
            {['Projetos', 'Sobre', 'Contato'].map((item) => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="hover:text-indigo-600 transition-colors">{item}</button>
            ))}
            <div className="flex gap-4 border-l pl-8 border-slate-200">
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 transition-colors">
                <Github size={18} />
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-b border-slate-100 p-6 flex flex-col gap-6 md:hidden">
            {['Projetos', 'Sobre', 'Contato'].map((item) => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="text-left font-black uppercase tracking-widest text-sm">
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* --- Hero Section --- */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-indigo-600 hidden lg:block transform skew-x-[-12deg] translate-x-32 shadow-2xl"></div>

        <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-[2px] bg-indigo-600"></div>
              <span className="text-indigo-600 font-bold uppercase tracking-[0.3em] text-xs">Felipe Graciano</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-10">
              Hello, my<br />
              <span className="text-slate-400">name's Felipe.</span><br />
              I'm a Dev.
            </h1>
            <p className="text-xl text-slate-600 max-w-md leading-relaxed mb-12">
              Programador Fullstack especialista em soluções web e mobile, com sólida experiência no desenvolvimento de ecossistemas conectados e integração com dispositivos IoT.
            </p>
            
            <button onClick={() => scrollTo('projetos')} className="inline-flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-indigo-600 group-hover:border-indigo-600 transition-all duration-300 shadow-sm">
                <ChevronDown className="group-hover:text-white group-hover:translate-y-1 transition-all" />
              </div>
              <span className="font-bold uppercase tracking-[0.2em] text-[10px] text-slate-500 group-hover:text-indigo-600 transition-colors">Conheça meu trabalho</span>
            </button>
          </div>

          <div className="hidden lg:flex justify-center items-center h-[600px] relative">
             <div className="relative w-full h-full flex items-center justify-center animate-in fade-in zoom-in duration-1000 delay-300">
                <div className="w-64 h-64 bg-white shadow-2xl rounded-2xl rotate-12 flex items-center justify-center animate-bounce transition-all" style={{animationDuration: '6s'}}>
                   <Code2 size={100} className="text-indigo-600" />
                </div>
                <div className="absolute top-20 left-20 w-32 h-32 bg-yellow-400 shadow-xl rounded-xl -rotate-12 animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-48 h-24 bg-blue-700 shadow-2xl transform rotate-3"></div>
                <div className="absolute top-1/2 left-0 w-12 h-12 bg-orange-500 rounded-full shadow-lg"></div>
             </div>
          </div>
        </div>
      </section>

      {/* --- Projetos --- */}
      <section id="projetos" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20">
            <h2 className="text-5xl font-black mb-4 uppercase tracking-tighter">Projetos <span className="text-indigo-600">Destaque</span></h2>
            <div className="w-20 h-2 bg-indigo-600 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((project, i) => (
              <div key={i} className="group bg-white p-5 rounded-[2rem] border border-slate-100 hover:shadow-[0_20px_50px_rgba(79,70,229,0.1)] transition-all duration-500 hover:-translate-y-3 flex flex-col h-full">
                <div className="aspect-video bg-slate-100 rounded-[1.5rem] mb-6 overflow-hidden flex items-center justify-center text-slate-300 group-hover:bg-indigo-50 transition-colors relative">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <div style={{display: 'none'}} className="group-hover:text-indigo-400 transition-colors">
                    {project.icon}
                  </div>
                  
                  <div className="absolute inset-0 bg-indigo-600/0 group-hover:bg-indigo-600/10 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100 gap-4">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" 
                       className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-xl hover:bg-indigo-600 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0">
                      <Github size={20} />
                    </a>
                  </div>
                </div>

                <div className="px-2 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-black uppercase text-indigo-600 tracking-widest">{project.category}</span>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-indigo-600 transition-colors">
                      <Github size={16} />
                    </a>
                  </div>
                  <h3 className="text-2xl font-black mb-3 group-hover:text-indigo-600 transition-colors">{project.title}</h3>
                  <p className="text-slate-600 text-sm mb-4 leading-relaxed line-clamp-3">{project.description}</p>
                  
                  <div className="bg-slate-50 p-4 rounded-xl mb-6">
                    <p className="text-[11px] font-bold text-slate-400 uppercase mb-1">Minha Atuação</p>
                    <p className="text-xs text-slate-600 leading-snug">{project.myRole}</p>
                  </div>

                  <div className="mt-auto flex gap-2 border-t border-slate-50 pt-4">
                     {project.tags.map((tag, j) => (
                        <span key={j} className="text-[9px] font-black uppercase bg-slate-100 text-slate-500 px-3 py-1 rounded-full">{tag}</span>
                     ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Sobre --- */}
      <section id="sobre" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div className="grid grid-cols-2 gap-6 relative">
             <div className="p-10 bg-indigo-600 rounded-[2.5rem] text-white flex flex-col justify-between aspect-square shadow-xl transform hover:rotate-2 transition-transform">
                <Terminal size={48} />
                <h4 className="text-3xl font-black leading-none">Clean<br />Coding</h4>
             </div>
             <div className="p-10 bg-slate-900 rounded-[2.5rem] text-white flex flex-col justify-between aspect-square mt-12 shadow-xl transform hover:-rotate-2 transition-transform">
                <Palette size={48} />
                <h4 className="text-3xl font-black leading-none">UI/UX<br />Design</h4>
             </div>
          </div>
          <div>
            <h2 className="text-5xl font-black mb-8 tracking-tighter uppercase leading-tight">Felipe<br /><span className="text-indigo-600">Graciano</span></h2>
            <p className="text-xl text-slate-600 leading-relaxed mb-10">
              Sou apaixonado por resolver problemas através da tecnologia. Minha abordagem combina uma base sólida em engenharia de software com um olhar apurado para design minimalista.
            </p>
            <div className="grid grid-cols-2 gap-y-4 font-black uppercase tracking-widest text-xs text-slate-800">
               {['JavaScript ES6+', 'React.js / Next.js', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'IoT Integration', 'Mobile Apps'].map(skill => (
                 <div key={skill} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                    {skill}
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Rodapé --- */}
      <footer id="contato" className="bg-slate-900 text-white pt-32 pb-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <h2 className="text-5xl md:text-8xl font-black mb-16 tracking-tighter leading-none">
            VAMOS CONVERSAR<br /><span className="text-indigo-500">SOBRE O SEU PROJETO?</span>
          </h2>
          <div className="group cursor-pointer">
            <a href={socialLinks.email} className="text-2xl md:text-3xl font-bold border-b-4 border-indigo-600 pb-2 hover:text-indigo-400 transition-all duration-300">
              felipeagraciano98@gmail.com
            </a>
          </div>
          
          <div className="flex gap-10 mt-20">
             <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-500 transition-all cursor-pointer hover:-translate-y-1">
              <Github size={32} />
             </a>
             <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-500 transition-all cursor-pointer hover:-translate-y-1">
              <Linkedin size={32} />
             </a>
             <a href={socialLinks.email} className="hover:text-indigo-500 transition-all cursor-pointer hover:-translate-y-1">
              <Mail size={32} />
             </a>
          </div>
          
          <div className="w-full border-t border-slate-800 mt-32 pt-12 text-center">
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">
              © 2026 Graciano • Code & Experience
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}