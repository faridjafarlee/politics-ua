import React, { useState, useEffect } from 'react';
import { BookOpen, Brain, User, Quote, Trophy, RefreshCw, CheckCircle, XCircle, Info, Clock, SquareUser, HelpCircle } from 'lucide-react';

// --- Дані (нейтральні факти) ---

const politicians = [
  {
    id: 1,
    name: "Володимир Зеленський",
    role: "6-й Президент України",
    initials: "ВЗ",
    color: "bg-emerald-500",
    bio: "Колишній актор та продюсер. Переміг на виборах 2019 року. Очолює державу під час повномасштабного вторгнення РФ.",
    fact: "Наймолодший президент в історії України.",
    quote: "Президент — це не ідол, не ікона."
  },
  {
    id: 2,
    name: "Петро Порошенко",
    role: "5-й Президент України",
    initials: "ПП",
    color: "bg-fuchsia-600",
    bio: "Бізнесмен та політик. Прийшов до влади після Євромайдану. Відомий гаслом «Армія, Мова, Віра».",
    fact: "Підписав Угоду про асоціацію з ЄС.",
    quote: "Ми йдемо своїм шляхом, і цей шлях — у Європу."
  },
  {
    id: 3,
    name: "Юлія Тимошенко",
    role: "Лідерка партії «Батьківщина»",
    initials: "ЮТ",
    color: "bg-orange-500",
    bio: "Двічі прем'єр-міністр України. Одна з найвпізнаваніших жінок-політиків у Східній Європі.",
    fact: "Перша жінка прем'єр-міністр в історії країн СНД.",
    quote: "Справедливість є, за неї варто боротися."
  },
  {
    id: 4,
    name: "Леонід Кучма",
    role: "2-й Президент України",
    initials: "ЛК",
    color: "bg-violet-600",
    bio: "Єдиний президент України, що обіймав посаду два терміни поспіль (1994–2005). Колишній «червоний директор».",
    fact: "Автор книги «Україна — не Росія».",
    quote: "Я хочу подивитися на Україну без Кучми разом з вами."
  },
  {
    id: 5,
    name: "Віктор Ющенко",
    role: "3-й Президент України",
    initials: "ВЮ",
    color: "bg-rose-500",
    bio: "Прийшов до влади в результаті Помаранчевої революції. Економіст, колишній голова Нацбанку.",
    fact: "Ввів в обіг гривню в 1996 році (будучи головою НБУ).",
    quote: "Ці руки нічого не крали."
  },
  {
    id: 6,
    name: "Леонід Кравчук",
    role: "1-й Президент України",
    initials: "ЛКр",
    color: "bg-teal-600",
    bio: "Перший президент незалежної України. Підписав Біловезькі угоди, що поставили крапку в історії СРСР.",
    fact: "Добровільно погодився на дострокові вибори у 1994 році.",
    quote: "Маємо те, що маємо."
  },
  {
    id: 7,
    name: "Валерій Залужний",
    role: "Екс-Головнокомандувач ЗСУ",
    initials: "ВЗ",
    color: "bg-cyan-600",
    bio: "Воєначальник, командував ЗСУ на початку повномасштабного вторгнення. Призначений послом у Великій Британії.",
    fact: "Отримав прізвисько «Залізний генерал» у західних ЗМІ.",
    quote: "Як би важко нам не було, але вже точно не буде соромно."
  },
  {
    id: 8,
    name: "Віталій Кличко",
    role: "Мер Києва",
    initials: "ВК",
    color: "bg-amber-500",
    bio: "Всесвітньо відомий боксер-чемпіон, що став політиком. Мер столиці з 2014 року.",
    fact: "Герой України, володар звання «Вічний чемпіон» за версією WBC.",
    quote: "Щоб холодна вода стала гарячою, її потрібно підігріти."
  },
  {
    id: 9,
    name: "Денис Шмигаль",
    role: "Прем'єр-міністр України",
    initials: "ДШ",
    color: "bg-indigo-500",
    bio: "Чинний прем'єр-міністр України (з 2020 року). Займався регіональним розвитком.",
    fact: "Обіймає посаду прем'єра найдовше в сучасній історії України.",
    quote: "Економічний фронт так само важливий, як і військовий."
  },
  {
    id: 10,
    name: "Дмитро Кулеба",
    role: "Екс-Міністр закордонних справ",
    initials: "ДК",
    color: "bg-lime-600",
    bio: "Дипломат, очолював МЗС у критичний період. Активно просував інтереси України на Заході.",
    fact: "Наймолодший голова МЗС в історії України.",
    quote: "Дипломатія — це вміння сказати «хороший собачка», поки шукаєш камінь."
  }
];

