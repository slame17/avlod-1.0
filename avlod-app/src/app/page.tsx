import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white flex flex-col items-center p-6 md:p-12 overflow-hidden relative">
      {/* Мягкие фоновые свечения */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-900/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-blue-900/10 blur-[120px] rounded-full"></div>

      {/* Навигация */}
      <nav className="w-full max-w-7xl flex justify-between items-center z-10 mb-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg shadow-blue-500/20"></div>
          <div>
            <h1 className="font-bold text-xl tracking-tight">AvlodGram</h1>
            <p className="text-[10px] text-gray-500 uppercase tracking-[2px]">messenger</p>
          </div>
        </div>
        <div className="flex gap-4">
          <button className="px-5 py-2 rounded-full border border-white/5 bg-white/5 backdrop-blur-md text-sm hover:bg-white/10 transition">Создать аккаунт</button>
          <button className="px-6 py-2 rounded-full bg-blue-600 text-sm font-semibold hover:bg-blue-500 shadow-lg shadow-blue-600/30 transition">Войти</button>
        </div>
      </nav>

      {/* Основной контент */}
      <div className="w-full max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-16 z-10">
        <div className="max-w-2xl space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/5 bg-white/5 backdrop-blur-sm text-[12px] text-gray-400 mx-auto lg:mx-0">
             <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
             Защищённые чаты • быстрые сообщения • простой вход
          </div>
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none">
            AvlodGram
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed max-w-lg mx-auto lg:mx-0">
            Быстрый мессенджер для общения без лишнего шума: личные чаты, группы и удобная авторизация. 
            Сфокусируйся на разговоре.
          </p>
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 font-bold hover:scale-105 transition shadow-xl shadow-blue-600/20">
              Создать аккаунт
            </button>
            <button className="px-8 py-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 font-bold hover:bg-white/10 transition">
              Войти
            </button>
          </div>
          
          {/* Теги как на скрине */}
          <div className="flex gap-4 pt-4 justify-center lg:justify-start">
            {['Мгновенные сообщения', 'Тёмная тема', 'Минимализм'].map((tag) => (
              <span key={tag} className="text-[12px] text-gray-500 flex items-center gap-2">
                <span className="w-1 h-1 bg-gray-600 rounded-full"></span> {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Правая часть - Превью интерфейса чата */}
        <div className="relative w-full max-w-lg">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-[36px] blur opacity-20"></div>
          <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[32px] p-8 shadow-2xl">
             <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-full"></div>
                  <div>
                    <p className="font-bold text-sm text-white">AvlodGram</p>
                    <p className="text-[10px] text-green-400">online</p>
                  </div>
                </div>
                <div className="text-[10px] text-gray-500 bg-white/5 px-3 py-1 rounded-full uppercase tracking-widest">online</div>
             </div>
             
             <div className="space-y-6">
                <div className="bg-white/10 p-4 rounded-[20px] rounded-tl-none max-w-[85%] text-sm leading-relaxed border border-white/5">
                  Привет! Это AvlodGram 👋
                </div>
                <div className="bg-blue-600/20 p-4 rounded-[20px] rounded-tr-none ml-auto max-w-[85%] text-sm leading-relaxed border border-blue-500/30 text-blue-100 shadow-inner">
                  Ого, выглядит стильно 😎
                </div>
                <div className="bg-white/10 p-4 rounded-[20px] rounded-tl-none max-w-[85%] text-sm leading-relaxed border border-white/5">
                  Погнали общаться быстро.
                </div>
             </div>
             
             <div className="mt-8 pt-6 border-t border-white/5">
                <p className="text-[12px] text-gray-500 italic flex items-center gap-2">
                  печатает<span className="flex gap-1"><span className="w-1 h-1 bg-gray-600 rounded-full animate-bounce"></span><span className="w-1 h-1 bg-gray-600 rounded-full animate-bounce [animation-delay:0.2s]"></span><span className="w-1 h-1 bg-gray-600 rounded-full animate-bounce [animation-delay:0.4s]"></span></span>
                </p>
             </div>
          </div>
        </div>
      </div>

      <footer className="mt-auto py-8 text-[10px] text-gray-600 tracking-[4px] uppercase z-10">
        © 2026 AvlodGram
      </footer>
    </main>
  );
}