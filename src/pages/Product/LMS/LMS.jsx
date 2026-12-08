import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarCheck2,
  Check,
  ClipboardList,
  GraduationCap,
  PlayCircle,
  School,
  Send,
  Sparkles,
  UsersRound,
  Video,
} from 'lucide-react';
import './LMS.css';

const assetPath = '/mysls/landing/';

const features = [
  { icon: CalendarCheck2, title: 'Attendance', text: 'Track and manage attendance easily.' },
  { icon: ClipboardList, title: 'Assignments', text: 'Create, submit, and evaluate assignments.' },
  { icon: PlayCircle, title: 'Recorded Courses', text: 'Access recorded lessons anytime, anywhere.' },
  { icon: GraduationCap, title: 'Exams', text: 'Conduct exams and generate results.' },
  { icon: BarChart3, title: 'Reports', text: 'Get detailed academic and performance reports.' },
  { icon: Sparkles, title: 'AI Student Assistant', text: 'Get help with study questions and guidance.' },
];

const audiences = [
  { image: 'student.webp', icon: GraduationCap, title: 'Students', text: 'Learn, attend classes, and track progress.' },
  { image: 'teacher.webp', icon: Video, title: 'Teachers', text: 'Teach, manage classes, and evaluate learning.' },
  { image: 'parents.webp', icon: UsersRound, title: 'Parents', text: "Stay updated on their child's learning and progress." },
  { image: 'college-campus.webp', icon: School, title: 'Institutions', text: 'Manage your school or college with a complete LMS solution.' },
];

function CheckList({ items }) {
  return (
    <ul className="lms-checklist">
      {items.map((item) => (
        <li key={item}>
          <Check size={16} aria-hidden="true" /> {item}
        </li>
      ))}
    </ul>
  );
}

