
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft, Castle, Star, Zap, Heart, Shield,
  Sparkles, CheckCircle2, XCircle, Trophy,
  RotateCcw, BookOpen
} from "lucide-react";

const missions = [
  {
    id: "crystal",
    title: "The Crystal Numbers",
    subtitle: "Addition and subtraction",
    icon: "💎",
    difficulty: "Beginner",
    reward: 50,
    description: "Help the castle wizard restore the missing crystal numbers.",
    questions: [
      {
        question: "The wizard has 12 magic crystals. He finds 8 more. How many crystals does he have?",
        options: ["18", "20", "22", "24"],
        answer: "20",
        explanation: "12 + 8 = 20. The wizard now has 20 magic crystals!"
      },
      {
        question: "A treasure chest contains 45 gold coins. The wizard uses 17 coins. How many remain?",
        options: ["28", "32", "27", "38"],
        answer: "28",
        explanation: "45 − 17 = 28. There are 28 gold coins remaining!"
      },
      {
        question: "A dragon collects 24 crystals in the morning and 19 in the evening. How many altogether?",
        options: ["33", "41", "43", "45"],
        answer: "43",
        explanation: "24 + 19 = 43. The dragon collected 43 crystals!"
      }
    ]
  },
  {
    id: "shapes",
    title: "The Shape Guardians",
    subtitle: "Geometry and shapes",
    icon: "🔷",
    difficulty: "Beginner",
    reward: 75,
    description: "Discover the secrets of shapes hidden around the kingdom.",
    questions: [
      {
        question: "A magical triangle has three equal sides. What type of triangle is it?",
        options: ["Scalene", "Equilateral", "Isosceles", "Right-angled"],
        answer: "Equilateral",
        explanation: "An equilateral triangle has three equal sides and three equal angles."
      },
      {
        question: "How many sides does a hexagon have?",
        options: ["4", "5", "6", "8"],
        answer: "6",
        explanation: "A hexagon is a polygon with six sides."
      },
      {
        question: "A square has a side length of 5 cm. What is its perimeter?",
        options: ["10 cm", "15 cm", "20 cm", "25 cm"],
        answer: "20 cm",
        explanation: "A square has four equal sides. 5 × 4 = 20 cm."
      }
    ]
  },
  {
    id: "dragon",
    title: "The Dragon's Challenge",
    subtitle: "Multiplication",
    icon: "🐉",
    difficulty: "Intermediate",
    reward: 100,
    description: "Solve multiplication puzzles to help Flame the Dragon.",
    questions: [
      {
        question: "Flame collects 6 bags with 7 golden coins in each bag. How many coins does he have?",
        options: ["36", "40", "42", "48"],
        answer: "42",
        explanation: "6 × 7 = 42. Flame has collected 42 golden coins!"
      },
      {
        question: "A dragon has 9 treasure boxes. Each box contains 8 gems. How many gems are there?",
        options: ["64", "72", "81", "89"],
        answer: "72",
        explanation: "9 × 8 = 72. There are 72 gems altogether!"
      },
      {
        question: "A castle has 12 towers. Each tower has 5 windows. How many windows are there?",
        options: ["50", "55", "60", "65"],
        answer: "60",
        explanation: "12 × 5 = 60. The castle has 60 windows!"
      }
    ]
  }
];

