
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Home,
  BookOpen,
  Trophy,
  Target,
  UserRound,
  Settings,
  LogOut,
  Menu,
  X,
  Star,
  Flame,
  Zap,
  ChevronRight,
  Play,
  Clock,
  Award,
  Calculator,
  FlaskConical,
  Languages,
  Globe,
  CheckCircle2,
  Sparkles,
  Crown,
  Medal,
  Bell,
} from "lucide-react";

const subjects = [
  {
    id: 1,
    name: "Mathematics",
    description: "Numbers, shapes and problem solving",
    icon: Calculator,
    color: "bg-violet-500",
    light: "bg-violet-500/10",
    progress: 65,
    lessons: "13 / 20 lessons",
  },
  {
    id: 2,
    name: "English",
    description: "Grammar, vocabulary and reading",
    icon: Languages,
    color: "bg-pink-500",
    light: "bg-pink-500/10",
    progress: 40,
    lessons: "8 / 20 lessons",
  },
  {
    id: 3,
    name: "Science",
    description: "Discover the world around you",
    icon: FlaskConical,
    color: "bg-emerald-500",
    light: "bg-emerald-500/10",
    progress: 80,
    lessons: "16 / 20 lessons",
  },
  {
    id: 4,
    name: "General Knowledge",
    description: "Explore interesting facts",
    icon: Globe,
    color: "bg-amber-500",
    light: "bg-amber-500/10",
    progress: 25,
    lessons: "5 / 20 lessons",
  },
];

const achievements = [
  {
    name: "First Steps",
    description: "Complete your first lesson",
    icon: Star,
    color: "text-amber-400",
  },
  {
    name: "Knowledge Seeker",
    description: "Complete 10 lessons",
    icon: BookOpen,
    color: "text-violet-400",
  },
  {
    name: "On Fire!",
    description: "Maintain a 3-day streak",
    icon: Flame,
    color: "text-orange-400",
  },
];

