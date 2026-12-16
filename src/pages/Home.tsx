import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonIcon,
  IonMenu,
  IonButtons,
  IonMenuButton,
  IonList,
  IonItem,
  IonLabel,
} from '@ionic/react';
import { useEffect, useState, useRef } from 'react';
import Avatar from '../components/Avatar';
import Status from '../components/Status';
import '../CSS/layout.css';
import '../CSS/left-label.css';
import '../CSS/pocket-watch.css';
import '../CSS/avatar-containerr.css';
import '../CSS/projects.css';
import '../CSS/education.css';
import '../CSS/menu.css';
import facebook from '../components/images/facebook.png';
import github from '../components/images/github.png';
import gmail from '../components/images/gmail.png';
import linkedin from '../components/images/linkedin.png';
import {
  prismOutline,
  micCircleOutline,
  codeSlashOutline,
  musicalNotesOutline,
  bookOutline,
  peopleOutline,
  mapOutline,
  homeOutline,
  schoolOutline,
  folderOpenOutline,
  closeOutline,
  hardwareChipOutline,
  barChartOutline,
  bluetoothOutline,
  batteryChargingOutline,
  desktopOutline,
  openOutline,
} from 'ionicons/icons';
import Modal from '../components/Modal';

interface ProjectFeature {
  icon: string;
  tooltip: string;
}

interface ProjectItem {
  name: string;
  type: 'Northern Bukidnon State College' | 'Personal Projects';
  date: string;
  description: string;
  githubUrl: string;
  liveUrl?: string;
  features: ProjectFeature[];
}

type ProjectFilter = 'All' | ProjectItem['type'];

const PROJECTS_DATA: ProjectItem[] = [
  {
    name: 'AmmoniSense-Admin',
    type: 'Northern Bukidnon State College',
    date: 'June 2026 - Present',
    description: 'Admin portal for a portable IoT ammonia detection and monitoring system for swine farm waste management',
    githubUrl: 'https://github.com/ArkDriveDev/AmmoniSense-Admin',
    liveUrl: 'https://ammoni-sense-admin.vercel.app',
    features: [
      { icon: codeSlashOutline, tooltip: 'App Development' },
      { icon: hardwareChipOutline, tooltip: 'IoT Ammonia Monitoring' },
      { icon: barChartOutline, tooltip: 'Analytics Dashboard' },
      { icon: mapOutline, tooltip: 'Geolocation / Mapping' },
    ],
  },
  {
    name: 'AmmoniSense-User',
    type: 'Northern Bukidnon State College',
    date: 'June 2026 - Present',
    description: 'User app for a portable IoT ammonia detection and monitoring system for swine farm waste management',
    githubUrl: 'https://github.com/ArkDriveDev/AmmoniSense-User',
    features: [
      { icon: codeSlashOutline, tooltip: 'App Development' },
      { icon: hardwareChipOutline, tooltip: 'IoT Ammonia Monitoring' },
      { icon: bluetoothOutline, tooltip: 'Bluetooth Classic Sync' },
      { icon: batteryChargingOutline, tooltip: 'Portable Device' },
    ],
  },
  {
    name: 'Taxmap-Admin',
    type: 'Personal Projects',
    date: 'August 2025 - Present',
    description: 'An admin portal for tax map assessors with analytics, forms, and desktop support',
    githubUrl: 'https://github.com/ArkDriveDev/Taxmap-Admin',
    liveUrl: 'https://taxmap-admin.vercel.app',
    features: [
      { icon: codeSlashOutline, tooltip: 'App Development' },
      { icon: mapOutline, tooltip: 'Geolocation / Mapping' },
      { icon: barChartOutline, tooltip: 'Analytics Dashboard' },
      { icon: desktopOutline, tooltip: 'Desktop App (Electron)' },
    ],
  },
  {
    name: 'Taxmap',
    type: 'Personal Projects',
    date: 'July 2025 - Present',
    description: 'A tax mapping web app for property assessors',
    githubUrl: 'https://github.com/ArkDriveDev/Taxmap',
    liveUrl: 'https://taxmap-amber.vercel.app',
    features: [
      { icon: codeSlashOutline, tooltip: 'Web Development' },
      { icon: mapOutline, tooltip: 'Geolocation / Mapping' },
    ],
  },
  {
    name: 'Somacord',
    type: 'Personal Projects',
    date: 'June 2025 - Present',
    description: "A Holographic music app, using pepper's ghost illusion",
    githubUrl: 'https://github.com/ArkDriveDev/Somachord',
    features: [
      { icon: codeSlashOutline, tooltip: 'App Development' },
      { icon: prismOutline, tooltip: "Pepper's Ghost Illusion" },
      { icon: musicalNotesOutline, tooltip: 'Music Player' },
      { icon: micCircleOutline, tooltip: 'Speech Recognition' },
    ],
  },
  {
    name: 'Cephaline-Supabase',
    type: 'Northern Bukidnon State College',
    date: 'May 2025 - Present',
    description: 'A Coding Journal App that can document mood and learnings',
    githubUrl: 'https://github.com/ArkDriveDev/Cephaline-Supabase',
    features: [
      { icon: codeSlashOutline, tooltip: 'App Development' },
      { icon: bookOutline, tooltip: 'Coding Journal' },
    ],
  },
  {
    name: 'IT35-lab',
    type: 'Northern Bukidnon State College',
    date: 'April 2025 - Present',
    description: 'A social media app that can post feeds with images and emojis',
    githubUrl: 'https://github.com/ArkDriveDev/it35-lab',
    features: [
      { icon: codeSlashOutline, tooltip: 'App Development' },
      { icon: peopleOutline, tooltip: 'Social Media App' },
    ],
  },
  {
    name: 'IT24A',
    type: 'Northern Bukidnon State College',
    date: 'October 2024 - Present',
    description: 'A leaflet map and open weather API exploring project',
    githubUrl: 'https://github.com/ArkDriveDev/IT24A',
    features: [
      { icon: codeSlashOutline, tooltip: 'Web Development' },
      { icon: mapOutline, tooltip: 'Geolocation / Mapping' },
    ],
  },
];

