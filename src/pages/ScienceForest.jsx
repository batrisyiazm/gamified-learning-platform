import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft, Trees, Star, Zap, Heart, Shield,
  Sparkles, CheckCircle2, XCircle, Trophy,
  RotateCcw
} from "lucide-react";

const missions = [
  {
    "id": "plants",
    "title": "The Secret of the Green Leaves",
    "subtitle": "Plants and photosynthesis",
    "icon": "🌱",
    "difficulty": "Beginner",
    "reward": 50,
    "description": "Help the forest guardian discover how plants grow and make their own food.",
    "questions": [
      {
        "question": "Which part of a plant usually absorbs water from the soil?",
        "options": [
          "Leaves",
          "Roots",
          "Flowers",
          "Fruit"
        ],
        "answer": "Roots",
        "explanation": "Roots absorb water and minerals from the soil to help the plant grow."
      },
      {
        "question": "What process do green plants use to make their own food?",
        "options": [
          "Digestion",
          "Respiration",
          "Photosynthesis",
          "Evaporation"
        ],
        "answer": "Photosynthesis",
        "explanation": "Photosynthesis uses light energy, water and carbon dioxide to make sugars."
      },
      {
        "question": "Which gas do plants release during photosynthesis?",
        "options": [
          "Oxygen",
          "Nitrogen",
          "Helium",
          "Carbon dioxide"
        ],
        "answer": "Oxygen",
        "explanation": "Plants release oxygen as a by-product of photosynthesis."
      }
    ]
  },
  {
    "id": "animals",
    "title": "The Wildlife Rescue",
    "subtitle": "Animals and habitats",
    "icon": "🦋",
    "difficulty": "Beginner",
    "reward": 75,
    "description": "Explore forest habitats and discover how different animals survive.",
    "questions": [
      {
        "question": "An animal that eats only plants is called what?",
        "options": [
          "Carnivore",
          "Herbivore",
          "Omnivore",
          "Decomposer"
        ],
        "answer": "Herbivore",
        "explanation": "Herbivores eat plants. Deer and rabbits are examples."
      },
      {
        "question": "Which of these animals is a mammal?",
        "options": [
          "Frog",
          "Butterfly",
          "Snake",
          "Bat"
        ],
        "answer": "Bat",
        "explanation": "Bats are mammals. They have hair or fur and feed their young with milk."
      },
      {
        "question": "In the food chain grass → grasshopper → frog, which organism is the producer?",
        "options": [
          "Grass",
          "Grasshopper",
          "Frog",
          "All three"
        ],
        "answer": "Grass",
        "explanation": "Grass is the producer because it makes its own food through photosynthesis."
      }
    ]
  },
  {
    "id": "water",
    "title": "The Mystery of the Forest Rain",
    "subtitle": "Water cycle and states of matter",
    "icon": "💧",
    "difficulty": "Intermediate",
    "reward": 100,
    "description": "Follow the journey of water and solve the mystery of rain in the forest.",
    "questions": [
      {
        "question": "What is the process called when liquid water changes into water vapour?",
        "options": [
          "Condensation",
          "Freezing",
          "Evaporation",
          "Melting"
        ],
        "answer": "Evaporation",
        "explanation": "Evaporation happens when liquid water changes into water vapour."
      },
      {
        "question": "Water vapour cools and forms tiny liquid droplets in clouds. What is this process called?",
        "options": [
          "Precipitation",
          "Condensation",
          "Evaporation",
          "Melting"
        ],
        "answer": "Condensation",
        "explanation": "Condensation occurs when water vapour cools and changes into liquid droplets."
      },
      {
        "question": "What is the main source of energy that drives the water cycle?",
        "options": [
          "The Moon",
          "The soil",
          "The wind",
          "The Sun"
        ],
        "answer": "The Sun",
        "explanation": "Energy from the Sun heats water and drives evaporation, helping power the water cycle."
      }
    ]
  }
];

