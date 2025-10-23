import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// EduMind PRO (русская версия с неоном и параллаксом)
// Премиум-сайт с эффектом жидкого стекла, неоновыми отблесками и плавным движением элементов при скролле.

export default function App() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden font-sans relative">
      {/* Переливающийся фон */}
      <motion.div
        className="fixed inset-0 -z-10 bg-gradient-to-br from-indigo-900 via-purple-900 to-cyan-900 animate-gradient-x"
        style={{ backgroundSize: '400% 400%', animation: 'gradientShift 15s ease infinite', y: y1 }}
      />

      <style>{`
        @keyframes gradientShift {
          0% {background-position: 0% 50%;}
          50% {background-position: 100% 50%;}
          100% {background-position: 0% 50%;}
        }
      `}</style>

      {/* Неоновые сияния */}
      <motion.div
        className="fixed top-10 left-10 w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-fuchsia-600/25 to-cyan-400/15 blur-[120px] -z-10"
        animate={{ x: [0, 100, 0], y: [0, 80, 0], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="fixed bottom-0 right-0 w-[800px] h-[800px] rounded-full bg-gradient-to-tr from-purple-700/25 to-sky-500/15 blur-[140px] -z-10"
        animate={{ x: [0, -80, 0], y: [0, -60, 0], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Шапка */}
      <header className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between relative">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4"
        >
          <div className="w-14 h-14 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center text-3xl shadow-[0_0_30px_rgba(147,51,234,0.5)]">
            🧠
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">EduMind AI</h1>
            <p className="text-sm text-slate-400">Интеллектуальное обучение будущего</p>
          </div>
        </motion.div>

        <nav className="hidden md:flex gap-8 text-sm text-slate-300">
          <a className="hover:text-white transition">Платформа</a>
          <a className="hover:text-white transition">Технологии</a>
          <a className="hover:text-white transition">Партнёры</a>
          <a className="hover:text-white transition">Контакты</a>
          <motion.button
            whileHover={{ scale: 1.08, boxShadow: '0 0 25px rgba(147,51,234,0.8)' }}
            className="ml-6 px-5 py-2 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 text-black font-semibold shadow-lg"
          >
            Попробовать
          </motion.button>
        </nav>
      </header>

      {/* Герой-секция */}
      <section className="relative py-32 flex flex-col items-center text-center px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-purple-400 via-cyan-300 to-purple-600 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(255,255,255,0.2)]"
        >
          Искусственный интеллект в обучении
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-6 text-slate-300 max-w-2xl"
        >
          EduMind объединяет технологии анализа данных, адаптивные алгоритмы и машинное обучение, чтобы создать персонализированное образование будущего.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-10 flex gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: '0 0 30px rgba(147,51,234,0.8)' }}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 text-black font-bold shadow-xl"
          >
            Открыть демо
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
            className="px-8 py-4 rounded-full border border-white/20 text-white font-semibold"
          >
            Подробнее
          </motion.button>
        </motion.div>
      </section>

      {/* Возможности */}
      <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8 py-24">
        {[{
          title: "Адаптивный AI-тьютор",
          desc: "Персонализированные маршруты и рекомендации на основе анализа успеваемости.",
          icon: "🤖",
        }, {
          title: "Интеллектуальная аналитика",
          desc: "Прогнозирование результатов, динамика обучения и индивидуальные подсказки.",
          icon: "📊",
        }, {
          title: "Безопасное облако",
          desc: "Шифрование, защита персональных данных и масштабируемая архитектура.",
          icon: "☁️",
        }].map((item) => (
          <motion.div
            key={item.title}
            whileHover={{ y: -8, scale: 1.03, boxShadow: '0 0 25px rgba(255,255,255,0.2)' }}
            transition={{ type: "spring", stiffness: 200 }}
            className="p-8 bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-cyan-400/5 opacity-0 group-hover:opacity-100 transition" />
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-slate-300 text-sm leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Информация */}
      <motion.section style={{ y: y2 }} className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div className="relative z-10">
          <h3 className="text-3xl font-bold mb-4">Будущее образования — сегодня</h3>
          <p className="text-slate-300 leading-relaxed">
            EduMind использует передовые нейросетевые модели, чтобы делать обучение осознанным, гибким и эффективным. Каждый ученик получает свой уникальный путь к успеху.
          </p>
          <div className="mt-8 flex gap-4">
            <motion.button
              whileHover={{ scale: 1.1, boxShadow: '0 0 30px rgba(147,51,234,0.8)' }}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 text-black font-semibold shadow-lg"
            >
              Начать
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
              className="px-6 py-3 rounded-full border border-white/20"
            >
              Подробнее
            </motion.button>
          </div>
        </div>

        <div className="relative">
          <motion.div
            className="rounded-3xl p-6 bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl"
            whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(56,189,248,0.3)' }}
          >
            <h4 className="text-xl font-semibold mb-3">AI-аналитика</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              Визуализация прогресса, динамика развития и интеллектуальные подсказки помогают преподавателям принимать точные решения.
            </p>
          </motion.div>
          <div className="absolute -top-8 -right-10 w-48 h-48 rounded-full bg-gradient-to-r from-purple-600/20 to-cyan-400/20 blur-3xl" />
        </div>
      </motion.section>

      {/* Подвал */}
      <footer className="py-12 text-center border-t border-white/10 bg-white/5 backdrop-blur-xl">
        <h4 className="text-xl font-semibold">EduMind AI</h4>
        <p className="text-slate-400 text-sm mt-2">Образование, умноженное на интеллект</p>
        <div className="mt-4 text-xs text-slate-500">© {new Date().getFullYear()} EduMind. Все права защищены.</div>
      </footer>
    </div>
  );
}