function LMS() {
  return (
    <main className="lms-page">
      <section className="lms-hero lms-container" aria-labelledby="lms-title">
        <div className="lms-hero__copy">
          <p className="lms-eyebrow">
            <span aria-hidden="true" /> Shabdd Learning Solution (MySLS)
          </p>
          <h1 id="lms-title">
            A Complete
            <br />
            Education Ecosystem
            <br />
            for <em>Modern Learning</em>
          </h1>
          <p className="lms-hero__description">
            An all-in-one LMS platform for online learning, academic management, and a connected education experience for students, teachers, parents, and institutions.
          </p>
          <div className="lms-actions">
            <a className="lms-button lms-button--primary" href="/contact">
              Book a Free Demo <ArrowRight size={17} />
            </a>
            <a className="lms-button lms-button--outline" href="https://shabddlearningsolution.com/" target="_blank" rel="noreferrer">
              Explore MySLS <ArrowRight size={17} />
            </a>
          </div>
          <div className="lms-highlights" aria-label="MySLS highlights">
            <span><GraduationCap size={24} aria-hidden="true" /> LMS Platform</span>
            <span><BookOpen size={24} aria-hidden="true" /> Online Classes</span>
            <span><UsersRound size={24} aria-hidden="true" /> All-in-One Solution</span>
          </div>
        </div>

        <div className="lms-hero__visual">
          <div className="lms-hero__blob lms-hero__blob--large" aria-hidden="true" />
          <div className="lms-hero__blob lms-hero__blob--small" aria-hidden="true" />
          <img className="lms-hero__image" src={`${assetPath}hero-students.webp`} alt="Two students learning together on a laptop" width="1200" height="675" fetchPriority="high" decoding="async" />
          <div className="lms-live-preview">
            <img src={`${assetPath}live-teacher.webp`} alt="Teacher conducting a live online class" width="480" height="320" loading="lazy" decoding="async" />
            <span className="lms-live-preview__label"><i /> Live class</span>
          </div>
          <div className="lms-floating-checks">
            <CheckList items={['Attend Classes', 'Submit Assignments', 'Track Progress']} />
          </div>
        </div>
      </section>

      <section className="lms-about lms-container" aria-labelledby="lms-about-title">
        <h2 id="lms-about-title">About <em>MySLS</em></h2>
        <p>Shabdd Learning Solution (MySLS) is a next-generation education platform that brings online learning, academic management, and seamless collaboration together to create a connected, quality learning experience for all.</p>
      </section>

      <section className="lms-solutions lms-container" aria-labelledby="lms-solutions-title">
        <h2 className="lms-visually-hidden" id="lms-solutions-title">MySLS core solutions</h2>
        <article className="lms-solution-card">
          <div className="lms-solution-card__image">
            <img src={`${assetPath}online-tutoring.webp`} alt="Student attending an online tutoring class" width="640" height="420" loading="lazy" decoding="async" />
          </div>
          <div className="lms-solution-card__content">
            <Video size={30} aria-hidden="true" />
            <h3>Online Tutoring</h3>
            <CheckList items={['One-to-one & group classes', 'Homework & assignment help', 'Flexible scheduling', 'Expert & experienced tutors']} />
          </div>
        </article>
        <article className="lms-solution-card">
          <div className="lms-solution-card__image">
            <img src={`${assetPath}college-campus.webp`} alt="Modern college campus for school and college management" width="640" height="420" loading="lazy" decoding="async" />
          </div>
          <div className="lms-solution-card__content">
            <School size={30} aria-hidden="true" />
            <h3>School &amp; College Management</h3>
            <CheckList items={['Student & teacher management', 'Attendance & leave management', 'Assignments, exams & results', 'Course & certificate management']} />
          </div>
        </article>
      </section>

      <section className="lms-section lms-container" id="lms-features" aria-labelledby="lms-features-title">
        <p className="lms-section__eyebrow">Powerful platform</p>
        <h2 id="lms-features-title">Powerful Platform <em>Features</em></h2>
        <p className="lms-section__intro">Essential tools to manage learning, teaching, and academic operations efficiently.</p>
        <div className="lms-feature-grid">
          {features.map(({ icon: Icon, title, text }) => (
            <article className="lms-feature-card" key={title}>
              <div className="lms-feature-card__icon"><Icon size={27} aria-hidden="true" /></div>
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="lms-section lms-section--audience lms-container" aria-labelledby="lms-audience-title">
        <p className="lms-section__eyebrow">For the entire education community</p>
        <h2 id="lms-audience-title">Who Can Use <em>MySLS?</em></h2>
        <p className="lms-section__intro">A flexible platform designed for the entire education community.</p>
        <div className="lms-audience-grid">
          {audiences.map(({ image, icon: Icon, title, text }) => (
            <article className="lms-audience-card" key={title}>
              <img src={`${assetPath}${image}`} alt="" width="320" height="260" loading="lazy" decoding="async" />
              <div className="lms-audience-card__body"><Icon size={24} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="lms-cta lms-container"
        aria-labelledby="lms-cta-title"
        style={{ backgroundImage: 'url(/mysls/landing/image.png)' }}
      >
        <img src={`${assetPath}cta-student.webp`} alt="Student carrying books and wearing headphones" width="640" height="520" loading="lazy" decoding="async" />
        <div className="lms-cta__decoration" aria-hidden="true">
          <span className="lms-cta__route" />
          <Send className="lms-cta__plane" size={28} strokeWidth={1.5} />
          <div className="lms-cta__orbit">
            <span><BookOpen size={25} /></span>
            <span><GraduationCap size={25} /></span>
            <span><UsersRound size={25} /></span>
            <School size={60} className="lms-cta__school" />
          </div>
        </div>
        <div className="lms-cta__copy">
          <Sparkles size={25} aria-hidden="true" />
          <h2 id="lms-cta-title">Explore Shabdd Learning Solution <em>(MySLS)</em></h2>
          <p>Bring modern learning and smart academic management to your institution.</p>
          <div className="lms-actions">
            <a className="lms-button lms-button--light" href="/contact">Book a Free Demo <ArrowRight size={17} /></a>
            <a className="lms-button lms-button--ghost" href="https://shabddlearningsolution.com/" target="_blank" rel="noreferrer">Explore MySLS <ArrowRight size={17} /></a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default LMS;
