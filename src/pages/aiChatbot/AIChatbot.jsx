import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  Check,
  ChevronRight,
  Code2,
  Headphones,
  LineChart,
  MessageCircle,
  Network,
  Palette,
  Settings2,
  ShieldCheck,
  ShoppingCart,
  GraduationCap,
  HeartPulse,
  Building2,
  UsersRound,
  Truck,
  Landmark,
  Plane,
  X,
} from "lucide-react";
import "./AIChatbot.css";
import AIChatbotForm from "./AIChatbotForm";

const features = [
  {
    icon: Bot,
    title: "AI Chatbot",
    text: "Instant, accurate answers to customer inquiries 24/7.",
  },
  {
    icon: Headphones,
    title: "Live Chat Support",
    text: "Connect with customers in real time through human agents.",
  },
  {
    icon: Network,
    title: "Lead Generation",
    text: "Collect and manage qualified leads automatically.",
  },
  {
    icon: Code2,
    title: "Custom Chat Flows",
    text: "Create personalized conversation flows for your business needs.",
  },
  {
    icon: MessageCircle,
    title: "Knowledge Base (RAG)",
    text: "Train the chatbot with your website data, documents and FAQs.",
  },
  {
    icon: Palette,
    title: "Custom Branding",
    text: "Match the chatbot with your brand name, colors and messages.",
  },
];

const industries = [
  [ShoppingCart, "E-Commerce"],
  [Plane, "Travel & Tourism"],
  [GraduationCap, "Education"],
  [HeartPulse, "Healthcare"],
  [Building2, "Real Estate"],
  [Truck, "Logistics"],
  [Landmark, "Finance"],
  [LayersIcon, "And More"],
];

const portalCards = [
  {
    icon: ShieldCheck,
    title: "Admin Login",
    text: "Manage chatbots, agents, users, settings, and performance.",
    url: "https://chatbot.shabddtechnology.in/admin/login",
  },
  {
    icon: UsersRound,
    title: "Client Login",
    text: "Access your chatbot, chats, leads, reports, and integrations.",
    url: "https://chatbot.shabddtechnology.in/client/login",
  },
  {
    icon: Headphones,
    title: "Agent Login",
    text: "Handle live chats, support queries, and customer conversations.",
    url: "https://chatbot.shabddtechnology.in/agent/login",
  },
];

function LayersIcon(props) {
  return <ShieldCheck {...props} />;
}

function Robot() {
  return (
    <div className="chatbot-robot" aria-hidden="true">
      <div className="robot-motion">
        <span className="robot-antenna" />
        <span className="robot-ear robot-ear-left" />
        <span className="robot-ear robot-ear-right" />
        <div className="robot-head">
          <div className="robot-face">
            <i />
            <i />
          </div>
          <span className="robot-smile" />
        </div>
        <div className="robot-body">
          <span className="robot-logo">S</span>
        </div>
        <span className="robot-arm robot-arm-left" />
        <span className="robot-arm robot-arm-right" />
      </div>
    </div>
  );
}

function ChatPreview() {
  return (
    <img
      className="chat-preview-image"
      src="/chatboat/chatbot-high-quality.png"
      alt="Shabdd AI Assistant chat preview"
    />
  );
}

