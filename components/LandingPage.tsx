import React from 'react';
import { ArrowRight, CheckCircle, Layout, Shield, Smartphone, MapPin, Phone, Mail, Building, Users, Clock, ChevronRight } from 'lucide-react';

interface LandingPageProps {
  onLoginClick: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick }) => {

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Navbar */}
      <nav className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-slate-100 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
             {/* Logo Icon */}
             <div className="w-10 h-10 border-2 border-brand-accent rounded bg-white flex items-center justify-center">
               <span className="text-brand-accent font-bold text-2xl leading-none pt-1">D</span>
               <span className="text-brand-accent font-bold text-xs leading-none self-start -ml-0.5">2</span>
             </div>
             <div className="flex flex-col">
                <span className="text-brand-primary font-bold text-lg leading-none tracking-tight">D SQUARE</span>
                <span className="text-brand-accent font-bold text-base leading-none tracking-wide">INFRAZONE</span>
             </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <button onClick={() => scrollToSection('services')} className="hover:text-brand-primary transition-colors">Services</button>
            <button onClick={() => scrollToSection('about')} className="hover:text-brand-primary transition-colors">About</button>
            <button onClick={() => scrollToSection('projects')} className="hover:text-brand-primary transition-colors">Projects</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-brand-primary transition-colors">Contact</button>
          </div>
          <button 
            onClick={onLoginClick}
            className="bg-brand-primary text-white px-6 py-2.5 rounded font-medium hover:bg-brand-900 transition-all shadow-lg shadow-brand-primary/20"
          >
            Client Portal
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50/50 -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-white border border-brand-primary/10 text-brand-primary px-4 py-2 rounded-full text-sm font-bold shadow-sm animate-fade-in-up">
              <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></span>
              Premium Construction Infozone
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Creating Dreams <br/> 
              With <span className="text-brand-primary">Beams</span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-lg border-l-4 border-brand-accent pl-6">
              Turn-key construction solutions with complete transparency. Track your project progress, materials, and finances in real-time through our D Square Infrazone portal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={onLoginClick} className="bg-brand-accent text-white px-8 py-4 rounded font-bold hover:bg-red-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-brand-accent/30">
                Start Your Project <ArrowRight size={20} />
              </button>
              <button onClick={() => scrollToSection('projects')} className="px-8 py-4 rounded font-bold text-brand-primary border-2 border-brand-primary/20 hover:border-brand-primary hover:bg-brand-primary/5 transition-all">
                View Portfolio
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-brand-primary/10 rounded-full blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80" 
              alt="Modern Architecture" 
              className="relative rounded shadow-2xl border-8 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500 object-cover h-[500px] w-full"
            />
            
            {/* Floating Stats Card */}
            <div className="absolute -bottom-10 -left-10 bg-brand-900 p-6 rounded shadow-xl border border-brand-800 max-w-xs">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-brand-accent p-3 rounded text-white">
                  <CheckCircle size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Project Status</p>
                  <p className="font-bold text-white">On Schedule</p>
                </div>
              </div>
              <div className="w-full bg-brand-800 h-2 rounded-full overflow-hidden">
                <div className="bg-brand-accent w-3/4 h-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-white" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-brand-900 mb-4">Why Choose D Square?</h2>
            <p className="text-slate-600">We combine traditional construction excellence with modern digital tracking.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
             {[
               { icon: Layout, title: "Transparent Planning", desc: "Detailed cost breakdowns and stage-wise tracking accessible 24/7." },
               { icon: Shield, title: "Quality Assurance", desc: "Regular site inspections, material quality logs, and certified workforce." },
               { icon: Smartphone, title: "Infozone Portal", desc: "Track progress, view photos, and manage payments from your phone." }
             ].map((f, i) => (
               <div key={i} className="p-8 rounded-xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 border-b-4 border-transparent hover:border-brand-accent group cursor-default">
                 <div className="w-14 h-14 bg-white border border-slate-200 rounded-lg flex items-center justify-center mb-6 group-hover:border-brand-primary group-hover:text-brand-primary transition-colors shadow-sm">
                   <f.icon size={28} />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
                 <p className="text-slate-500 leading-relaxed">{f.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-slate-50" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
               <div className="absolute inset-0 bg-brand-accent/10 transform translate-x-4 translate-y-4 rounded-xl"></div>
               <img 
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80" 
                  alt="Construction Site"
                  className="relative rounded-xl shadow-lg grayscale hover:grayscale-0 transition-all duration-500"
               />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-brand-900 mb-6">Engineering Excellence Since 2010</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                At D Square Constructions, we believe that a building is more than just bricks and beams—it's a foundation for the future. Our dedicated team of civil engineers, architects, and skilled workforce ensures that every project meets the highest standards of safety and durability.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                With our unique <strong>D Square Infrazone</strong> platform, we bring the construction site to your fingertips, offering unmatched transparency in an industry often clouded by uncertainty.
              </p>
              
              <div className="grid grid-cols-3 gap-6 border-t border-slate-200 pt-8">
                <div>
                  <h4 className="text-3xl font-bold text-brand-primary">50+</h4>
                  <p className="text-sm text-slate-500 mt-1">Projects Completed</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-brand-primary">120+</h4>
                  <p className="text-sm text-slate-500 mt-1">Expert Workers</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-brand-primary">15</h4>
                  <p className="text-sm text-slate-500 mt-1">Years Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Portfolio */}
      <section className="py-24 bg-white" id="projects">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-brand-900 mb-4">Featured Projects</h2>
              <p className="text-slate-600">A glimpse into our recent construction deliverables.</p>
            </div>
            <button onClick={onLoginClick} className="hidden md:flex items-center gap-2 text-brand-accent font-bold hover:gap-3 transition-all">
              View All In Portal <ChevronRight size={20} />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Skyline Heights', loc: 'Jubilee Hills', img: 'https://images.unsplash.com/photo-1600596542815-2ad4d9a44566?auto=format&fit=crop&w=600&q=80' },
              { title: 'Tech Park Atrium', loc: 'Whitefield', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80' },
              { title: 'Emerald Villa', loc: 'Coorg', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80' }
            ].map((p, i) => (
              <div key={i} className="group relative overflow-hidden rounded-xl bg-slate-900 aspect-[4/3] cursor-pointer">
                <img 
                  src={p.img} 
                  alt={p.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90"></div>
                <div className="absolute bottom-0 left-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                   <p className="text-brand-accent text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                     <MapPin size={12} /> {p.loc}
                   </p>
                   <h3 className="text-white text-xl font-bold">{p.title}</h3>
                </div>
              </div>
            ))}
          </div>
          
          <button onClick={onLoginClick} className="md:hidden w-full mt-8 py-3 border border-slate-200 rounded text-slate-600 font-medium">
            View All Projects
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-brand-900 text-white relative overflow-hidden" id="contact">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-accent/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold mb-6">Let's Build Something Great Together</h2>
              <p className="text-slate-300 mb-12 text-lg leading-relaxed">
                Ready to start your construction journey? Get in touch with us for a free consultation and quote. Our team is ready to assist you.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-lg">
                    <MapPin className="text-brand-accent" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Head Office</h4>
                    <p className="text-slate-400 mt-1">D Square Towers, Plot No. 45,<br/>Financial District, Hyderabad - 500032</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-lg">
                    <Phone className="text-brand-accent" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Call Us</h4>
                    <p className="text-slate-400 mt-1">+91 98765 43210</p>
                    <p className="text-slate-400">+91 40 1234 5678</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-lg">
                    <Mail className="text-brand-accent" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Email Us</h4>
                    <p className="text-slate-400 mt-1">info@dsquareconstructions.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-xl font-bold text-brand-900 mb-6">Send an Inquiry</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">First Name</label>
                    <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded text-slate-900 focus:outline-none focus:border-brand-primary" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Last Name</label>
                    <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded text-slate-900 focus:outline-none focus:border-brand-primary" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email Address</label>
                  <input type="email" className="w-full p-3 bg-slate-50 border border-slate-200 rounded text-slate-900 focus:outline-none focus:border-brand-primary" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Project Type</label>
                  <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded text-slate-900 focus:outline-none focus:border-brand-primary">
                    <option>Residential Villa</option>
                    <option>Apartment Complex</option>
                    <option>Commercial Space</option>
                    <option>Renovation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Message</label>
                  <textarea className="w-full p-3 bg-slate-50 border border-slate-200 rounded text-slate-900 focus:outline-none focus:border-brand-primary h-32" placeholder="Tell us about your project requirements..."></textarea>
                </div>
                <button className="w-full bg-brand-primary text-white font-bold py-4 rounded hover:bg-brand-800 transition-colors shadow-lg">
                  Submit Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-950 text-slate-300 py-12 border-t border-brand-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
             <div className="w-8 h-8 border border-brand-accent rounded flex items-center justify-center bg-white">
               <span className="text-brand-accent font-bold text-lg leading-none pt-0.5">D</span>
               <span className="text-brand-accent font-bold text-[10px] leading-none self-start -ml-0.5">2</span>
             </div>
             <div className="flex flex-col">
                <span className="text-white font-bold text-sm leading-none">D SQUARE</span>
                <span className="text-brand-accent font-bold text-xs leading-none">INFRAZONE</span>
             </div>
          </div>
          <div className="flex gap-6 text-sm">
            <button className="hover:text-white transition-colors">Privacy Policy</button>
            <button className="hover:text-white transition-colors">Terms of Service</button>
            <button className="hover:text-white transition-colors">Support</button>
          </div>
          <div className="text-sm text-slate-500">
            © 2024 D Square Constructions. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;