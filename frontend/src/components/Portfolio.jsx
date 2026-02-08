import React, { useState, useEffect } from 'react';

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  
  const fullText = "Creating Intelligence from Data.";

  // Typewriter Effect
  useEffect(() => {
    let timer;
    if (!isDeleting && text === fullText) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && text === '') {
      timer = setTimeout(() => setIsDeleting(false), 500);
    } else {
      timer = setTimeout(() => {
        setText(prev => isDeleting ? prev.slice(0, -1) : fullText.slice(0, prev.length + 1));
      }, isDeleting ? 50 : 100);
    }
    return () => clearTimeout(timer);
  }, [text, isDeleting]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Data fetching logic
    const demoProjects = [
      {
        id: 1,
        title: "Autonomous Driving Perception System",
        description: "Engineered a real-time semantic segmentation module for L4 autonomous vehicles using custom Transformer architectures (SegFormer). Achieved 99.3% accuracy on cityscapes dataset while optimizing inference to 30ms on edge devices.",
        tags: ["PyTorch", "CUDA", "TensorRT", "C++"],
        link: "#",
        stats: { metric: "99.3%", label: "Accuracy", sub: "30ms Latency" },
        color: "from-blue-600 to-indigo-500"
      },
      {
        id: 2,
        title: "High-Frequency Algorithmic Trading Bot",
        description: "Developed a microsecond-latency arbitrage bot leveraging Deep Reinforcement Learning (PPO) to optimize execution strategies. Successfully managed a simulated $500k portfolio with a 45% annual return.",
        tags: ["Python", "Rust", "Redis", "Ray RLlib"],
        link: "#",
        stats: { metric: "45%", label: "Annual Return", sub: "$500k AUM" },
        color: "from-emerald-500 to-teal-400"
      },
      {
        id: 3,
        title: "Enterprise GenAI Knowledge Engine",
        description: "Architected a RAG-based (Retrieval-Augmented Generation) system for a Fortune 500 entity to index 50TB of proprietary legal data. Fine-tuned Llama-3 70B models to improve query relevance by 60%.",
        tags: ["LangChain", "Pinecone", "AWS Bedrock", "Docker"],
        link: "#",
        stats: { metric: "50TB", label: "Data Indexed", sub: "60% Relevance Boost" },
        color: "from-amber-500 to-orange-500"
      },
      {
         id: 4,
         title: "Medical Imaging Diagnostic Core",
         description: "Deployed a Federated Learning framework across 15 hospitals to detect early-stage tumors from MRI scans without compromising patient privacy. Published results in a leading medical AI journal.",
         tags: ["TensorFlow Federated", "Keras", "Kubernetes", "DICOM"],
         link: "#",
         stats: { metric: "15+", label: "Hospitals", sub: "Privacy Preserved" },
         color: "from-purple-600 to-pink-500"
       }
    ];

    // Simulate fetch
    setProjects(demoProjects);
    setLoading(false);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans selection:bg-cyan-500 selection:text-white overflow-x-hidden">
      
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0">
         <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600/20 rounded-full blur-[128px]"></div>
         <div className="absolute bottom-[20%] right-[-5%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[128px]"></div>
         <div className="absolute top-[40%] left-[20%] w-72 h-72 bg-cyan-600/10 rounded-full blur-[96px]"></div>
      </div>

      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0f172a]/80 backdrop-blur-md py-4 border-b border-slate-800' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent tracking-tighter cursor-pointer hover:opacity-80 transition">
            Dev<span className="text-slate-100">.Profile</span>
          </h1>
          
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-400">
            {['About', 'Experience', 'Projects', 'Skills'].map((item) => (
               <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-cyan-400 transition-colors uppercase tracking-wider text-xs">
                  {item}
               </a>
            ))}
            <a href="/resume.pdf" className="px-5 py-2.5 border border-slate-700 hover:bg-slate-800 rounded-full text-xs font-bold uppercase tracking-wider transition-colors">
               Resume
            </a>
            <a href="#contact" className="px-5 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-full text-xs font-bold uppercase tracking-wider hover:shadow-[0_0_20px_rgba(8,145,178,0.5)] transition-all transform hover:-translate-y-0.5">
              Hire Me
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="relative z-10 min-h-screen flex items-center pt-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-block px-3 py-1 bg-slate-800 rounded-full border border-slate-700">
              <span className="text-cyan-400 text-xs font-bold uppercase tracking-widest">Available for work</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight min-h-[160px] sm:min-h-auto">
              {text}
              <span className="animate-pulse text-cyan-400">|</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-lg leading-relaxed">
              I'm a Data Scientist, ML Engineer & Software Engineer passionate about building scalable AI systems and turning complex datasets into actionable insights.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#projects" className="px-8 py-4 bg-slate-100 text-slate-900 rounded-lg font-bold hover:bg-white transition shadow-[0_0_20px_rgba(255,255,255,0.3)] text-center">
                View My Work
              </a>
              <a href="#contact" className="px-8 py-4 bg-slate-800 text-slate-100 border border-slate-700 rounded-lg font-bold hover:bg-slate-700 transition text-center hover:border-slate-600">
                Contact Me
              </a>
            </div>

            <div className="flex items-center gap-8 pt-8 text-slate-500">
               <div className="flex items-center gap-2">
                  <span className="font-bold text-2xl text-slate-200">5+</span>
                  <span className="text-xs uppercase tracking-wide">Years of<br/>Experience</span>
               </div>
               <div className="flex items-center gap-2">
                  <span className="font-bold text-2xl text-slate-200">20+</span>
                  <span className="text-xs uppercase tracking-wide">Projects<br/>Completed</span>
               </div>
            </div>
          </div>
          
          {/* Hero Visual */}
          <div className="relative flex justify-center perspective-1000">
            <div className="relative w-80 h-96 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700 shadow-2xl p-6 rotate-y-12 transform hover:rotate-y-0 transition-all duration-700 ease-out group">
               {/* Card Content Simulating Code/Data */}
               <div className="h-full w-full bg-[#0f172a] rounded-xl overflow-hidden relative">
                  <div className="absolute top-0 w-full h-8 bg-slate-800 flex items-center px-4 gap-2">
                     <div className="w-3 h-3 rounded-full bg-red-500"></div>
                     <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                     <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="mt-12 px-4 space-y-3 font-mono text-xs text-slate-400">
                     <p><span className="text-purple-400">import</span> torch</p>
                     <p><span className="text-purple-400">import</span> torch.nn <span className="text-purple-400">as</span> nn</p>
                     <p>&nbsp;</p>
                     <p><span className="text-blue-400">class</span> <span className="text-yellow-400">Transformer</span>(nn.Module):</p>
                     <p className="pl-4"><span className="text-blue-400">def</span> <span className="text-yellow-400">__init__</span>(self):</p>
                     <p className="pl-8">super().<span className="text-yellow-400">__init__</span>()</p>
                     <p className="pl-8">self.encoder = ...</p>
                     <p className="pl-8 text-green-600"># Model initialized</p>
                     <div className="mt-8 p-3 bg-slate-800/50 rounded border border-slate-700 animate-pulse">
                        <div className="h-2 w-3/4 bg-slate-700 rounded mb-2"></div>
                        <div className="h-2 w-1/2 bg-slate-700 rounded"></div>
                     </div>
                  </div>
               </div>
               {/* Decorative elements */}
               <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl blur-lg opacity-60"></div>
               <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-400 rounded-xl blur-lg opacity-60"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section - ADDED */}
      <section id="experience" className="relative z-10 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
             <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500">
              Work History
            </h2>
            <p className="mt-4 text-slate-400">My professional journey</p>
          </div>
          
          <div className="relative border-l border-slate-700 ml-3 md:ml-10 space-y-12">
            <ExperienceItem 
              role="Lead AI Architect"
              company="Neural Nexus Corp"
              period="2023 - Present"
              description="Spearheading a cross-functional team of 12 MLEs and Data Engineers. Designed a multi-modal perception backend processing 10PB of video data daily. Reduced cloud compute costs by 35% via custom model quantization strategies."
            />
            <ExperienceItem 
              role="Senior Machine Learning Engineer"
              company="QuantAlpha Systems"
              period="2021 - 2023"
              description="Developed and deployed production-grade time-series forecasting models for high-frequency trading. Optimized low-latency inference pipelines (sub-5ms) using C++ and ONNX Runtime."
            />
            <ExperienceItem 
              role="AI Research Scientist"
              company="FutureTech Research Labs"
              period="2019 - 2021"
              description="Conducted cutting-edge research in Self-Supervised Learning. Published 2 papers in top-tier conferences (NeurIPS, CVPR). Collaborated with product teams to translate research prototypes into scalable commercial features."
            />
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative z-10 py-24 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="col-span-full mb-8">
              <h2 className="text-3xl font-bold text-white">Technical Arsenal</h2>
            </div>
            <SkillCard 
              title="Machine Learning" 
              icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />}
              skills={['TensorFlow', 'PyTorch', 'Scikit-Learn', 'Pandas', 'OpenCV', 'XGBoost']}
              color="blue"
            />
            <SkillCard 
              title="Backend & MLOps" 
              icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />}
              skills={['Django', 'FastAPI', 'Docker', 'Kubernetes', 'AWS SageMaker', 'MLFlow']}
              color="purple"
            />
            <SkillCard 
              title="Frontend & Viz" 
              icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />}
              skills={['React', 'Tailwind CSS', 'Tableau', 'PowerBI', 'D3.js', 'Plotly']}
              color="green"
            />
            <SkillCard 
              title="Languages" 
              icon={<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />}
              skills={['Python', 'JavaScript', 'R', 'SQL', 'C++', 'Bash']}
              color="amber"
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative z-10 py-24 bg-slate-800/30">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Selected Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {projects.map((project, index) => (
               <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Education Section - ADDED */}
       <section id="education" className="relative z-10 py-12">
        <div className="max-w-4xl mx-auto px-6">
           <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center shadow-xl">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Education</h2>
              <div className="space-y-4">
                 <div>
                    <h3 className="text-xl font-semibold text-cyan-600">Master of Science in Computer Science</h3>
                    <p className="text-slate-800">Stanford University</p>
                    <p className="text-slate-500 text-sm">2017 - 2019 • Specialization in Artificial Intelligence</p>
                 </div>
                 <div className="w-24 h-px bg-slate-200 mx-auto"></div>
                 <div>
                    <h3 className="text-xl font-semibold text-cyan-600">Bachelor of Engineering in CS</h3>
                    <p className="text-slate-800">Tech Institute</p>
                    <p className="text-slate-500 text-sm">2013 - 2017 • GPA: 3.9/4.0</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="relative z-10 py-24 text-center">
         <div className="max-w-3xl mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to start a project?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
               I am currently available for freelance or full-time positions. 
               Feel free to reach out if you want to collaborate on AI/ML solutions.
            </p>
            <div className="flex justify-center gap-4">
               <a href="mailto:hello@example.com" className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full font-bold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transform hover:-translate-y-1 transition text-lg">
                  Send a Message
               </a>
            </div>
            
            <footer className="mt-24 pt-8 border-t border-slate-800 text-slate-500 text-sm flex justify-between items-center flex-col md:flex-row gap-4">
               <p>© {new Date().getFullYear()} Designed & Built by Student.</p>
               <div className="flex gap-6">
                  <a href="#" className="hover:text-white transition">Github</a>
                  <a href="#" className="hover:text-white transition">LinkedIn</a>
                  <a href="#" className="hover:text-white transition">Twitter</a>
               </div>
            </footer>
         </div>
      </section>
      
    </div>
  );
};

