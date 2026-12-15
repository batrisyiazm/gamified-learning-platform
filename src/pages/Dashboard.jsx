
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Map, BookOpen, Trophy, Star, Zap, Flame,
  Lock, Compass, Menu, X, ChevronRight,
  Sparkles, Crown, Shield, ScrollText
} from "lucide-react";

const destinations = [
  {
    id: "math",
    name: "Math Kingdom",
    icon: "🏰",
    description: "Solve magical puzzles and restore the Crystal Castle.",
    subject: "Mathematics",
    level: "Level 1",
    status: "unlocked",
    reward: 100,
    progress: 65,
    color: "purple",
    position: "math-island",
  },
  {
    id: "science",
    name: "Science Forest",
    icon: "🌳",
    description: "Discover nature's secrets and explore experiments.",
    subject: "Science",
    level: "Level 2",
    status: "unlocked",
    reward: 150,
    progress: 0,
    color: "green",
    position: "science-island",
  },
  {
    id: "english",
    name: "Enchanted Library",
    icon: "📚",
    description: "Master words, stories and magical language puzzles.",
    subject: "English",
    level: "Level 3",
    status: "locked",
    reward: 200,
    progress: 0,
    color: "pink",
    position: "english-island",
  },
  {
    id: "knowledge",
    name: "Knowledge Galaxy",
    icon: "🌌",
    description: "Travel across the galaxy and discover new facts.",
    subject: "General Knowledge",
    level: "Level 4",
    status: "locked",
    reward: 250,
    progress: 0,
    color: "blue",
    position: "knowledge-island",
  },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedId, setSelectedId] = useState("math");

  const selected = destinations.find((item) => item.id === selectedId);

  const enterWorld = () => {
  if (selected.status !== "unlocked") return;

  switch (selected.id) {
    case "math":
      navigate("/math-kingdom");
      break;

    case "science":
      navigate("/science-forest");
      break;
  }
};

  return (
    <div className="adventure-app">
      {sidebarOpen && (
        <button
          className="mobile-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close menu"
        />
      )}

      <aside className={`adventure-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">✦</div>
          <div>
            <h1>LearnQuest</h1>
            <span>Kingdom of Knowledge</span>
          </div>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="player-card">
          <div className="player-avatar">🧙</div>
          <div className="player-info">
            <strong>Young Explorer</strong>
            <span><Crown size={13} /> Level 5 Adventurer</span>
          </div>
        </div>

        <div className="sidebar-label">ADVENTURE</div>

        <nav className="sidebar-nav">
          <button className="nav-item active">
            <Map size={19} /> World Map
          </button>
          <button className="nav-item" onClick={() => navigate("/math-kingdom")}>
            <ScrollText size={19} /> My Quests
          </button>
          <button className="nav-item" onClick={() => navigate("/math-kingdom")}>
            <BookOpen size={19} /> My Lessons
          </button>
          <button className="nav-item" onClick={() => navigate("/math-kingdom")}>
            <Trophy size={19} /> Achievements
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="companion-card">
            <div className="companion-emoji">🐉</div>
            <div>
              <strong>Your Companion</strong>
              <p>Flame the Dragon</p>
            </div>
          </div>

          <button
            className="nav-item logout-item"
            onClick={() => navigate("/login")}
          >
            <Shield size={18} /> Log Out
          </button>
        </div>
      </aside>

      <main className="adventure-main">
        <header className="game-header">
          <div className="header-left">
            <button
              className="mobile-menu"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>
            <div>
              <div className="breadcrumb">YOUR ADVENTURE</div>
              <h2>World of Knowledge</h2>
            </div>
          </div>

          <div className="header-stats">
            <div className="header-stat xp-stat">
              <Zap size={17} /> <span>1,250 XP</span>
            </div>
            <div className="header-stat streak-stat">
              <Flame size={17} /> <span>7 days</span>
            </div>
            <div className="header-avatar">🧙</div>
          </div>
        </header>

        <div className="adventure-content">
          <section className="welcome-banner">
            <div className="welcome-copy">
              <span className="welcome-tag">
                <Sparkles size={13} /> THE ADVENTURE BEGINS
              </span>
              <h1>Welcome back, Explorer!</h1>
              <p>
                Your kingdom is waiting. Choose a destination and begin
                your next learning quest!
              </p>
              <button className="primary-game-button" onClick={enterWorld}>
                <Compass size={17} /> Enter Math Kingdom
              </button>
            </div>
            <div className="welcome-character">🧙‍♂️</div>
            <div className="banner-sparkle sparkle-one">✦</div>
            <div className="banner-sparkle sparkle-two">✧</div>
          </section>

          <section className="player-progress">
            <div className="progress-heading">
              <div className="progress-title">
                <Crown size={19} />
                <strong>Adventurer Progress</strong>
              </div>
              <span>Level 5</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" />
            </div>
            <div className="progress-footer">
              <span>1,250 XP earned</span>
              <span>1,500 XP to Level 6</span>
            </div>
          </section>

          <section className="world-section">
            <div className="world-heading">
              <div>
                <span className="section-eyebrow">EXPLORE THE REALM</span>
                <h2>Your World Map 🗺️</h2>
                <p>Choose an island to discover its learning quests.</p>
              </div>
              <div className="map-legend">
                <span><i className="legend-dot unlocked-dot" /> Available</span>
                <span><i className="legend-dot locked-dot" /> Locked</span>
              </div>
            </div>

            <div className="fantasy-map">
              <div className="map-sky-glow" />
              <div className="map-cloud cloud-one" />
              <div className="map-cloud cloud-two" />
              <div className="map-cloud cloud-three" />
              <div className="map-sun">☀️</div>
              <div className="map-bird bird-one">🕊️</div>
              <div className="map-bird bird-two">🕊️</div>

              <div className="floating-rock rock-one">⛰️</div>
              <div className="floating-rock rock-two">🌿</div>

              <svg
                className="map-paths"
                viewBox="0 0 1000 620"
                preserveAspectRatio="none"
              >
                <path d="M 240 390 Q 350 180 500 280 T 760 170" />
                <path d="M 240 390 Q 360 530 600 470 T 760 170" />
              </svg>

              {destinations.map((destination) => (
                <button
                  key={destination.id}
                  className={`map-island ${destination.position} ${destination.color} ${
                    destination.status === "locked" ? "island-locked" : ""
                  } ${selectedId === destination.id ? "island-selected" : ""}`}
                  onClick={() => {
                    if (destination.status === "unlocked") {
                      setSelectedId(destination.id);
                    }
                  }}
                  disabled={destination.status === "locked"}
                >
                  <span className="island-platform">
                    <span className="island-decoration">
                      {destination.id === "math" && "🏰"}
                      {destination.id === "science" && "🌲"}
                      {destination.id === "english" && "📖"}
                      {destination.id === "knowledge" && "🪐"}
                    </span>
                    <span className="island-icon">{destination.icon}</span>
                    {destination.status === "locked" && (
                      <span className="lock-indicator">
                        <Lock size={15} />
                      </span>
                    )}
                  </span>
                  <span className="island-label">{destination.name}</span>
                  <span className="island-status">
                    {destination.status === "locked" ? "LOCKED" : destination.level}
                  </span>
                </button>
              ))}

              <div className="map-ground-label">
                ✨ THE REALM OF ENDLESS DISCOVERY ✨
              </div>
            </div>
          </section>

          <section className="destination-details">
            <div className="destination-heading">
              <div>
                <span className="section-eyebrow">YOUR NEXT DESTINATION</span>
                <h2>Discover a Learning World</h2>
              </div>
            </div>

            <div className="destination-card">
              <div className={`destination-art ${selected.color}`}>
                <span>{selected.icon}</span>
                <div className="art-glow" />
              </div>

              <div className="destination-information">
                <div className="destination-label">AVAILABLE WORLD</div>
                <h3>{selected.name}</h3>
                <p>{selected.description}</p>

                <div className="destination-meta">
                  <span><BookOpen size={15} /> {selected.subject}</span>
                  <span><Star size={15} /> {selected.reward} XP reward</span>
                </div>

                <button
                  className="primary-game-button"
                  onClick={enterWorld}
                >
                  Enter World <ChevronRight size={17} />
                </button>
              </div>

              <div className="destination-progress">
                <strong>{selected.progress}%</strong>
                <span>World progress</span>
                <div className="mini-progress">
                  <div style={{ width: `${selected.progress}%` }} />
                </div>
              </div>
            </div>
          </section>

          <section className="daily-quest-section">
            <div className="daily-quest-icon">📜</div>
            <div className="daily-quest-copy">
              <span className="section-eyebrow">DAILY MISSION</span>
              <h3>The Curious Explorer</h3>
              <p>Complete one learning activity today and earn bonus rewards.</p>
            </div>
            <div className="daily-reward">
              <Zap size={17} /> +30 XP
            </div>
            <button
              className="quest-button"
              onClick={enterWorld}
            >
              Start Quest <ChevronRight size={16} />
            </button>
          </section>

          <footer className="game-footer">
            <span>LearnQuest · Kingdom of Knowledge</span>
            <span>Every quest makes you stronger ✨</span>
          </footer>
        </div>
      </main>
    </div>
  );
}