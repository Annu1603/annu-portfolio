import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, ExternalLink, Code, Database, Smartphone, Award, BookOpen, Users } from 'lucide-react';
import './App.css';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const skills = [
    { category: 'Frontend', items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'AngularJS', 'Tailwind CSS', 'Redux'] },
    { category: 'Backend', items: ['Node.js', 'REST API', 'MongoDB', 'SQL'] },
    { category: 'Programming', items: ['C/C++', 'Java', 'Python', 'Solidity'] },
    { category: 'Tools', items: ['VS Code', 'Git/GitHub', 'MongoDB Compass', 'Figma'] }
  ];

  const projects = [
    {
      title: 'Augmented Reality Museum App',
      description: 'Interactive AR experience with 3D models, improving engagement by 40% and ratings by 25%',
      tech: ['AR', '3D Models', 'Interactive Design'],
      impact: '40% engagement increase'
    },
    {
      title: 'Voting Website',
      description: 'Decentralized voting platform using Ethereum and MetaMask to reduce fraud',
      tech: ['Blockchain', 'Ethereum', 'Solidity', 'MetaMask'],
      impact: '25% satisfaction improvement'
    },
    {
      title: 'Uber Clone',
      description: 'Full-featured ride booking app with real-time tracking and fare estimation',
      tech: ['React', 'Node.js', 'Real-time APIs'],
      impact: 'Complete ride-sharing solution'
    },
    {
      title: 'E-commerce Shopping Website',
      description: 'User-friendly online shopping platform with seamless cart management',
      tech: ['HTML', 'CSS', 'JavaScript', 'UX/UI'],
      impact: 'Enhanced shopping experience'
    },
    {
      title: 'Restaurant Ordering System',
      description: 'Dynamic ordering interface improving restaurant efficiency',
      tech: ['React', 'Node.js', 'MongoDB'],
      impact: 'Improved efficiency'
    },
    {
      title: 'Twitter Bot',
      description: 'Automated tweet interaction system using Python and Tweepy',
      tech: ['Python', 'Tweepy', 'API Integration'],
      impact: 'Automated social media'
    }
  ];

  const certifications = [
    { name: 'Modeling and Debugging Embedded Systems', issuer: 'Coursera', date: 'Apr 2025' },
    { name: 'React Native', issuer: 'Meta, Coursera', date: 'Apr 2025' },
    { name: '5G Network Fundamentals', issuer: 'Coursera', date: 'Mar 2025' },
    { name: 'Digital Forensics Essentials', issuer: 'Coursera', date: 'Oct 2024' },
    { name: 'Machine Learning with Apache Spark', issuer: 'Coursera', date: 'Oct 2024' },
    { name: 'Teamwork Skills', issuer: 'LinkedIn Learning', date: 'Nov 2022' }
  ];

  const achievements = [
    'Published review paper on e-commerce websites',
    'Completed Metachrafter Summer Internship (2 months)',
    'Completed one-month R programming course',
    'Technical expert for DroidLinx Club (Android Dev)',
    'DLL MOOCS Award 2024 for Cloud Computing'
  ];

  const NavItem = ({ id, label, icon: Icon }) => (
    <button
      onClick={() => setActiveSection(id)}
      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
        activeSection === id 
          ? 'bg-blue-600 text-white shadow-lg transform scale-105' 
          : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  const SkillBar = ({ skill, level }) => (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-gray-700">{skill}</span>
        <span className="text-sm text-gray-500">{level}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
  );

  const ProjectCard = ({ project, index }) => (
    <div className={`bg-white rounded-xl shadow-lg p-6 transform transition-all duration-500 hover:scale-105 hover:shadow-xl ${
      isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
    }`} style={{ transitionDelay: `${index * 100}ms` }}>
      <h3 className="text-xl font-bold text-gray-800 mb-3">{project.title}</h3>
      <p className="text-gray-600 mb-4">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((tech, i) => (
          <span key={i} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
            {tech}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <span className="text-green-600 font-semibold text-sm">{project.impact}</span>
        <ExternalLink className="text-blue-600 cursor-pointer hover:text-blue-800 transition-colors" size={20} />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Annu Chauhan
            </div>
            <div className="hidden md:flex space-x-2">
              <NavItem id="home" label="Home" icon={Users} />
              <NavItem id="about" label="About" icon={BookOpen} />
              <NavItem id="skills" label="Skills" icon={Code} />
              <NavItem id="projects" label="Projects" icon={Database} />
              <NavItem id="contact" label="Contact" icon={Mail} />
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-20">
        {/* Home Section */}
        {activeSection === 'home' && (
          <section className="min-h-screen relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
              <div className="absolute inset-0 bg-black/20"></div>
              {/* Floating Orbs */}
              <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute top-40 right-20 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
              <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-pink-500/30 rounded-full blur-3xl animate-pulse delay-2000"></div>
              
              {/* Floating Particles */}
              <div className="absolute inset-0">
                {[...Array(50)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`,
                      animationDuration: `${2 + Math.random() * 3}s`
                    }}
                  ></div>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="relative z-10 min-h-screen flex items-center justify-center px-6">
              <div className="max-w-6xl mx-auto">
                <div className={`transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  
                  {/* Profile Image Section */}
                  <div className="text-center mb-12">
                    <div className="relative inline-block">
                      {profileImage ? (
                        <img 
                          src={profileImage} 
                          alt="Annu Chauhan" 
                          className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-8 border-white/20 shadow-2xl backdrop-blur-sm mx-auto"
                        />
                      ) : (
                        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center border-8 border-white/20 shadow-2xl mx-auto">
                          <span className="text-6xl md:text-8xl font-bold text-white">A</span>
                        </div>
                      )}
                      
                      {/* Upload Button */}
                      <label className="absolute bottom-4 right-4 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full cursor-pointer shadow-lg transition-colors group">
                        <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                    
                    <div className="mt-8">
                      <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
                        Hi, I'm <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Annu Chauhan</span>
                      </h1>
                      <div className="text-2xl md:text-4xl font-bold mb-6">
                        <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent animate-pulse">
                          Full Stack Developer
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Animated Text */}
                  <div className="text-center mb-12">
                    <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">
                      🚀 Building innovative web applications with cutting-edge technologies<br />
                      💡 Passionate about creating seamless user experiences that matter<br />
                      🎯 Transforming ideas into reality, one line of code at a time
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16">
                    <a 
                      href="mailto:22BCS10069@cuchd.in" 
                      className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                    >
                      <div className="flex items-center space-x-3">
                        <Mail size={20} className="group-hover:rotate-12 transition-transform" />
                        <span>Let's Connect</span>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                    </a>
                    
                    <a 
                      href="https://github.com/Annu1603" 
                      className="group relative px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold backdrop-blur-sm hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                    >
                      <div className="flex items-center space-x-3">
                        <Github size={20} className="group-hover:rotate-12 transition-transform" />
                        <span>View Portfolio</span>
                      </div>
                    </a>
                  </div>

                  {/* Stats Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="group relative p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:-translate-y-2">
                      <div className="text-center">
                        <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                          7.8
                        </div>
                        <div className="text-white/80 font-medium">CGPA</div>
                        <div className="text-white/60 text-sm mt-1">Academic Excellence</div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    
                    <div className="group relative p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:-translate-y-2">
                      <div className="text-center">
                        <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                          6+
                        </div>
                        <div className="text-white/80 font-medium">Projects</div>
                        <div className="text-white/60 text-sm mt-1">Built & Deployed</div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    
                    <div className="group relative p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:-translate-y-2">
                      <div className="text-center">
                        <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
                          6+
                        </div>
                        <div className="text-white/80 font-medium">Certifications</div>
                        <div className="text-white/60 text-sm mt-1">Industry Ready</div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>

                  {/* Scroll Indicator */}
                  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                    <div className="animate-bounce">
                      <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
                        <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
                      </div>
                    </div>
                    <p className="text-white/60 text-sm mt-2 text-center">Scroll to explore</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* About Section */}
        {activeSection === 'about' && (
          <section className="min-h-screen py-20 px-6">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                About Me
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Professional Summary</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Results-driven and detail-oriented Web Developer with hands-on experience in designing and developing responsive, 
                    user-centric web applications using modern technologies including React.js, Node.js, and MongoDB.
                  </p>
                  <p className="text-gray-600 leading-relaxed mb-8">
                    Skilled in both front-end and back-end development, RESTful API integration, and performance optimization. 
                    Adept at implementing accessible and cross-browser compatible interfaces with a focus on UX/UI best practices.
                  </p>
                  
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Education</h3>
                  <div className="space-y-4">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                      <h4 className="font-bold text-lg text-blue-600">B.E. Computer Science Engineering</h4>
                      <p className="text-gray-600">Chandigarh University (2022 - Present)</p>
                      <p className="text-gray-500">CGPA: 7.8</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                      <h4 className="font-bold text-lg text-blue-600">Class XII - CBSE</h4>
                      <p className="text-gray-600">O.P.S. Vidya Mandir School, Karnal</p>
                      <p className="text-gray-500">88.8%</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Achievements & Certifications</h3>
                  <div className="space-y-4">
                    {achievements.map((achievement, index) => (
                      <div key={index} className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-md">
                        <Award className="text-yellow-500" size={20} />
                        <span className="text-gray-700">{achievement}</span>
                      </div>
                    ))}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-800 mb-6 mt-8">Recent Certifications</h3>
                  <div className="space-y-3">
                    {certifications.slice(0, 3).map((cert, index) => (
                      <div key={index} className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-800">{cert.name}</h4>
                        <p className="text-gray-600 text-sm">{cert.issuer} • {cert.date}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Skills Section */}
        {activeSection === 'skills' && (
          <section className="min-h-screen py-20 px-6">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Skills & Expertise
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                {skills.map((skillGroup, index) => (
                  <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                    <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">{skillGroup.category}</h3>
                    <div className="space-y-2">
                      {skillGroup.items.map((skill, i) => (
                        <div key={i} className="bg-gradient-to-r from-blue-100 to-purple-100 px-3 py-2 rounded-lg text-center text-sm font-medium text-gray-700">
                          {skill}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Proficiency Levels</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <SkillBar skill="React.js" level={90} />
                    <SkillBar skill="JavaScript" level={85} />
                    <SkillBar skill="HTML/CSS" level={95} />
                    <SkillBar skill="Node.js" level={80} />
                  </div>
                  <div>
                    <SkillBar skill="MongoDB" level={75} />
                    <SkillBar skill="Python" level={70} />
                    <SkillBar skill="Java" level={75} />
                    <SkillBar skill="Git/GitHub" level={85} />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Projects Section */}
        {activeSection === 'projects' && (
          <section className="min-h-screen py-20 px-6">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Featured Projects
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                  <ProjectCard key={index} project={project} index={index} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Contact Section */}
        {activeSection === 'contact' && (
          <section className="min-h-screen py-20 px-6 flex items-center justify-center">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Let's Connect
              </h2>
              <p className="text-xl text-gray-600 mb-12">
                Ready to bring your ideas to life? Let's discuss your next project!
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <Mail className="mx-auto mb-4 text-blue-600" size={40} />
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Email</h3>
                  <p className="text-gray-600">22BCS10069@cuchd.in</p>
                </div>
                
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <Phone className="mx-auto mb-4 text-green-600" size={40} />
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Phone</h3>
                  <p className="text-gray-600">+91-9350040918</p>
                </div>
                
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <Github className="mx-auto mb-4 text-purple-600" size={40} />
                  <h3 className="text-xl font-bold text-gray-800 mb-2">GitHub</h3>
                  <p className="text-gray-600">github.com/Annu1603</p>
                </div>
              </div>

              <div className="flex justify-center space-x-6">
                <a href="mailto:22BCS10069@cuchd.in" className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                  Send Message
                </a>
                <a href="https://github.com/Annu1603" className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-600 hover:text-white transition-colors font-semibold">
                  View GitHub
                </a>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4">
        <div className="flex justify-around">
          {[
            { id: 'home', icon: Users },
            { id: 'about', icon: BookOpen },
            { id: 'skills', icon: Code },
            { id: 'projects', icon: Database },
            { id: 'contact', icon: Mail }
          ].map(({ id, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveSection(id)}
              className={`p-2 rounded-lg transition-colors ${
                activeSection === id ? 'text-blue-600 bg-blue-50' : 'text-gray-600'
              }`}
            >
              <Icon size={24} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;