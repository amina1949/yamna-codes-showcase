import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Download, Menu, X, Star, Code, Database, Sparkles, Trophy, User, GraduationCap, Briefcase, FolderOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import yamnaProfile from '@/assets/yamna-profile.png';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('accueil');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
    setActiveSection(id);
  };

  const skills = {
    frontend: ['HTML', 'CSS', 'JavaScript', 'React','TypeScript','bootstrap'],
    backend: ['Laravel', 'Node.js', 'Express'],
    database: ['MySQL', 'PostgreSQL', 'MongoDB'],
    tools: ['Git & GitHub' ,'Version Control' ,'Docker' ,'Postman' ,'VS Code']
  };

  const projects = [
    {
      title: "Site Web de Club de Sport",
      description: "Système de réservation en temps réel avec gestion des équipements sportifs",
      features: ["Réservation temps réel", "Gestion équipements", "Interface responsive", "Authentification"],
      gradient: "from-blue-500 to-cyan-500",
      emoji: "🏆"
    },
    {
      title: "Site Web Menu Digital",
      description: "Interface administrateur avancée avec gestion complète des services",
      features: ["Interface admin", "Gestion clients", "Notifications", "Dashboard analytique"],
      gradient: "from-purple-500 to-pink-500",
      emoji: "🍽️"
    },
    {
      title: "Application de Quiz",
      description: "Quiz interactif avec système de scoring en temps réel",
      features: ["Questions multiples", "Scoring temps réel", "Catégories variées", "Statistiques"],
      gradient: "from-green-500 to-teal-500",
      emoji: "🧠"
    }
  ];

  const softSkills = [
    { name: "Travail d'équipe", icon: "👥" },
    { name: "Résolution de problèmes", icon: "🧩" },
    { name: "Créativité", icon: "🎨" },
    { name: "Gestion BDD", icon: "🗄️" }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/3 -left-40 w-60 h-60 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 right-1/4 w-40 h-40 bg-gradient-to-br from-pink-500/20 to-red-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollY > 100 ? 'bg-background/80 backdrop-blur-md shadow-lg border-b border-border' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              Yamna Maskadal
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {[
                { id: 'accueil', label: 'Accueil' },
                { id: 'apropos', label: 'À Propos' },
                { id: 'competences', label: 'Compétences' },
                { id: 'projets', label: 'Projets' },
                { id: 'formation', label: 'Formation' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative transition-all duration-300 hover:text-primary ${
                    activeSection === item.id ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-primary to-purple-500 animate-slide-up"></div>
                  )}
                </button>
              ))}
               <a 
                href="https://github.com/amina1949" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Github size={20} />
                GitHub
              </a>
              <a 
                href="https://www.linkedin.com/in/maskadal-yamna-9420a9352" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 p-4 bg-card rounded-lg border border-border animate-slide-up">
              {[
                { id: 'accueil', label: 'Accueil' },
                { id: 'apropos', label: 'À Propos' },
                { id: 'competences', label: 'Compétences' },
                { id: 'projets', label: 'Projets' },
                { id: 'formation', label: 'Formation' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="accueil" className="min-h-screen flex items-center justify-center px-6 relative">
        <div className="text-center max-w-4xl mx-auto animate-slide-up">
          {/* Photo Profile with Animated Frame */}
          <div className="relative mb-8 inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-purple-500 to-pink-500 rounded-full animate-rotate-gradient opacity-75 blur-sm scale-110"></div>
            <div className="relative w-40 h-40 mx-auto mb-4 rounded-full overflow-hidden border-4 border-background shadow-2xl group">
              <img 
                src={yamnaProfile} 
                alt="Yamna Maskadal" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-2 rounded-full animate-pulse-glow">
              <Sparkles size={16} />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient-x">
            Maskadal Yamna
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-muted-foreground">
            Développeuse Web Full Stack
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-muted-foreground leading-relaxed">
            Passionnée par la création d'applications modernes et performantes. 
            Curieuse, créative et rigoureuse, toujours prête à apprendre et relever de nouveaux défis.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-bounce-in" style={{ animationDelay: '0.5s' }}>
            <Button 
              onClick={() => scrollToSection('projets')} 
              className="bg-gradient-to-r from-primary to-purple-500 hover:from-purple-500 hover:to-primary text-white px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-primary/50"
            >
              Voir mes projets
            </Button>
            <Button 
              variant="outline" 
              onClick={() => scrollToSection('contact')}
              className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105"
            >
              Me contacter
            </Button>
          </div>

          {/* Floating Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-2xl mx-auto">
            {[
              { number: "2+", label: "Années d'études", icon: "📚" },
              { number: "3", label: "Projets réalisés", icon: "🚀" },
              { number: "8+", label: "Technologies", icon: "⚡" },
              { number: "1", label: "Stage professionnel", icon: "💼" }
            ].map((stat, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 animate-bounce-in" style={{ animationDelay: `${0.7 + index * 0.1}s` }}>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className="text-2xl font-bold text-primary">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* À Propos Section */}
      <section id="apropos" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-slide-up">
            <div className="inline-flex items-center gap-2 mb-4 text-primary">
              <User size={24} />
              <span className="text-sm font-semibold uppercase tracking-wider">À Propos</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              Mon Parcours
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Diplômée en développement digital, je maîtrise les technologies modernes 
              pour créer des solutions web innovantes et performantes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-slide-up">
              <h3 className="text-2xl font-semibold text-foreground">Développeuse passionnée</h3>
              <p className="text-muted-foreground leading-relaxed">
                Mon parcours m'a permis d'acquérir une expertise complète en développement web, 
                de la conception d'interfaces utilisateur intuitives à la gestion de bases de données complexes.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Toujours à l'affût des dernières technologies, j'aime créer des applications 
                qui résolvent de vrais problèmes utilisateur avec élégance et efficacité.
              </p>
              
              <div className="flex flex-wrap gap-4 mt-6">
                {['Innovation', 'Qualité', 'Performance', 'UX/UI'].map((trait, index) => (
                  <span 
                    key={trait}
                    className="px-4 py-2 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-full text-sm font-medium border border-primary/30 animate-bounce-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              {softSkills.map((skill, index) => (
                <Card key={skill.name} className="bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl mb-3">{skill.icon}</div>
                    <h4 className="font-semibold text-foreground">{skill.name}</h4>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compétences Section */}
      <section id="competences" className="py-20 px-6 bg-card/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-slide-up">
            <div className="inline-flex items-center gap-2 mb-4 text-primary">
              <Code size={24} />
              <span className="text-sm font-semibold uppercase tracking-wider">Compétences</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              Technologies Maîtrisées
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Frontend', skills: skills.frontend, icon: '🎨', gradient: 'from-blue-500 to-cyan-500' },
              { title: 'Backend', skills: skills.backend, icon: '⚙️', gradient: 'from-purple-500 to-pink-500' },
              { title: 'Bases de Données', skills: skills.database, icon: '🗄️', gradient: 'from-green-500 to-teal-500' },
              { title: 'Outils', skills: skills.tools, icon: '🛠️', gradient: 'from-orange-500 to-red-500' }
            ].map((category, index) => (
              <Card key={category.title} className="bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-500 hover:scale-105 group animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${category.gradient} flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300`}>
                      {category.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">{category.title}</h3>
                  </div>
                  
                  <div className="space-y-3">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skill} className="flex items-center justify-between">
                        <span className="text-muted-foreground">{skill}</span>
                        <div className="flex-1 mx-3 bg-border rounded-full h-2 overflow-hidden">
                          <div 
                            className={`h-full bg-gradient-to-r ${category.gradient} rounded-full transition-all duration-1000 ease-out transform origin-left`}
                            style={{ 
                              width: `${85 + Math.random() * 15}%`,
                              animationDelay: `${index * 0.1 + skillIndex * 0.1}s`
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projets Section */}
      <section id="projets" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-slide-up">
            <div className="inline-flex items-center gap-2 mb-4 text-primary">
              <FolderOpen size={24} />
              <span className="text-sm font-semibold uppercase tracking-wider">Portfolio</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              Projets Réalisés
            </h2>
            <p className="text-xl text-muted-foreground">
              Découvrez mes réalisations académiques et professionnelles
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={project.title} className="bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-primary/20 group overflow-hidden animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
                <CardContent className="p-6">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {project.emoji}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="space-y-2">
                    {project.features.map((feature, featureIndex) => (
                      <div key={feature} className="flex items-center gap-2 text-sm">
                        <Star size={12} className="text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Formation & Expérience Section */}
      <section id="formation" className="py-20 px-6 bg-card/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-slide-up">
            <div className="inline-flex items-center gap-2 mb-4 text-primary">
              <GraduationCap size={24} />
              <span className="text-sm font-semibold uppercase tracking-wider">Parcours</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              Formation & Expérience
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Formation */}
            <div className="animate-slide-up">
              <h3 className="text-2xl font-semibold mb-8 text-foreground flex items-center gap-3">
                <GraduationCap className="text-primary" />
                Formation
              </h3>
              
              <Card className="bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 hover:scale-102 hover:shadow-lg hover:shadow-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <GraduationCap size={20} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-foreground mb-1">
                        Diplôme du Développement Digital
                      </h4>
                      <p className="text-primary font-medium mb-2">ISTA NTIC</p>
                      <p className="text-sm text-muted-foreground mb-3">2023 - 2025</p>
                      <p className="text-muted-foreground">
                        Formation complète en développement web moderne, technologies frontend et backend, 
                        gestion de bases de données et méthodologies agiles.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Expérience */}
            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-2xl font-semibold mb-8 text-foreground flex items-center gap-3">
                <Briefcase className="text-primary" />
                Expérience
              </h3>
              
              <Card className="bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 hover:scale-102 hover:shadow-lg hover:shadow-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Briefcase size={20} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-foreground mb-1">
                        Stage Pratique - Développement Web
                      </h4>
                      <p className="text-primary font-medium mb-2">Agence Judiciaire du Royaume</p>
                      <p className="text-sm text-muted-foreground mb-3">2023 • 1 mois</p>
                      <p className="text-muted-foreground mb-4">
                        Création d'une application web pour la gestion des dossiers et des archives de l'AJR.
                      </p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Star size={12} className="text-green-500" />
                          <span className="text-muted-foreground">Développement d'interfaces utilisateur intuitives</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Star size={12} className="text-green-500" />
                          <span className="text-muted-foreground">Gestion de base de données</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Star size={12} className="text-green-500" />
                          <span className="text-muted-foreground">Optimisation des processus de travail</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16 animate-slide-up">
            <div className="inline-flex items-center gap-2 mb-4 text-primary">
              <Mail size={24} />
              <span className="text-sm font-semibold uppercase tracking-wider">Contact</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              Travaillons Ensemble
            </h2>
            <p className="text-xl text-muted-foreground">
              Prête à contribuer à vos projets ambitieux
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8 animate-slide-up">
              <h3 className="text-2xl font-semibold text-foreground">Contactez-moi</h3>
              
              <div className="space-y-6">
                <Card className="bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 group">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Phone size={20} className="text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Téléphone</p>
                        <p className="text-muted-foreground">0695102123</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 group">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Mail size={20} className="text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Email</p>
                        <p className="text-muted-foreground break-all">yamna1949maskadal@gmail.com</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 group">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Linkedin size={20} className="text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">LinkedIn</p>
                        <p className="text-muted-foreground text-sm">maskadal-yamna-9420a9352</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="bg-gradient-to-br from-card/50 to-card/30 backdrop-blur-sm border border-border animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <CardContent className="p-6">
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Nom</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                      placeholder="votre@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                    <textarea 
                      rows={4}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 resize-none"
                      placeholder="Votre message..."
                    ></textarea>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-primary to-purple-500 hover:from-purple-500 hover:to-primary text-white py-3 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-primary/50">
                    Envoyer le message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-card/50 border-t border-border">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-6">
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent animate-pulse-glow">
              Yamna Maskadal
            </div>
            <p className="text-muted-foreground">
              Développeuse Web Full Stack • Passionnée par l'innovation
            </p>
            
            <div className="flex justify-center space-x-6">
              <a href="mailto:yamna1949maskadal@gmail.com" className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 group">
                <Mail size={20} className="text-white group-hover:animate-bounce" />
              </a>
              <a href="tel:0695102123" className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 group">
                <Phone size={20} className="text-white group-hover:animate-bounce" />
              </a>
              
              <a href="https://www.linkedin.com/in/maskadal-yamna-9420a9352" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 group">
                <Linkedin size={20} className="text-white group-hover:animate-bounce" />
              </a>
              <a href="https://github.com/amina1949" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 group">
                <Github size={20} className="text-white group-hover:animate-bounce" />
              </a>
            </div>
            
            <p className="text-sm text-muted-foreground">
               Yamna Maskadal. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;