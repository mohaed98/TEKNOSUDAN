
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Cpu, 
  Code, 
  Bot, 
  Globe, 
  Rocket, 
  Users, 
  Mail, 
  Instagram, 
  Linkedin, 
  Twitter,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Target,
  Trophy,
  Zap,
  Quote
} from 'lucide-react';
import { Program, Stat, Project, Testimonial } from './types';

// Components
const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'الرئيسية', href: '#home' },
    { name: 'من نحن', href: '#about' },
    { name: 'البرامج', href: '#programs' },
    { name: 'المشاريع', href: '#projects' },
    { name: 'انضم إلينا', href: '#join' },
    { name: 'تواصل معنا', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'py-2 glass-card' : 'py-6 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center glow-blue">
            <Rocket className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-white">تكنو<span className="text-blue-500">سودان</span></span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              className="text-gray-300 hover:text-blue-400 transition-colors text-sm font-semibold"
            >
              {item.name}
            </a>
          ))}
          <button className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-full text-sm font-bold transition-all shadow-lg hover:shadow-blue-500/30">
            انضم الآن
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full glass-card py-6 flex flex-col items-center gap-4 animate-in slide-in-from-top-2">
          {navItems.map((item) => (
            <a key={item.name} href={item.href} onClick={() => setIsOpen(false)} className="text-white text-lg">
              {item.name}
            </a>
          ))}
          <button className="mt-4 px-8 py-3 bg-blue-600 text-white rounded-full">ابدأ رحلتك</button>
        </div>
      )}
    </nav>
  );
};

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 tech-grid -z-10"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] -z-10 animate-pulse delay-1000"></div>

      <div className="container mx-auto px-6 text-center lg:text-right flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2 space-y-8 order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-widest">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            مستقبل التكنولوجيا في السودان
          </div>
          <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight">
            نبني <span className="text-transparent bg-clip-text bg-gradient-to-l from-blue-400 to-indigo-600">المستقبل</span> <br />
            عبر التكنولوجيا
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl lg:ml-0 lg:mr-auto leading-relaxed">
            تمكين جيل جديد من المبتكرين السودانيين من خلال التدريب المتقدم والخبرة العملية في هندسة الروبوتات، الذكاء الاصطناعي، والحلول البرمجية المتطورة.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="px-10 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 glow-blue transition-all group">
              انضم إلى الفريق
              <ChevronRight className="w-5 h-5 group-hover:translate-x-[-4px] transition-transform" />
            </button>
            <button className="px-10 py-4 glass-card hover:bg-slate-800 text-white rounded-xl font-bold text-lg border border-slate-700 transition-all">
              استكشف برامجنا
            </button>
          </div>
        </div>
        
        <div className="lg:w-1/2 order-1 lg:order-2 flex justify-center">
          <div className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[500px] md:h-[500px]">
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop" 
              alt="Technology Sudan Innovation" 
              className="w-full h-full object-cover rounded-3xl float-animation shadow-2xl border-2 border-blue-500/20"
            />
            <div className="absolute -top-6 -right-6 p-6 glass-card rounded-2xl animate-bounce">
              <Bot className="w-10 h-10 text-blue-400" />
            </div>
            <div className="absolute -bottom-8 -left-8 p-6 glass-card rounded-2xl animate-bounce delay-700">
              <Code className="w-10 h-10 text-indigo-400" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const About: React.FC = () => {
  const cards = [
    { title: 'من نحن', text: 'مبادرة رائدة تهدف إلى تقليص الفجوة التكنولوجية في السودان عبر بناء كوادر وطنية محترفة.', icon: <Users className="w-8 h-8 text-blue-400"/> },
    { title: 'رؤيتنا', text: 'أن يصبح السودان مركزاً إقليمياً للابتكار التكنولوجي والتميز الهندسي في القارة الأفريقية.', icon: <Target className="w-8 h-8 text-indigo-400"/> },
    { title: 'رسالتنا', text: 'توفير بيئة تعليمية محفزة تجمع بين الجانب النظري والتطبيقي لخلق حلول ذكية لتحدياتنا.', icon: <Rocket className="w-8 h-8 text-cyan-400"/> }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold text-white">عن تكنو سودان</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <div key={i} className="p-8 glass-card rounded-3xl hover:-translate-y-2 transition-transform border border-slate-800/50">
              <div className="mb-6 bg-slate-900/50 w-16 h-16 rounded-2xl flex items-center justify-center border border-slate-700">
                {card.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{card.title}</h3>
              <p className="text-gray-400 leading-relaxed text-lg">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Programs: React.FC = () => {
  const programs: Program[] = [
    { 
      id: '1', 
      title: 'الروبوتات والميكاترونكس', 
      description: 'تصميم وبناء الأنظمة الميكانيكية والذكية من الصفر، مع التركيز على الأذرع الصناعية.',
      icon: <Bot className="w-10 h-10" /> 
    },
    { 
      id: '2', 
      title: 'الذكاء الاصطناعي', 
      description: 'تعلم خوارزميات تعلم الآلة ومعالجة البيانات وبناء نماذج تنبؤية متقدمة.',
      icon: <Cpu className="w-10 h-10" /> 
    },
    { 
      id: '3', 
      title: 'الأنظمة المدمجة', 
      description: 'برمجة المتحكمات الدقيقة وإنترنت الأشياء (IoT) للتحكم في الأجهزة والمدن الذكية.',
      icon: <Zap className="w-10 h-10" /> 
    },
    { 
      id: '4', 
      title: 'تطوير البرمجيات', 
      description: 'هندسة التطبيقات الويب والموبايل باستخدام أحدث التقنيات العالمية والمنهجيات الحديثة.',
      icon: <Code className="w-10 h-10" /> 
    },
    { 
      id: '5', 
      title: 'استعدادات TEKNOFEST', 
      description: 'برنامج مكثف لتجهيز الفرق السودانية للمنافسة في أكبر مهرجان تكنولوجي في العالم.',
      icon: <Trophy className="w-10 h-10" /> 
    },
    { 
      id: '6', 
      title: 'القيادة التقنية', 
      description: 'تطوير مهارات إدارة المشاريع التكنولوجية وريادة الأعمال في المجال التقني.',
      icon: <Globe className="w-10 h-10" /> 
    },
  ];

  return (
    <section id="programs" className="py-24 bg-slate-900/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 text-right">
          <div className="md:w-2/3">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">برامجنا التدريبية</h2>
            <p className="text-gray-400 text-lg">مناهج عالمية مصممة خصيصاً لتناسب احتياجات السوق وتحديات الابتكار.</p>
          </div>
          <button className="text-blue-400 font-bold flex items-center gap-2 group">
            عرض كل التفاصيل <ChevronRight className="w-4 h-4 group-hover:translate-x-[-4px] transition-transform" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((p) => (
            <div key={p.id} className="group p-8 glass-card rounded-3xl hover:border-blue-500/50 transition-all flex flex-col items-start gap-4">
              <div className="p-4 bg-blue-900/20 rounded-2xl text-blue-500 group-hover:scale-110 transition-transform">
                {p.icon}
              </div>
              <h3 className="text-2xl font-bold text-white">{p.title}</h3>
              <p className="text-gray-400 leading-relaxed">{p.description}</p>
              <div className="mt-auto pt-6 w-full">
                <button className="w-full py-3 rounded-xl border border-slate-700 hover:bg-blue-600 transition-colors text-white font-bold">
                  سجل الآن
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Stats: React.FC = () => {
  const stats: Stat[] = [
    { label: 'طالب متدرب', value: 500, suffix: '+' },
    { label: 'مشروع مبتكر', value: 85, suffix: '+' },
    { label: 'شريك استراتيجي', value: 12, suffix: '' },
    { label: 'مسابقة دولية', value: 5, suffix: '+' },
  ];

  return (
    <section className="py-20 relative overflow-hidden bg-blue-600">
      <div className="container mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <div key={i} className="text-center text-white space-y-2">
            <div className="text-4xl md:text-6xl font-black">
              {s.value}{s.suffix}
            </div>
            <div className="text-blue-100 font-semibold uppercase tracking-wider">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Projects: React.FC = () => {
  const projects: Project[] = [
    { title: 'روبوت إزالة الألغام الذكي', category: 'الروبوتات', imageUrl: 'https://images.unsplash.com/photo-1531746790731-6c087fecd05a?q=80&w=800&auto=format&fit=crop' },
    { title: 'منصة إدارة الطاقة بالذكاء الاصطناعي', category: 'البرمجيات', imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop' },
    { title: 'طائرة بدون طيار زراعية', category: 'الميكاترونكس', imageUrl: 'https://images.unsplash.com/photo-1473968512647-3e44a224fe8f?q=80&w=800&auto=format&fit=crop' },
    { title: 'نظام مراقبة جودة المياه الذكي', category: 'IoT', imageUrl: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=800&auto=format&fit=crop' },
  ];

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-white text-center mb-16">إنجازاتنا ومشاريعنا</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <div key={i} className="group relative overflow-hidden rounded-3xl aspect-video cursor-pointer">
              <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8">
                <span className="text-blue-400 font-bold mb-2">{p.category}</span>
                <h3 className="text-2xl font-bold text-white">{p.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/testimonials.json')
      .then(res => res.json())
      .then(data => {
        setTestimonials(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching testimonials:", err);
        setLoading(false);
      });
  }, []);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  useEffect(() => {
    if (testimonials.length === 0) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length, nextSlide]);

  if (loading || testimonials.length === 0) return null;

  return (
    <section className="py-24 bg-slate-900/50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center relative">
          <Quote className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 text-blue-500/10 -z-0" />
          <h2 className="text-3xl font-bold text-white mb-16 relative z-10">قصص نجاح من قلب المبادرة</h2>
          
          <div className="relative min-h-[400px] flex items-center justify-center">
            {testimonials.map((t, i) => (
              <div 
                key={i} 
                className={`absolute inset-0 transition-all duration-700 ease-in-out transform ${
                  i === activeIndex 
                    ? 'opacity-100 translate-x-0 scale-100 z-20' 
                    : 'opacity-0 translate-x-12 scale-95 pointer-events-none z-10'
                }`}
              >
                <div className="p-10 glass-card rounded-[2.5rem] text-right shadow-2xl border border-blue-500/20">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <img 
                      src={t.avatar} 
                      alt={t.name} 
                      className="w-24 h-24 rounded-full border-4 border-blue-500/30 object-cover shadow-xl flex-shrink-0" 
                    />
                    <div className="flex-1 space-y-4">
                      <p className="text-gray-200 italic leading-relaxed text-xl">"{t.content}"</p>
                      <div>
                        <h4 className="text-white font-bold text-2xl">{t.name}</h4>
                        <p className="text-blue-400 font-semibold">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Carousel Controls */}
            <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-6">
              <button 
                onClick={prevSlide}
                className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center text-white hover:bg-blue-600 transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
              
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button 
                    key={i} 
                    onClick={() => setActiveIndex(i)}
                    className={`h-2 rounded-full transition-all ${i === activeIndex ? 'w-8 bg-blue-500' : 'w-2 bg-slate-700'}`}
                  />
                ))}
              </div>

              <button 
                onClick={nextSlide}
                className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center text-white hover:bg-blue-600 transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="glass-card rounded-[3rem] p-12 lg:p-20 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
          
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-black text-white">تواصل معنا الآن</h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                هل لديك فكرة مشروع أو ترغب في الانضمام لبرامجنا؟ نحن هنا للاستماع إليك ومساعدتك في تحقيق طموحاتك التقنية.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center text-blue-500">
                    <Mail />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 font-bold">بريد إلكتروني</div>
                    <div className="text-white font-bold text-lg">info@technosudan.org</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center text-blue-500">
                    <Globe />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 font-bold">الموقع</div>
                    <div className="text-white font-bold text-lg">الخرطوم، السودان</div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-6">
                {[Twitter, Instagram, Linkedin].map((Icon, idx) => (
                  <a key={idx} href="#" className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-gray-400 hover:text-blue-500 hover:bg-slate-700 transition-all">
                    <Icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-4">
                <input type="text" placeholder="الاسم الكامل" className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-white focus:border-blue-500 outline-none transition-all" />
                <input type="email" placeholder="البريد الإلكتروني" className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-white focus:border-blue-500 outline-none transition-all" />
              </div>
              <input type="text" placeholder="الموضوع" className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-white focus:border-blue-500 outline-none transition-all" />
              <textarea placeholder="رسالتك..." rows={6} className="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-4 text-white focus:border-blue-500 outline-none transition-all"></textarea>
              <button className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-blue-500/30 transition-all">
                إرسال الرسالة
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Newsletter: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <h3 className="text-2xl font-bold text-white">اشترك في نشرتنا البريدية</h3>
          <p className="text-gray-400">ابقَ على اطلاع بأحدث البرامج والفرص المتاحة.</p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input type="email" placeholder="بريدك الإلكتروني" className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-6 py-4 text-white outline-none focus:border-blue-500 transition-all" />
            <button className="px-8 py-4 bg-white text-blue-900 rounded-xl font-bold hover:bg-blue-50 transition-colors">
              اشترك الآن
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-slate-900">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <Rocket className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold text-white">تكنو سودان</span>
        </div>
        
        <p className="text-gray-500 text-sm">
          جميع الحقوق محفوظة &copy; {new Date().getFullYear()} تكنو سودان.
        </p>

        <div className="flex gap-6 text-sm font-semibold text-gray-500">
          <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
          <a href="#" className="hover:text-white transition-colors">شروط الاستخدام</a>
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <Stats />
        <Projects />
        <Testimonials />
        <Contact />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default App;