export default function AIChatbot() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  useEffect(() => {
    if (!isDemoOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsDemoOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isDemoOpen]);

  const openDemoForm = () => setIsDemoOpen(true);
  const closeDemoForm = () => setIsDemoOpen(false);

  return (
    <main className="ai-page">
      <section className="ai-hero ai-shell">
        <div className="ai-hero-copy">
          <span className="ai-kicker">AI CHATBOT + LIVE CHAT</span>
          <h1>
            Turn Customer
            <br />
            Questions into <em>Business Growth</em>
          </h1>
          <p>
            A powerful AI chatbot with real-time live chat to automate support,
            capture leads, and build stronger customer relationships.
          </p>
          <div className="ai-actions">
            <button type="button" className="ai-primary" onClick={openDemoForm}>
              Book a Demo <ArrowRight size={18} />
            </button>
          </div>
          <div className="ai-checks">
            <span>
              <Check /> 24/7 Support
            </span>
            <span>
              <Check /> Lead Generation
            </span>
            <span>
              <Check /> Easy Integration
            </span>
          </div>
        </div>
        <div className="ai-hero-visual">
          <div className="hero-orb" />
          <Robot />
          <ChatPreview />
        </div>
      </section>
      <section className="ai-benefits ai-shell">
        <span>
          <Bot />
          <b>24/7</b>
          <small>AI Assistance</small>
        </span>
        <span>
          <Headphones />
          <b>Real-Time</b>
          <small>Live Chat</small>
        </span>
        <span>
          <Network />
          <b>Higher</b>
          <small>Lead Conversion</small>
        </span>
        <span>
          <LineChart />
          <b>Better</b>
          <small>Customer Experience</small>
        </span>
      </section>
      <section className="portal-section">
        <div className="portal-shell ai-shell">
          <img
            className="portal-brand"
            src="/Logo.png"
            alt="Shabdd Technology"
          />
          <div className="portal-heading">
            <span className="portal-kicker">
              <LayersIcon /> ACCESS YOUR WORKSPACE
            </span>
            <h2>
              Choose your <em>login portal</em>
            </h2>
            <p>
              Use the portal that matches your role and get started with Shabdd
              AI.
            </p>
          </div>
          <div className="portal-grid">
            {portalCards.map(({ icon: Icon, title, text, url }) => (
              <a
                className={`portal-card ${title === "Client Login" ? "portal-card-featured" : ""}`}
                href={url}
                target="_blank"
                rel="noreferrer"
                key={title}
              >
                <span className="portal-icon">
                  <Icon />
                </span>
                <span className="portal-card-copy">
                  <strong>{title}</strong>
                  <small>{text}</small>
                </span>
                <span className="portal-arrow">
                  <ArrowRight />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section id="ai-features" className="ai-section ai-shell">
        <span className="ai-kicker">OUR FEATURES</span>
        <h2>
          A Complete <em>Customer Engagement Solution</em>
        </h2>
        <p className="section-lead">
          Everything you need to automate support, manage conversations, and
          grow your business.
        </p>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, text }) => (
            <article className="feature-card" key={title}>
              <Icon />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="ai-workspace-showcase ai-shell">
        <div className="showcase-copy">
          <span className="ai-kicker">CLIENT WORKSPACE</span>
          <h2>
            Everything your team needs, <em>in one place.</em>
          </h2>
          <p>
            Manage conversations, chatbot flows, leads, visitors and connected
            websites from a single AI workspace.
          </p>
          <div className="showcase-points">
            <span>
              <Check /> Track conversations and leads
            </span>
            <span>
              <Check /> Manage chatbot flows visually
            </span>
            <span>
              <Check /> Monitor live chat activity
            </span>
          </div>
        </div>
        <div className="showcase-frame">
          <img
            src="/chatboat/admin-workspace-overview.png"
            alt="Shabdd AI Client Workspace overview"
          />
        </div>
      </section>
      <section className="ai-login-showcase">
        <div className="ai-shell login-showcase-inner">
          <div className="showcase-frame">
            <img
              src="/chatboat/admin-login-portal.png"
              alt="Shabdd AI Client Portal sign in screen"
            />
          </div>
          <div className="showcase-copy">
            <span className="ai-kicker">SECURE CLIENT PORTAL</span>
            <h2>
              Start every conversation from a <em>secure workspace.</em>
            </h2>
            <p>
              Give your clients a simple, professional login experience before
              they access their chatbot dashboard.
            </p>
            <Link to="/contact" className="ai-primary">
              Create Your Workspace <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <section className="ai-process">
        <div className="ai-shell process-inner">
          <div>
            <span className="ai-kicker">HOW IT WORKS</span>
            <h2>
              Get Started in <em>3 Simple Steps</em>
            </h2>
            <div className="steps">
              <div>
                <span>
                  <Settings2 />
                </span>
                <b>1. Configure</b>
                <p>Set up your chatbot, flows and business details.</p>
              </div>
              <ChevronRight className="step-arrow" />
              <div>
                <span>
                  <Code2 />
                </span>
                <b>2. Integrate</b>
                <p>Add it to your website with a simple script.</p>
              </div>
              <ChevronRight className="step-arrow" />
              <div>
                <span>
                  <MessageCircle />
                </span>
                <b>3. Engage</b>
                <p>
                  Start helping customers, generating leads and growing your
                  business.
                </p>
              </div>
            </div>
          </div>
          <img
            src="/chatboat/dashboardhd.webp"
            alt="Shabdd AI support dashboard"
          />
        </div>
      </section>
      <section className="ai-section ai-shell industry-section">
        <span className="ai-kicker">BUILT FOR EVERY INDUSTRY</span>
        <h2>
          Works for <em>Businesses of All Types</em>
        </h2>
        <div className="industry-grid">
          {industries.map(([Icon, label]) => (
            <div key={label}>
              <Icon />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>
      <section id="demo" className="ai-cta">
        <div className="ai-shell">
          <h2>
            Ready to <em>Transform Your Customer Support?</em>
          </h2>
          <p>
            Automate, engage and grow with our AI Chatbot &amp; Live Chat
            solution.
          </p>
          <button type="button" className="ai-primary" onClick={openDemoForm}>
            Request a Free Demo <ArrowRight size={18} />
          </button>
        </div>
      </section>
      {isDemoOpen && (
        <div
          className="ai-demo-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ai-demo-title"
          onMouseDown={closeDemoForm}
        >
          <div
            className="ai-demo-dialog"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="ai-demo-close"
              onClick={closeDemoForm}
              aria-label="Close demo form"
            >
              <X />
            </button>
            <span className="ai-kicker">BOOK A FREE DEMO</span>
            <h2 id="ai-demo-title">
              Tell us about <em>your company.</em>
            </h2>
            <p>Fill in your details and our team will connect with you.</p>
            <AIChatbotForm onClose={closeDemoForm} />
          </div>
        </div>
      )}
    </main>
  );
}