// Sub-component for skills to keep it clean
const SkillCard = ({ title, icon, skills, color }) => {
   const colorClasses = {
      blue: "hover:border-blue-500/50 hover:shadow-blue-500/20",
      purple: "hover:border-purple-500/50 hover:shadow-purple-500/20",
      green: "hover:border-green-500/50 hover:shadow-green-500/20",
      amber: "hover:border-orange-500/50 hover:shadow-orange-500/20",
   };

   return (
      <div className={`p-8 bg-white rounded-2xl border border-slate-200 transition duration-300 group shadow-lg ${colorClasses[color] || colorClasses.blue}`}>
         <div className="mb-6 text-slate-500 group-hover:text-cyan-600 transition-colors duration-300">
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               {icon}
            </svg>
         </div>
         <h3 className="text-xl font-bold mb-4 text-slate-900">{title}</h3>
         <div className="flex flex-wrap gap-2">
            {skills.map(skill => (
               <span key={skill} className="px-2 py-1 text-sm text-slate-600 bg-slate-100 rounded group-hover:bg-slate-200 transition">
                  {skill}
               </span>
            ))}
         </div>
      </div>
   );
};

// Experience Item Component
const ExperienceItem = ({ role, company, period, description }) => (
   <div className="relative pl-8 md:pl-12 group">
      {/* Timeline dot */}
      <div className="absolute -left-[5px] top-2 w-3 h-3 rounded-full bg-cyan-500 ring-4 ring-slate-900 group-hover:ring-cyan-500/30 transition-all"></div>
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
         <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition">{role}</h3>
         <span className="text-sm font-mono text-slate-500 bg-slate-800 px-2 py-1 rounded">{period}</span>
      </div>
      <div className="text-lg text-slate-300 mb-2">{company}</div>
      <p className="text-slate-400">{description}</p>
   </div>
);