// --- Допоміжні функції ---
const shuffleArray = (array) => {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
};

// --- Компоненти ---

const Navigation = ({ activeTab, setActiveTab }) => (
  <div className="flex flex-wrap justify-center gap-2 mb-8 bg-slate-800/50 backdrop-blur-sm p-2 rounded-2xl border border-slate-700 shadow-lg">
    {[
      { id: 'profiles', icon: User, label: 'Досьє' },
      { id: 'quiz', icon: Brain, label: 'Вікторина' },
      { id: 'quotes', icon: Quote, label: 'Цитати' },
      { id: 'timeline', icon: Clock, label: 'Хроніка' },
      { id: 'memory', icon: SquareUser, label: 'Пам\'ять' },
    ].map((tab) => (
      <button
        key={tab.id}
        onClick={() => setActiveTab(tab.id)}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 font-medium ${activeTab === tab.id
          ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.5)] scale-105'
          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700'
          }`}
      >
        <tab.icon size={18} />
        <span>{tab.label}</span>
      </button>
    ))}
  </div>
);

const ProfileCard = ({ person }) => (
  <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(147,51,234,0.1)] transition-all duration-300 group">
    <div className="flex items-center gap-4 mb-4">
      <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl ${person.color} shadow-lg ring-2 ring-slate-700 group-hover:ring-purple-500/30 transition-all`}>
        {person.initials}
      </div>
      <div>
        <h3 className="font-bold text-lg text-slate-100">{person.name}</h3>
        <span className="text-xs font-semibold text-purple-300 bg-purple-900/30 px-2 py-1 rounded-md border border-purple-500/20">
          {person.role}
        </span>
      </div>
    </div>
    <p className="text-slate-300 text-sm mb-4 leading-relaxed">{person.bio}</p>
    <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700">
      <p className="text-xs font-bold text-slate-500 uppercase mb-1">Цікавий факт</p>
      <p className="text-sm text-slate-400">{person.fact}</p>
    </div>
  </div>
);

const ProfilesView = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
    {politicians.map(p => <ProfileCard key={p.id} person={p} />)}
  </div>
);