export default function MathKingdom() {
  const navigate = useNavigate();

  const [selectedMission, setSelectedMission] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentQuestion = selectedMission
    ? selectedMission.questions[questionIndex]
    : null;

  const startMission = (mission) => {
    setSelectedMission(mission);
    setQuestionIndex(0);
    setSelectedAnswer("");
    setAnswered(false);
    setScore(0);
    setCompleted(false);
  };

  const checkAnswer = () => {
    if (!selectedAnswer || answered) return;

    setAnswered(true);

    if (selectedAnswer === currentQuestion.answer) {
      setScore((previous) => previous + 1);
    }
  };

  const nextQuestion = () => {
    if (questionIndex < selectedMission.questions.length - 1) {
      setQuestionIndex((previous) => previous + 1);
      setSelectedAnswer("");
      setAnswered(false);
    } else {
      setCompleted(true);
    }
  };

  const resetMission = () => {
    startMission(selectedMission);
  };

  const backToMissions = () => {
    setSelectedMission(null);
    setQuestionIndex(0);
    setSelectedAnswer("");
    setAnswered(false);
    setCompleted(false);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#101426] text-white">

      {/* TOP NAVIGATION */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#171a30]/95 px-5 py-4 backdrop-blur-xl sm:px-9">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm font-bold text-gray-300 transition hover:bg-white/10"
        >
          <ArrowLeft size={17} />
          World Map
        </button>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-yellow-400/20 bg-yellow-400/10 px-3 py-2 text-sm font-bold text-yellow-300">
            <Zap size={16} />
            1,250 XP
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-400 bg-violet-500/20 text-xl">
            🧙
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-5 py-8 sm:px-9">

        {/* KINGDOM HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-violet-300/20 bg-gradient-to-br from-[#49316f] via-[#352b60] to-[#1d294b] p-7 sm:p-10">
          <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-violet-400/20 blur-3xl" />
          <div className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-pink-400/10 blur-3xl" />

          <div className="relative z-10 flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="max-w-xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-300/20 bg-yellow-300/10 px-3 py-1.5 text-xs font-bold tracking-wider text-yellow-200">
                <Sparkles size={14} />
                WORLD 01 · MATHEMATICS
              </div>

              <h1 className="text-3xl font-black sm:text-5xl">
                Math Kingdom
              </h1>

              <p className="mt-4 text-sm leading-7 text-violet-100/80 sm:text-base">
                Welcome, brave explorer! The Crystal Castle needs your help.
                Solve magical puzzles, complete missions and restore the
                kingdom's lost knowledge.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold">
                  <Star className="mr-1 inline text-yellow-300" size={14} />
                  3 Missions
                </span>
                <span className="rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold">
                  <Shield className="mr-1 inline text-emerald-300" size={14} />
                  Beginner Friendly
                </span>
              </div>
            </div>

            <div className="relative flex h-44 w-44 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 shadow-2xl shadow-violet-950/40 sm:h-56 sm:w-56">
              <div className="absolute inset-4 rounded-full border border-dashed border-yellow-200/30" />
              <span className="text-8xl drop-shadow-2xl sm:text-9xl">🏰</span>
              <span className="absolute -right-1 top-5 text-3xl">✨</span>
              <span className="absolute -bottom-1 left-3 text-3xl">💎</span>
            </div>
          </div>
        </section>

        {/* KINGDOM STATS */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#1b2038] p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
                <Castle size={22} />
              </div>
              <div>
                <p className="text-xs text-gray-400">World Progress</p>
                <p className="text-xl font-black">65%</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#1b2038] p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-yellow-400/10 p-3 text-yellow-300">
                <Star size={22} />
              </div>
              <div>
                <p className="text-xs text-gray-400">Available Rewards</p>
                <p className="text-xl font-black">225 XP</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#1b2038] p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-pink-400/10 p-3 text-pink-300">
                <Heart size={22} />
              </div>
              <div>
                <p className="text-xs text-gray-400">Your Companion</p>
                <p className="text-xl font-black">Flame 🐉</p>
              </div>
            </div>
          </div>
        </section>

        {/* MISSION SELECTION */}
        {!selectedMission && (
          <section>
            <div className="mb-6">
              <p className="text-xs font-black tracking-[0.2em] text-violet-300">
                CHOOSE YOUR ADVENTURE
              </p>
              <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                Available Missions
              </h2>
              <p className="mt-2 text-sm text-gray-400">
                Each mission has its own challenges. Choose your adventure!
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              {missions.map((mission, index) => (
                <article
                  key={mission.id}
                  className="group rounded-2xl border border-white/10 bg-[#1b2038] p-5 transition hover:-translate-y-1 hover:border-violet-400/50 hover:shadow-xl hover:shadow-violet-950/30"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-400/10 text-3xl">
                      {mission.icon}
                    </div>
                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">
                      {mission.difficulty}
                    </span>
                  </div>

                  <p className="text-xs font-bold uppercase tracking-wider text-violet-300">
                    MISSION 0{index + 1}
                  </p>

                  <h3 className="mt-2 text-lg font-black">
                    {mission.title}
                  </h3>

                  <p className="mt-1 text-sm font-semibold text-gray-300">
                    {mission.subtitle}
                  </p>

                  <p className="mt-3 min-h-12 text-xs leading-6 text-gray-400">
                    {mission.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-yellow-300">
                      <Zap size={15} /> {mission.reward} XP
                    </span>

                    <button
                      onClick={() => startMission(mission)}
                      className="rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-bold transition hover:bg-violet-500"
                    >
                      Start Mission →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* QUIZ SCREEN */}
        {selectedMission && !completed && (
          <section className="rounded-3xl border border-violet-400/20 bg-[#1b2038] p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-black tracking-widest text-violet-300">
                  {selectedMission.title.toUpperCase()}
                </p>
                <h2 className="mt-2 text-2xl font-black">
                  {selectedMission.icon} The Adventure Challenge
                </h2>
              </div>

              <button
                onClick={backToMissions}
                className="rounded-lg border border-white/10 px-3 py-2 text-xs font-bold text-gray-300 hover:bg-white/10"
              >
                Exit Mission
              </button>
            </div>

            <div className="mt-6 flex items-center justify-between text-xs text-gray-400">
              <span>
                Question {questionIndex + 1} of {selectedMission.questions.length}
              </span>
              <span>
                {Math.round(((questionIndex + 1) / selectedMission.questions.length) * 100)}% completed
              </span>
            </div>

            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-pink-400 transition-all"
                style={{
                  width: `${((questionIndex + 1) / selectedMission.questions.length) * 100}%`
                }}
              />
            </div>

            <div className="mt-8 rounded-2xl border border-violet-300/10 bg-gradient-to-br from-[#302653] to-[#222b49] p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <span className="text-4xl">🧙‍♂️</span>
                <div>
                  <p className="text-sm font-black">The Kingdom Guardian</p>
                  <p className="text-xs text-violet-200">
                    I need your help, young explorer!
                  </p>
                </div>
              </div>

              <h3 className="text-lg font-bold leading-8 sm:text-xl">
                {currentQuestion.question}
              </h3>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {currentQuestion.options.map((option, index) => {
                  const isCorrect = option === currentQuestion.answer;
                  const isSelected = selectedAnswer === option;

                  let style =
                    "border-white/10 bg-white/5 hover:border-violet-400/50 hover:bg-violet-500/10";

                  if (answered && isCorrect) {
                    style = "border-emerald-400 bg-emerald-400/15 text-emerald-200";
                  } else if (answered && isSelected && !isCorrect) {
                    style = "border-red-400 bg-red-400/15 text-red-200";
                  } else if (isSelected) {
                    style = "border-violet-400 bg-violet-500/20";
                  }

                  return (
                    <button
                      key={option}
                      disabled={answered}
                      onClick={() => setSelectedAnswer(option)}
                      className={`flex items-center gap-3 rounded-xl border p-4 text-left text-sm font-bold transition ${style}`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                        {String.fromCharCode(65 + index)}
                      </span>
                      {option}

                      {answered && isCorrect && (
                        <CheckCircle2 className="ml-auto" size={19} />
                      )}

                      {answered && isSelected && !isCorrect && (
                        <XCircle className="ml-auto" size={19} />
                      )}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div className="mt-5 rounded-xl border border-white/10 bg-black/10 p-4">
                  <p className={`flex items-center gap-2 text-sm font-black ${
                    selectedAnswer === currentQuestion.answer
                      ? "text-emerald-300"
                      : "text-amber-300"
                  }`}>
                    {selectedAnswer === currentQuestion.answer
                      ? "✨ Excellent work!"
                      : "🌟 Keep trying, explorer!"}
                  </p>

                  <p className="mt-2 text-sm leading-6 text-gray-300">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              {!answered ? (
                <button
                  disabled={!selectedAnswer}
                  onClick={checkAnswer}
                  className="mt-6 w-full rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 py-3.5 text-sm font-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Check My Answer
                </button>
              ) : (
                <button
                  onClick={nextQuestion}
                  className="mt-6 w-full rounded-xl bg-gradient-to-r from-amber-400 to-orange-300 py-3.5 text-sm font-black text-[#322342] transition hover:brightness-110"
                >
                  {questionIndex === selectedMission.questions.length - 1
                    ? "Complete Mission"
                    : "Next Question →"}
                </button>
              )}
            </div>
          </section>
        )}

        {/* MISSION RESULTS */}
        {selectedMission && completed && (
          <section className="mx-auto max-w-xl rounded-3xl border border-yellow-300/20 bg-[#1b2038] p-6 py-12 text-center sm:p-10">
            <div className="text-7xl">🏆</div>

            <p className="mt-6 text-xs font-black tracking-widest text-yellow-300">
              MISSION FINISHED
            </p>

            <h2 className="mt-3 text-3xl font-black">
              Well Done, Explorer!
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              You have completed {selectedMission.title}. The kingdom is proud
              of your effort!
            </p>

            <div className="mt-7 rounded-2xl border border-yellow-300/20 bg-yellow-300/10 p-6">
              <Trophy className="mx-auto text-yellow-300" size={35} />
              <p className="mt-3 text-sm text-yellow-100">
                Correct answers
              </p>
              <p className="mt-1 text-4xl font-black text-white">
                {score} / {selectedMission.questions.length}
              </p>
              <p className="mt-3 flex items-center justify-center gap-2 text-sm font-black text-yellow-300">
                <Zap size={17} />
                Demo reward: {score * 10} XP
              </p>
            </div>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                onClick={resetMission}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-bold hover:bg-white/10"
              >
                <RotateCcw size={16} /> Try Again
              </button>

              <button
                onClick={backToMissions}
                className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold hover:bg-violet-500"
              >
                Back to Missions
              </button>
            </div>
          </section>
        )}

        <footer className="border-t border-white/10 py-6 text-center text-xs text-gray-500">
          LearnQuest · Math Kingdom · Every challenge makes you stronger ✨
        </footer>
      </main>
    </div>
  );
}