// Dynamic 3D Project Card
const ProjectCard = ({ project }) => {
   const [isFlipped, setIsFlipped] = useState(false);

   return (
     <div 
       className="relative h-[480px] w-full perspective-1000 cursor-pointer group"
       onClick={() => setIsFlipped(!isFlipped)}
     >
       <div className={`relative w-full h-full transition-all duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
         
         {/* Front Face */}
         <div className="absolute w-full h-full backface-hidden bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-cyan-500/20 transition duration-500">
           <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>
           <div className="p-8 h-full flex flex-col">
              <div className="flex justify-between items-start mb-6">
                 <div className={`p-3 rounded-lg bg-gradient-to-br ${project.color} bg-opacity-10 text-slate-700`}>
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                 </div>
                 <div className="text-xs font-bold text-slate-400 uppercase tracking-widest border border-slate-200 rounded-full px-3 py-1">
                    Click for details
                 </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{project.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed flex-grow">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-auto">
                 {project.tags.slice(0, 3).map(tag => (
                   <span key={tag} className="px-3 py-1 text-xs font-medium text-slate-700 bg-slate-100 rounded-full border border-slate-200">
                      {tag}
                   </span>
                 ))}
                 {project.tags.length > 3 && (
                    <span className="px-3 py-1 text-xs font-medium text-slate-500 bg-slate-50 rounded-full">+{project.tags.length - 3}</span>
                 )}
              </div>
           </div>
         </div>

         {/* Back Face */}
         <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-700 p-8 flex flex-col text-white">
            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${project.color}`}></div>
            
            <h3 className="text-xl font-bold mb-6 text-cyan-400">Project Metrics & Impact</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
               <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                  <div className="text-3xl font-bold text-white mb-1">{project.stats.metric}</div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider">{project.stats.label}</div>
               </div>
               <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                  <div className="text-lg font-bold text-white mb-1 pt-2">{project.stats.sub}</div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider">Key Result</div>
               </div>
            </div>

            <div className="mb-6">
               <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Tech Stack</h4>
               <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className={`px-2 py-1 text-xs rounded border border-slate-700 bg-slate-800/50 text-slate-300`}>
                       {tag}
                    </span>
                  ))}
               </div>
            </div>

            <div className="mt-auto">
               <a href={project.link} className={`block w-full py-3 rounded-lg font-bold text-center bg-gradient-to-r ${project.color} text-white shadow-lg transform hover:-translate-y-1 transition`}>
                  View Case Study
               </a>
            </div>
         </div>

       </div>
     </div>
   );
};

export default Portfolio;