const EDUCATION_DATA = [
  {
    level: 'Tertiary School',
    school: 'Northern Bukidnon State College',
    status: 'Ongoing',
  },
  {
    level: 'Secondary School',
    school: 'Manolo Fortich National High School',
    status: 'Batch of 2018',
  },
  {
    level: 'Primary School',
    school: 'Manolo Fortich Central Elementary School',
    status: 'Batch of 2012',
  },
];

const FILTER_OPTIONS: ProjectFilter[] = [
  'All',
  'Northern Bukidnon State College',
  'Personal Projects',
];

const Home: React.FC = () => {
  const [date, setDate] = useState({
    day: '',
    month: '',
    dayNumber: '',
    year: '',
  });

  const [time, setTime] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const mainContentRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const educationRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLIonMenuElement>(null);

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [isStatusOpen, setIsStatusOpen] = useState(false);

  const closeMenu = async () => {
    if (menuRef.current) {
      await menuRef.current.close();
    }
  };

  const scrollToSection = async (section: 'main' | 'projects' | 'education') => {
    await closeMenu();

    setTimeout(() => {
      const refMap = {
        main: mainContentRef.current,
        projects: projectsRef.current,
        education: educationRef.current,
      };
      refMap[section]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const openProjectModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.type === activeFilter);

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();

      setTime({
        hours: now.getHours() % 12 || 12,
        minutes: now.getMinutes(),
        seconds: now.getSeconds(),
      });

      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const months = [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
      ];

      setDate({
        day: days[now.getDay()],
        month: months[now.getMonth()],
        dayNumber: now.getDate().toString(),
        year: now.getFullYear().toString(),
      });
    };

    updateDateTime();
    const intervalId = setInterval(updateDateTime, 1000);
    return () => clearInterval(intervalId);
  }, []);

  const hourRotation = time.hours * 30 + time.minutes * 0.5;
  const minuteRotation = time.minutes * 6 + time.seconds * 0.1;
  const secondRotation = time.seconds * 6;

  const dayText = `${date.day} ${date.month} ${date.dayNumber}`;
  const yearText = date.year;

  return (
    <>
      <IonMenu ref={menuRef} contentId="main-content" className="custom-menu">
        <IonHeader className="menu-header">
          <IonToolbar>
            <IonTitle>Menu</IonTitle>
            <IonButtons slot="end">
              <IonMenuButton>
                <IonIcon icon={closeOutline} />
              </IonMenuButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        <IonContent className="menu-content">
          <IonList className="menu-list">
            <IonItem button className="menu-item" onClick={() => scrollToSection('main')}>
              <IonIcon slot="start" icon={homeOutline} className="menu-icon" />
              <IonLabel className="menu-label">Main Page</IonLabel>
            </IonItem>
            <IonItem button className="menu-item" onClick={() => scrollToSection('projects')}>
              <IonIcon slot="start" icon={folderOpenOutline} className="menu-icon" />
              <IonLabel className="menu-label">Projects</IonLabel>
            </IonItem>
            <IonItem button className="menu-item" onClick={() => scrollToSection('education')}>
              <IonIcon slot="start" icon={schoolOutline} className="menu-icon" />
              <IonLabel className="menu-label">Education</IonLabel>
            </IonItem>
          </IonList>
        </IonContent>
      </IonMenu>

      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar className="header-toolbar">
            <IonButtons slot="start">
              <IonMenuButton className="menu-button" />
            </IonButtons>
            <IonTitle className="header-title">Arky Roel U. Balaga</IonTitle>
            <IonButtons slot="end" className="header-nav-links">
              <button type="button" className="header-nav-btn" onClick={() => scrollToSection('projects')}>
                Projects
              </button>
              <button type="button" className="header-nav-btn" onClick={() => scrollToSection('education')}>
                Education
              </button>
            </IonButtons>
          </IonToolbar>
        </IonHeader>

        <IonContent
          fullscreen
          className="portfolio-content"
          style={{
            '--background': '#170b1e',
            '--ion-background-color': '#170b1e',
          }}
        >
          <div className="portfolio-shell" onClick={() => isStatusOpen && setIsStatusOpen(false)}>
            {/* Hero Section */}
            <section ref={mainContentRef} className="home-content-wrapper">
              <div className="hero-grid">
                <div className="left-label">
                  <span className="hero-eyebrow">Status: Freelancing Student</span>
                  <h1>Greetings, I&apos;m Arky Roel U. Balaga</h1>
                  <p className="hero-subtitle">IT Student &amp; Web Enthusiast</p>
                  <p className="hero-tagline">Exploring web technologies is my addiction.</p>
                  <p className="hero-bio">
                    Student at Northern Bukidnon State College with a passion for web technologies,
                    IoT systems, and interactive interfaces. Enjoys building full-stack projects and
                    taking on occasional freelance work.
                  </p>
                  <div className="hero-actions">
                    <button
                      type="button"
                      className="hero-btn hero-btn-primary"
                      onClick={() => scrollToSection('projects')}
                    >
                      View Projects
                    </button>
                    <a
                      href="mailto:Arkyroel147@gmail.com"
                      className="hero-btn hero-btn-secondary"
                    >
                      Get in Touch
                    </a>
                  </div>
                </div>

                {/* Visuals: Pocket Watch + Interactive Avatar & Status */}
                <div className="main-content">
                  <div className="pocket-watch">
                    <div className="outer-ring">
                      <div className="date-top">
                        {dayText.split('').map((char, i) => (
                          <span
                            key={i}
                            style={{ transform: `rotate(${(i - (dayText.length - 1) / 2) * 9.5}deg)` }}
                          >
                            {char}
                          </span>
                        ))}
                      </div>
                      <div className="year-bottom">{yearText}</div>
                    </div>

                    <div className="watch-face">
                      {[...Array(12)].map((_, i) => (
                        <div key={i} className={`number number${i + 1}`}>
                          {i + 1}
                        </div>
                      ))}

                      {[...Array(60)].map((_, i) => (
                        <div
                          key={`tick-${i}`}
                          className="tick"
                          style={{ transform: `rotate(${i * 6}deg)` }}
                        />
                      ))}

                      <div
                        className="hand hour"
                        style={{ transform: `translate(-50%, -100%) rotate(${hourRotation}deg)` }}
                      />
                      <div
                        className="hand minute"
                        style={{ transform: `translate(-50%, -100%) rotate(${minuteRotation}deg)` }}
                      />
                      <div
                        className="hand second"
                        style={{ transform: `translate(-50%, -100%) rotate(${secondRotation}deg)` }}
                      />
                    </div>
                  </div>

                  <div className="avatar-status-container">
                    <div
                      className={`avatar-wrapper ${isStatusOpen ? 'status-open' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsStatusOpen((prev) => !prev);
                      }}
                    >
                      <Avatar />
                      <div className="status-card-wrapper">
                        <Status onClose={() => setIsStatusOpen(false)} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Projects Section */}
            <section ref={projectsRef} className="projects-section">
              <div className="projects-container">
                <h2 className="projects-title">Projects</h2>
                <h3 className="projects-subtitle">Sockdrawer</h3>

                <div className="project-filters" role="tablist" aria-label="Filter projects by category">
                  {FILTER_OPTIONS.map((filter) => {
                    const count =
                      filter === 'All'
                        ? PROJECTS_DATA.length
                        : PROJECTS_DATA.filter((p) => p.type === filter).length;
                    return (
                      <button
                        key={filter}
                        type="button"
                        role="tab"
                        aria-selected={activeFilter === filter}
                        className={`filter-pill ${activeFilter === filter ? 'active' : ''}`}
                        onClick={() => setActiveFilter(filter)}
                      >
                        {filter} ({count})
                      </button>
                    );
                  })}
                </div>

                <div className="projects-list">
                  {filteredProjects.map((project) => (
                    <div
                      key={project.name}
                      className="project-item"
                      onClick={() => openProjectModal(project)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openProjectModal(project);
                        }
                      }}
                    >
                      <div className="project-card-header">
                        <div className="project-info">
                          <h3>{project.name}</h3>
                          <p className="project-type">{project.type}</p>
                        </div>
                        <p className="project-date">{project.date}</p>
                      </div>

                      <p className="project-card-desc">{project.description}</p>

                      {project.features.length > 0 && (
                        <div className="coding-outlines">
                          {project.features.map((feature, featureIndex) => (
                            <div key={featureIndex} className="outline-item">
                              <div className="outline-icon">
                                <IonIcon icon={feature.icon} />
                                <span className="tooltip">{feature.tooltip}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Education Section */}
            <section ref={educationRef} className="education-section">
              <div className="education-container">
                <h2 className="education-title">Education</h2>
                <div className="education-list">
                  {EDUCATION_DATA.map((education) => (
                    <div key={education.level} className="education-item">
                      <h3>{education.level}</h3>
                      <p className="education-school">{education.school}</p>
                      <p className="education-status">{education.status}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer className="footer">
              <div className="footer-content">
                <p>© 2026 Arky Roel U. Balaga. All Rights Reserved</p>
                <div className="social-icons">
                  <a
                    href="https://www.facebook.com/princess.psyche.501"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <img src={facebook} alt="Facebook" className="social-icon" />
                  </a>
                  <a
                    href="https://github.com/ArkDriveDev"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                  >
                    <img src={github} alt="GitHub" className="social-icon" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/arky-roel-balaga-b79a09456/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <img src={linkedin} alt="LinkedIn" className="social-icon" />
                  </a>
                  <a href="mailto:Arkyroel147@gmail.com" aria-label="Gmail">
                    <img src={gmail} alt="Gmail" className="social-icon" />
                  </a>
                </div>
              </div>
            </footer>
          </div>
        </IonContent>

        <Modal isOpen={isModalOpen} onClose={closeModal}>
          {selectedProject && (
            <>
              <div className="modal-header">
                <h2 className="modal-title">{selectedProject.name}</h2>
                <p className="modal-subtitle">
                  {selectedProject.type} · {selectedProject.date}
                </p>
              </div>

              <div className="modal-body">
                <p className="modal-description">{selectedProject.description}</p>

                <div className="modal-actions">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-github-link"
                  >
                    <img src={github} alt="GitHub" className="modal-github-img" />
                    <span>View on GitHub</span>
                  </a>

                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="modal-live-link"
                    >
                      <IonIcon icon={openOutline} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>

                <div className="modal-technologies">
                  <h3>Technologies Used:</h3>
                  <div className="coding-outlines justify-center">
                    {selectedProject.features.map((feature, index) => (
                      <div key={index} className="outline-item">
                        <div className="outline-icon">
                          <IonIcon icon={feature.icon} />
                          <span className="tooltip">{feature.tooltip}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </Modal>
      </IonPage>
    </>
  );
};

export default Home;