const navigation = [
  { name: "Dashboard", icon: Home, href: "/dashboard" },
  { name: "My Subjects", icon: BookOpen, href: "#subjects" },
  { name: "Challenges", icon: Target, href: "#challenge" },
  { name: "Achievements", icon: Trophy, href: "#achievements" },
];

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [challengeCompleted, setChallengeCompleted] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  const handleLogout = () => {
    // Authentication sign-out will be connected in the next step.
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-[#10111c] text-white">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col border-r border-white/10 bg-[#171827] transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600">
              <Sparkles size={23} />
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight">
                LearnQuest
              </h1>
              <p className="text-xs text-gray-400">Learn. Play. Grow.</p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeSidebar}
            className="rounded-lg p-2 text-gray-400 hover:bg-white/10 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 py-7">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-gray-500">
            Menu
          </p>

          <nav className="space-y-2">
            {navigation.map((item, index) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={closeSidebar}
                  className={`flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    index === 0
                      ? "bg-violet-600 text-white shadow-lg shadow-violet-900/30"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto p-5">
          <div className="mb-5 rounded-2xl border border-violet-400/20 bg-violet-500/10 p-4">
            <div className="mb-2 flex items-center gap-2 text-violet-300">
              <Crown size={18} />
              <span className="text-sm font-bold">Keep Growing!</span>
            </div>
            <p className="text-xs leading-5 text-gray-400">
              Every lesson brings you one step closer to becoming a learning
              champion.
            </p>
          </div>

          <button
            type="button"
            className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
          >
            <Settings size={19} />
            Settings
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-sm text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut size={19} />
            Log Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-h-screen lg:ml-72">
        {/* Top navigation */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/10 bg-[#10111c]/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-white/10 p-2 text-gray-300 hover:bg-white/5 lg:hidden"
            >
              <Menu size={21} />
            </button>

            <div>
              <p className="text-xs text-gray-500">Learning Space</p>
              <h2 className="text-sm font-bold sm:text-base">
                Student Dashboard
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Notifications"
              className="relative rounded-xl border border-white/10 p-2.5 text-gray-300 hover:bg-white/5"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-pink-500" />
            </button>

            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-bold">Student</p>
                <p className="text-xs text-gray-500">Level 5 Explorer</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-violet-400 bg-violet-500/20 text-lg">
                🧑‍🎓
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] space-y-9 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          {/* Welcome section */}
          <section className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-[#292052] via-[#28204a] to-[#19213b] p-7 sm:p-10">
            <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 right-1/3 h-52 w-52 rounded-full bg-pink-500/10 blur-3xl" />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-violet-200">
                  <Sparkles size={14} />
                  YOUR LEARNING ADVENTURE
                </div>

                <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">
                  Hey, Student!{" "}
                  <span className="inline-block">👋</span>
                  <br />
                  Ready to learn something new?
                </h1>

                <p className="mt-4 max-w-lg text-sm leading-6 text-gray-300 sm:text-base">
                  Welcome to your learning space. Explore subjects, complete
                  fun challenges and collect rewards as you learn!
                </p>

                <a
                  href="#subjects"
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-violet-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-950/40 transition hover:bg-violet-400"
                >
                  Explore Subjects
                  <ChevronRight size={18} />
                </a>
              </div>

              <div className="hidden text-8xl drop-shadow-xl md:block">
                🚀
              </div>
            </div>
          </section>

          {/* Statistics */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total XP"
              value="1,250"
              subtitle="Keep earning points!"
              icon={Zap}
              iconColor="text-yellow-400"
              iconBg="bg-yellow-400/10"
            />

            <StatCard
              title="Current Level"
              value="Level 5"
              subtitle="Explorer"
              icon={Crown}
              iconColor="text-violet-400"
              iconBg="bg-violet-400/10"
            />

            <StatCard
              title="Learning Streak"
              value="7 Days"
              subtitle="You're on fire!"
              icon={Flame}
              iconColor="text-orange-400"
              iconBg="bg-orange-400/10"
            />

            <StatCard
              title="Lessons Completed"
              value="42"
              subtitle="Amazing progress!"
              icon={CheckCircle2}
              iconColor="text-emerald-400"
              iconBg="bg-emerald-400/10"
            />
          </section>

          {/* XP progress */}
          <section className="rounded-2xl border border-white/10 bg-[#191b2b] p-6 sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Star className="text-yellow-400" size={20} />
                  <h2 className="font-bold">Level Progress</h2>
                </div>
                <p className="mt-1 text-sm text-gray-400">
                  You're doing great! Keep collecting XP.
                </p>
              </div>

              <span className="rounded-lg bg-violet-500/15 px-3 py-2 text-sm font-bold text-violet-300">
                Level 5 → Level 6
              </span>
            </div>

            <div className="mb-2 flex justify-between text-sm">
              <span className="font-semibold text-gray-300">1,250 XP</span>
              <span className="text-gray-500">1,500 XP</span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[83%] rounded-full bg-gradient-to-r from-violet-600 to-pink-500" />
            </div>

            <p className="mt-3 text-xs text-gray-500">
              Only 250 XP left to reach your next level!
            </p>
          </section>

          {/* Subjects */}
          <section id="subjects" className="scroll-mt-24">
            <SectionHeading
              title="Explore Your Subjects"
              subtitle="Choose a subject and continue your learning adventure."
              action="View All"
            />

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
              {subjects.map((subject) => {
                const Icon = subject.icon;

                return (
                  <div
                    key={subject.id}
                    className="group rounded-2xl border border-white/10 bg-[#191b2b] p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-xl hover:shadow-violet-950/20"
                  >
                    <div
                      className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${subject.light}`}
                    >
                      <Icon size={25} className={subject.color.replace("bg-", "text-")} />
                    </div>

                    <h3 className="text-lg font-bold">{subject.name}</h3>
                    <p className="mt-2 min-h-10 text-xs leading-5 text-gray-400">
                      {subject.description}
                    </p>

                    <div className="mt-5">
                      <div className="mb-2 flex justify-between text-xs">
                        <span className="text-gray-400">Progress</span>
                        <span className="font-bold text-white">
                          {subject.progress}%
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full ${subject.color}`}
                          style={{ width: `${subject.progress}%` }}
                        />
                      </div>

                      <p className="mt-3 text-xs text-gray-500">
                        {subject.lessons}
                      </p>
                    </div>

                    <button
                      type="button"
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-2.5 text-sm font-semibold text-gray-300 transition hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-violet-300"
                    >
                      Start Learning
                      <ChevronRight size={16} />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Continue learning and daily challenge */}
          <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <SectionHeading
                title="Continue Learning"
                subtitle="Pick up where you left off."
              />

              <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#191b2b] p-5 sm:flex-row sm:items-center sm:p-6">
                <div className="flex h-24 w-full items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/40 to-pink-500/20 text-5xl sm:h-28 sm:w-32 sm:shrink-0">
                  📐
                </div>

                <div className="flex-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-violet-400">
                    Mathematics
                  </span>
                  <h3 className="mt-2 text-lg font-bold">
                    Introduction to Geometry
                  </h3>
                  <p className="mt-2 text-sm text-gray-400">
                    Learn about shapes, angles and their properties.
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                    <Clock size={14} />
                    15 minutes
                    <span className="mx-1">•</span>
                    <Zap size={14} className="text-yellow-400" />
                    50 XP
                  </div>
                </div>

                <button
                  type="button"
                  className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold transition hover:bg-violet-500"
                >
                  <Play size={16} fill="currentColor" />
                  Continue
                </button>
              </div>
            </div>

            {/* Daily challenge */}
            <div id="challenge" className="scroll-mt-24">
              <SectionHeading title="Daily Challenge" />

              <div className="mt-6 h-[calc(100%-3rem)] rounded-2xl border border-amber-400/20 bg-gradient-to-br from-[#30251d] to-[#211d29] p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/15">
                    <Target size={25} className="text-amber-400" />
                  </div>

                  <span className="rounded-full bg-amber-400/10 px-3 py-1.5 text-xs font-bold text-amber-300">
                    DAILY QUEST
                  </span>
                </div>

                <h3 className="text-lg font-bold">Knowledge Explorer</h3>
                <p className="mt-3 text-sm leading-6 text-gray-400">
                  Complete one learning activity today to earn bonus XP!
                </p>

                <div className="my-5 flex items-center gap-2 text-sm font-semibold text-amber-300">
                  <Zap size={17} />
                  Reward: +30 XP
                </div>

                <button
                  type="button"
                  onClick={() => setChallengeCompleted(!challengeCompleted)}
                  className={`w-full rounded-xl px-4 py-3 text-sm font-bold transition ${
                    challengeCompleted
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-amber-400 text-[#211d29] hover:bg-amber-300"
                  }`}
                >
                  {challengeCompleted ? "Challenge Completed ✓" : "Mark as Completed"}
                </button>

                <p className="mt-3 text-center text-xs text-gray-500">
                  Demo interaction — progress is not saved yet.
                </p>
              </div>
            </div>
          </section>

          {/* Achievements */}
          <section id="achievements" className="scroll-mt-24 pb-8">
            <SectionHeading
              title="Your Achievements"
              subtitle="Celebrate every milestone along your journey!"
              action="View All"
            />

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {achievements.map((achievement) => {
                const Icon = achievement.icon;

                return (
                  <div
                    key={achievement.name}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#191b2b] p-5"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/5">
                      <Icon size={25} className={achievement.color} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold">
                        {achievement.name}
                      </h3>
                      <p className="mt-1 text-xs text-gray-500">
                        {achievement.description}
                      </p>
                    </div>

                    <Medal
                      size={18}
                      className="ml-auto shrink-0 text-gray-600"
                    />
                  </div>
                );
              })}
            </div>
          </section>

          <footer className="border-t border-white/10 py-6 text-center text-xs text-gray-600">
            © 2026 LearnQuest · Learn something amazing every day ✨
          </footer>
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, iconColor, iconBg }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#191b2b] p-5 transition hover:border-white/20">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-400">{title}</p>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBg}`}>
          <Icon size={20} className={iconColor} />
        </div>
      </div>

      <h3 className="mt-4 text-2xl font-extrabold">{value}</h3>
      <p className="mt-1 text-xs text-gray-500">{subtitle}</p>
    </div>
  );
}

function SectionHeading({ title, subtitle, action }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-xl font-extrabold sm:text-2xl">{title}</h2>
        {subtitle && (
          <p className="mt-2 text-sm text-gray-400">{subtitle}</p>
        )}
      </div>

      {action && (
        <button
          type="button"
          className="flex items-center gap-1 text-sm font-semibold text-violet-400 transition hover:text-violet-300"
        >
          {action}
          <ChevronRight size={16} />
        </button>
      )}
    </div>
  );
}

export default Dashboard;