const QuizGame = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isFinished, setIsFinished] = useState(false);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);

  useEffect(() => {
    const allQuestions = [
      { q: "Хто з цих політиків був боксером-чемпіоном?", a: 8, options: [1, 8, 7, 2] },
      { q: "Хто є автором книги «Україна — не Росія»?", a: 4, options: [4, 6, 2, 5] },
      { q: "Хто займав пост Президента два терміни поспіль?", a: 4, options: [5, 4, 1, 6] },
      { q: "Хто був першою жінкою прем'єр-міністром України?", a: 3, options: [3, 10, 9, 8] },
      { q: "Хто підписав Угоду про асоціацію з ЄС?", a: 2, options: [6, 4, 2, 5] },
      { q: "Хто був Головою Нацбанку і ввів гривню?", a: 5, options: [3, 5, 9, 1] },
      { q: "Хто підписав Біловезькі угоди?", a: 6, options: [6, 4, 2, 1] },
      { q: "Хто є чинним Прем'єр-міністром України?", a: 9, options: [1, 9, 7, 10] },
    ];
    setShuffledQuestions(shuffleArray(allQuestions).slice(0, 5));
  }, []);

  const handleAnswer = (id) => {
    if (selectedOption !== null || isFinished) return;
    setSelectedOption(id);

    const correct = id === shuffledQuestions[currentQ].a;
    if (correct) setScore(s => s + 1);

    setShowResult(true);

    setTimeout(() => {
      if (currentQ < shuffledQuestions.length - 1) {
        setCurrentQ(prev => prev + 1);
        setSelectedOption(null);
        setShowResult(false);
      } else {
        setIsFinished(true);
      }
    }, 1500);
  };

  const restart = () => {
    setScore(0);
    setCurrentQ(0);
    setIsFinished(false);
    setSelectedOption(null);
    setShowResult(false);
    const allQuestions = [
      { q: "Хто з цих політиків був боксером-чемпіоном?", a: 8, options: [1, 8, 7, 2] },
      { q: "Хто є автором книги «Україна — не Росія»?", a: 4, options: [4, 6, 2, 5] },
      { q: "Хто займав пост Президента два терміни поспіль?", a: 4, options: [5, 4, 1, 6] },
      { q: "Хто був першою жінкою прем'єр-міністром України?", a: 3, options: [3, 10, 9, 8] },
      { q: "Хто підписав Угоду про асоціацію з ЄС?", a: 2, options: [6, 4, 2, 5] },
      { q: "Хто був Головою Нацбанку і ввів гривню?", a: 5, options: [3, 5, 9, 1] },
      { q: "Хто підписав Біловезькі угоди?", a: 6, options: [6, 4, 2, 1] },
      { q: "Хто є чинним Прем'єр-міністром України?", a: 9, options: [1, 9, 7, 10] },
    ];
    setShuffledQuestions(shuffleArray(allQuestions).slice(0, 5));
  };

  if (!shuffledQuestions.length) return <p className="text-center text-slate-400">Завантаження питань...</p>;

  if (isFinished) {
    return (
      <div className="text-center bg-slate-800 p-10 rounded-3xl shadow-2xl border border-slate-700 max-w-md mx-auto animate-in zoom-in">
        <Trophy size={64} className="mx-auto text-yellow-500 mb-4 drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
        <h2 className="text-2xl font-bold mb-2 text-white">Вікторина завершена!</h2>
        <p className="text-slate-400 mb-6">Ваш результат: <span className="font-bold text-purple-400 text-xl">{score}</span> з {shuffledQuestions.length}</p>
        <button onClick={restart} className="bg-purple-600 text-white px-6 py-2 rounded-xl hover:bg-purple-500 transition-all shadow-lg shadow-purple-900/20 flex items-center gap-2 mx-auto">
          <RefreshCw size={18} /> Спробувати знову
        </button>
      </div>
    );
  }

  const question = shuffledQuestions[currentQ];

  return (
    <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="bg-slate-800 rounded-3xl shadow-xl border border-slate-700 overflow-hidden">
        <div className="bg-slate-900/50 p-6 border-b border-slate-700">
          <div className="flex justify-between items-center mb-4">
            <span className="text-purple-400 font-medium text-sm uppercase tracking-wider">Питання {currentQ + 1} / {shuffledQuestions.length}</span>
            <span className="bg-slate-700 text-slate-200 px-3 py-1 rounded-lg text-sm font-mono">Рахунок: {score}</span>
          </div>
          <h3 className="text-xl font-bold leading-tight text-white">{question.q}</h3>
        </div>

        <div className="p-6 grid gap-3">
          {shuffleArray([...question.options]).map(optId => {
            const person = politicians.find(p => p.id === optId);
            let btnClass = "border-2 border-slate-700 bg-slate-800 hover:bg-slate-700 hover:border-slate-600 text-slate-300";

            if (selectedOption !== null) {
              if (optId === question.a) btnClass = "border-emerald-500/50 bg-emerald-900/20 text-emerald-400";
              else if (optId === selectedOption) btnClass = "border-rose-500/50 bg-rose-900/20 text-rose-400";
              else btnClass = "opacity-30 border-slate-800";
            }

            return (
              <button
                key={optId}
                onClick={() => handleAnswer(optId)}
                disabled={selectedOption !== null}
                className={`w-full p-4 rounded-xl text-left transition-all flex items-center gap-4 ${btnClass}`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold ${person.color} shadow-md`}>
                  {person.initials}
                </div>
                <span className="font-medium">{person.name}</span>
                {selectedOption !== null && optId === question.a && <CheckCircle className="ml-auto text-emerald-400" size={20} />}
                {selectedOption !== null && optId === selectedOption && optId !== question.a && <XCircle className="ml-auto text-rose-400" size={20} />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const QuotesGame = () => {
  const [current, setCurrent] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [shuffledQuotes, setShuffledQuotes] = useState([]);

  useEffect(() => {
    const quotesWithId = politicians.filter(p => p.quote).map(p => ({
      id: p.id,
      quote: p.quote,
      name: p.name,
      role: p.role,
      initials: p.initials,
      color: p.color
    }));
    setShuffledQuotes(shuffleArray(quotesWithId));
  }, []);

  const nextQuote = () => {
    setRevealed(false);
    setTimeout(() => {
      setCurrent(prev => (prev + 1) % shuffledQuotes.length);
    }, 200);
  };

  if (!shuffledQuotes.length) return <p className="text-center text-slate-400">Завантаження цитат...</p>;

  const person = shuffledQuotes[current];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-gradient-to-br from-purple-900 to-indigo-900 rounded-3xl shadow-2xl p-8 text-white text-center relative overflow-hidden border border-purple-700/50">
        <Quote size={120} className="absolute top-0 left-0 opacity-10 transform -translate-x-4 -translate-y-4 text-purple-300" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

        <div className="relative z-10 min-h-[200px] flex flex-col justify-center items-center">
          <h3 className="text-2xl md:text-3xl font-serif italic mb-8 leading-relaxed text-purple-50">
            «{person.quote}»
          </h3>

          {!revealed ? (
            <button
              onClick={() => setRevealed(true)}
              className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-white/20 hover:scale-105 transition-all"
            >
              Хто це сказав?
            </button>
          ) : (
            <div className="animate-in zoom-in duration-300 flex flex-col items-center gap-4">
              <div className="flex items-center gap-3 bg-black/30 backdrop-blur-md p-2 pr-6 rounded-full border border-white/10">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${person.color} shadow-sm border-2 border-white/20`}>
                  {person.initials}
                </div>
                <div className="text-left">
                  <p className="font-bold text-lg text-white">{person.name}</p>
                  <p className="text-xs text-purple-200 opacity-80">{person.role}</p>
                </div>
              </div>
              <button
                onClick={nextQuote}
                className="mt-4 text-sm text-purple-200 hover:text-white underline decoration-purple-400/50 underline-offset-4"
              >
                Наступна цитата →
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 text-center text-slate-500 text-sm flex items-center justify-center gap-2">
        <Info size={16} />
        <p>Цитати можуть бути перекладені або скорочені для контексту.</p>
      </div>
    </div>
  );
};

const TimelineGame = () => {
  const events = [
    { id: 6, year: 1991, description: "Проголошення незалежності, 1-й президент.", name: "Л. Кравчук" },
    { id: 4, year: 1994, description: "Обраний на посаду Президента.", name: "Л. Кучма" },
    { id: 5, year: 2004, description: "Помаранчева революція, обраний Президентом.", name: "В. Ющенко" },
    { id: 3, year: 2007, description: "Вдруге стає Прем'єр-міністром.", name: "Ю. Тимошенко" },
    { id: 2, year: 2014, description: "Обраний Президентом після Євромайдану.", name: "П. Порошенко" },
    { id: 8, year: 2014, description: "Обраний Мером Києва.", name: "В. Кличко" },
    { id: 1, year: 2019, description: "Перемога на президентських виборах.", name: "В. Зеленський" },
    { id: 9, year: 2020, description: "Призначений Прем'єр-міністром.", name: "Д. Шмигаль" },
    { id: 7, year: 2022, description: "Головнокомандувач ЗСУ під час вторгнення.", name: "В. Залужний" },
    { id: 10, year: 2024, description: "Міністр закордонних справ.", name: "Д. Кулеба" }
  ];

  const [shuffledEvents, setShuffledEvents] = useState([]);
  const [userOrder, setUserOrder] = useState([]);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const initialEvents = shuffleArray([...events]);
    setShuffledEvents(initialEvents);
    setUserOrder(Array(initialEvents.length).fill(null));
  }, []);

  const handleDragStart = (e, eventId) => {
    e.dataTransfer.setData("text/plain", eventId);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetIndex) => {
    e.preventDefault();
    const droppedEventId = parseInt(e.dataTransfer.getData("text/plain"));
    const droppedEvent = shuffledEvents.find(ev => ev.id === droppedEventId);

    if (droppedEvent) {
      const newOrder = [...userOrder];
      const oldIndex = newOrder.findIndex(item => item && item.id === droppedEventId);
      if (oldIndex !== -1) newOrder[oldIndex] = null;

      const occupiedItem = newOrder[targetIndex];
      newOrder[targetIndex] = droppedEvent;
      if (occupiedItem && oldIndex !== -1) {
        newOrder[oldIndex] = occupiedItem;
      } else if (occupiedItem) {
        const emptyIndex = newOrder.findIndex(item => item === null);
        if (emptyIndex !== -1) newOrder[emptyIndex] = occupiedItem;
      }

      setUserOrder(newOrder);
    }
  };

  const checkOrder = () => {
    const filled = userOrder.filter(Boolean);
    if (filled.length !== events.length) {
      alert("Будь ласка, розташуйте всі події!");
      return;
    }

    const sortedEvents = [...events].sort((a, b) => a.year - b.year);
    let currentScore = 0;
    for (let i = 0; i < sortedEvents.length; i++) {
      if (userOrder[i].id === sortedEvents[i].id) currentScore++;
    }
    setScore(currentScore);
    setIsFinished(true);
  };

  const restartGame = () => {
    const initialEvents = shuffleArray([...events]);
    setShuffledEvents(initialEvents);
    setUserOrder(Array(initialEvents.length).fill(null));
    setIsFinished(false);
    setScore(0);
  };

  const getCardClass = (event) => {
    if (!isFinished) return "bg-slate-700 border-slate-600 text-slate-200";
    const sortedEvents = [...events].sort((a, b) => a.year - b.year);
    const idx = userOrder.findIndex(e => e && e.id === event.id);
    if (idx === -1) return "";
    return sortedEvents[idx].id === event.id ? "bg-emerald-900/30 border-emerald-500 text-emerald-300" : "bg-rose-900/30 border-rose-500 text-rose-300";
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-slate-800 rounded-3xl shadow-xl border border-slate-700 animate-in fade-in duration-500">
      <h3 className="text-2xl font-bold mb-6 text-center text-slate-100">Хронологічна Стрічка</h3>
      <p className="text-slate-400 mb-8 text-center">Перетягніть події у правильний хронологічний порядок (згори - найдавніші).</p>

      {isFinished && (
        <div className="text-center mb-8 bg-slate-700/50 p-4 rounded-xl border border-slate-600">
          <h4 className="text-xl font-bold text-white">Результат: {score} з {events.length}</h4>
          <button onClick={restartGame} className="mt-2 text-purple-400 font-bold underline hover:text-purple-300">Спробувати ще раз</button>
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/3 bg-slate-900/50 p-4 rounded-xl min-h-[200px] border border-slate-700">
          <h4 className="font-bold mb-3 text-slate-500 text-sm uppercase">Доступні події</h4>
          <div className="grid gap-2">
            {shuffledEvents.map(ev => {
              const isPlaced = userOrder.some(item => item && item.id === ev.id);
              if (isPlaced) return null;
              return (
                <div
                  key={ev.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, ev.id)}
                  className="p-3 bg-slate-700 rounded-lg shadow-sm border border-slate-600 cursor-grab hover:border-purple-500 hover:bg-slate-600 text-sm text-slate-200 transition-colors"
                >
                  <span className="font-bold block text-white">{ev.name}</span>
                  <span className="opacity-80">{ev.description}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="md:w-2/3 bg-slate-900 p-4 rounded-xl relative border border-slate-700">
          <h4 className="font-bold mb-3 text-center text-purple-400 text-sm uppercase">Хронологія (1991 - 2024)</h4>
          <div className="space-y-2">
            {userOrder.map((event, index) => (
              <div
                key={index}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, index)}
                className={`min-h-[60px] border-2 border-dashed rounded-lg flex items-center justify-center p-2 transition-all ${event ? 'border-solid border-transparent' : 'border-slate-700 bg-slate-800/30'}`}
              >
                {event ? (
                  <div
                    draggable
                    onDragStart={(e) => handleDragStart(e, event.id)}
                    className={`w-full h-full rounded-md p-2 text-sm flex items-center justify-between shadow-sm cursor-grab border ${getCardClass(event)}`}
                  >
                    <div className="text-left">
                      <span className="font-bold mr-2">{event.name}</span>
                      <span className="opacity-80">{event.description}</span>
                    </div>
                    {isFinished && (
                      event.id === [...events].sort((a, b) => a.year - b.year)[index].id
                        ? <CheckCircle size={16} className="text-emerald-400" />
                        : <XCircle size={16} className="text-rose-400" />
                    )}
                  </div>
                ) : (
                  <span className="text-xs text-slate-600 font-bold">{1991 + (index * 3)}...</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {!isFinished && (
        <button
          onClick={checkOrder}
          className="w-full mt-6 py-3 bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white rounded-xl font-bold shadow-lg transition-all"
        >
          Перевірити порядок
        </button>
      )}
    </div>
  );
};

const MemoryGame = () => {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    const selection = politicians.slice(0, 6);
    const deck = [];

    selection.forEach(p => {
      deck.push({ id: `name-${p.id}`, pid: p.id, type: 'name', content: p.name, initials: p.initials, color: p.color });
      deck.push({ id: `fact-${p.id}`, pid: p.id, type: 'fact', content: p.role, initials: null, color: 'bg-slate-800' });
    });

    setCards(shuffleArray(deck));
  }, []);

  const handleClick = (id) => {
    if (disabled || flipped.includes(id) || solved.includes(id)) return;

    if (flipped.length === 0) {
      setFlipped([id]);
      return;
    }

    if (flipped.length === 1) {
      setDisabled(true);
      setFlipped([...flipped, id]);

      const firstId = flipped[0];
      const secondId = id;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      if (firstCard.pid === secondCard.pid) {
        setSolved(prev => [...prev, firstId, secondId]);
        setFlipped([]);
        setDisabled(false);
      } else {
        setTimeout(() => {
          setFlipped([]);
          setDisabled(false);
        }, 1000);
      }
    }
  };

  const restart = () => {
    setSolved([]);
    setFlipped([]);
    setDisabled(false);
    const selection = politicians.slice(0, 6);
    const deck = [];
    selection.forEach(p => {
      deck.push({ id: `name-${p.id}`, pid: p.id, type: 'name', content: p.name, initials: p.initials, color: p.color });
      deck.push({ id: `fact-${p.id}`, pid: p.id, type: 'fact', content: p.role, initials: null, color: 'bg-slate-800' });
    });
    setCards(shuffleArray(deck));
  };

  return (
    <div className="max-w-4xl mx-auto animate-in zoom-in">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-white">Знайди пару</h3>
        <p className="text-slate-400">Поєднайте ім'я політика з його посадою.</p>
        {solved.length === cards.length && cards.length > 0 && (
          <div className="mt-4 p-4 bg-emerald-900/30 border border-emerald-500/30 rounded-xl text-emerald-400 font-bold flex items-center justify-center gap-2">
            <Trophy size={20} /> Чудова пам'ять! Ви знайшли всі пари.
            <button onClick={restart} className="ml-4 underline hover:text-emerald-300">Грати знову</button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
        {cards.map(card => {
          const isFlipped = flipped.includes(card.id) || solved.includes(card.id);
          const isSolved = solved.includes(card.id);

          return (
            <button
              key={card.id}
              onClick={() => handleClick(card.id)}
              style={{
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
              }}
              className={`aspect-[3/4] rounded-xl p-1 flex flex-col items-center justify-center text-center transition-all duration-500 ${!isFlipped ? 'bg-gradient-to-br from-purple-700 to-indigo-800 border border-slate-600' : ''
                } ${isSolved ? 'opacity-50 scale-95' : 'hover:scale-[1.02]'}`}
            >
              {isFlipped ? (
                <div
                  style={{ transform: 'rotateY(180deg)' }}
                  className={`w-full h-full rounded-lg flex flex-col items-center justify-center border-2 ${isSolved ? 'border-emerald-500/50 bg-emerald-900/30' : 'border-slate-600 bg-slate-800'}`}
                >
                  {card.type === 'name' && (
                    <>
                      <div className={`w-10 h-10 rounded-full ${card.color} text-white flex items-center justify-center text-xs font-bold mb-2 ring-2 ring-slate-700`}>
                        {card.initials}
                      </div>
                      <span className="text-xs font-bold text-slate-200">{card.content}</span>
                    </>
                  )}
                  {card.type === 'fact' && (
                    <span className="text-xs font-medium text-slate-300 px-1">{card.content}</span>
                  )}
                </div>
              ) : (
                <div className="text-white/10">
                  <HelpCircle size={32} />
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  );
};

const App = () => {
  const [activeTab, setActiveTab] = useState('profiles');

  return (
    <div className="min-h-screen bg-slate-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black font-sans text-slate-100 pb-20">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50 shadow-lg">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-2 rounded-lg shadow-[0_0_10px_rgba(124,58,237,0.3)]">
              <BookOpen size={24} />
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-white">
              Політик<span className="text-purple-500">UA</span>
            </h1>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs font-medium bg-slate-800 px-3 py-1 rounded-full text-slate-400 border border-slate-700">
            <Info size={14} /> Інтерактивний аналіз
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">

        <div className="text-center mb-10 animate-in slide-in-from-top-4 duration-700">
          <h2 className="text-3xl font-bold mb-2 text-white bg-clip-text text-transparent bg-gradient-to-r from-purple-200 to-white">
            Українська політика в обличчях
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Вивчайте біографії ключових фігур, перевіряйте свої знання та дізнавайтеся цікаві факти через інтерактивні ігри.
          </p>
        </div>

        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="min-h-[400px]">
          {activeTab === 'profiles' && <ProfilesView />}
          {activeTab === 'quiz' && <QuizGame />}
          {activeTab === 'quotes' && <QuotesGame />}
          {activeTab === 'timeline' && <TimelineGame />}
          {activeTab === 'memory' && <MemoryGame />}
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/50 mt-auto py-8 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} ПолітикUA. Освітній проект.</p>
          <p className="mt-2 text-xs">Інформація представлена в ознайомчих цілях і має нейтральний характер.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;