export default function ScienceForest() {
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
    <div className="min-h-screen overflow-hidden bg-[#0e1c17] text-white">

      {/* TOP NAVIGATION */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#142920]/95 px-5 py-4 backdrop-blur-xl sm:px-9">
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
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400 bg-emerald-500/20 text-xl">
            🧑‍🔬
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-5 py-8 sm:px-9">

        {/* FOREST HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-emerald-300/20 bg-gradient-to-br from-[#285b3b] via-[#214c3c] to-[#173a32] p-7 sm:p-10">
          <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-lime-400/10 blur-3xl" />

          <div className="relative z-10 flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="max-w-xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-300/20 bg-yellow-300/10 px-3 py-1.5 text-xs font-bold tracking-wider text-yellow-200">
                <Sparkles size={14} />
                WORLD 02 · SCIENCE
              </div>

              <h1 className="text-3xl font-black sm:text-5xl">
                Science Forest
              </h1>

              <p className="mt-4 text-sm leading-7 text-emerald-100/80 sm:text-base">
                Welcome, curious explorer! The Science Forest needs your help.
                Discover the secrets of nature, complete exciting missions and
                learn how the world around you works.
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

            <div className="relative flex h-44 w-44 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 shadow-2xl shadow-emerald-950/40 sm:h-56 sm:w-56">
              <div className="absolute inset-4 rounded-full border border-dashed border-yellow-200/30" />
              <span className="text-8xl drop-shadow-2xl sm:text-9xl">🌳</span>
              <span className="absolute -right-1 top-5 text-3xl">✨</span>
              <span className="absolute -bottom-1 left-3 text-3xl">🍃</span>
            </div>
          </div>
        </section>

        {/* FOREST STATS */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#1a3027] p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-400/10 p-3 text-emerald-300">
                <Trees size={22} />
              </div>
              <div>
                <p className="text-xs text-gray-400">World Progress</p>
                <p className="text-xl font-black">65%</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#1a3027] p-5">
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

          <div className="rounded-2xl border border-white/10 bg-[#1a3027] p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-lime-400/10 p-3 text-lime-300">
                <Heart size={22} />
              </div>
              <div>
                <p className="text-xs text-gray-400">Your Companion</p>
                <p className="text-xl font-black">Ollie 🦉</p>
              </div>
            </div>
          </div>
        </section>

        {/* MISSION SELECTION */}
        {!selectedMission && (
          <section>
            <div className="mb-6">
              <p className="text-xs font-black tracking-[0.2em] text-emerald-300">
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
                  className="group rounded-2xl border border-white/10 bg-[#1a3027] p-5 transition hover:-translate-y-1 hover:border-emerald-400/50 hover:shadow-xl hover:shadow-emerald-950/30"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400/10 text-3xl">
                      {mission.icon}
                    </div>
                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">
                      {mission.difficulty}
                    </span>
                  </div>

                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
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
                      className="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold transition hover:bg-emerald-500"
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
          <section className="rounded-3xl border border-emerald-400/20 bg-[#1a3027] p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-black tracking-widest text-emerald-300">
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
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-lime-400 transition-all"
                style={{
                  width: `${((questionIndex + 1) / selectedMission.questions.length) * 100}%`
                }}
              />
            </div>

            <div className="mt-8 rounded-2xl border border-emerald-300/10 bg-gradient-to-br from-[#214d35] to-[#1a3b32] p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <span className="text-4xl">🦉</span>
                <div>
                  <p className="text-sm font-black">The Forest Guardian</p>
                  <p className="text-xs text-emerald-200">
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
                    "border-white/10 bg-white/5 hover:border-teal-400/50 hover:bg-teal-500/10";

                  if (answered && isCorrect) {
                    style = "border-emerald-400 bg-emerald-400/15 text-emerald-200";
                  } else if (answered && isSelected && !isCorrect) {
                    style = "border-red-400 bg-red-400/15 text-red-200";
                  } else if (isSelected) {
                    style = "border-teal-400 bg-teal-500/20";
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
                  className="mt-6 w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 py-3.5 text-sm font-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Check My Answer
                </button>
              ) : (
                <button
                  onClick={nextQuestion}
                  className="mt-6 w-full rounded-xl bg-gradient-to-r from-amber-400 to-orange-300 py-3.5 text-sm font-black text-[#18392b] transition hover:brightness-110"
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
          <section className="mx-auto max-w-xl rounded-3xl border border-yellow-300/20 bg-[#1a3027] p-6 py-12 text-center sm:p-10">
            <div className="text-7xl">🏆</div>

            <p className="mt-6 text-xs font-black tracking-widest text-yellow-300">
              MISSION FINISHED
            </p>

            <h2 className="mt-3 text-3xl font-black">
              Well Done, Explorer!
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-400">
              You have completed {selectedMission.title}. The forest is proud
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
                className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold hover:bg-emerald-500"
              >
                Back to Missions
              </button>
            </div>
          </section>
        )}

        <footer className="border-t border-white/10 py-6 text-center text-xs text-gray-500">
          LearnQuest · Science Forest · Every challenge makes you stronger ✨
        </footer>
      </main>
    </div>
  );
}
