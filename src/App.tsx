import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Smartphone, Award, MessageSquare, Download, Check, HelpCircle, Heart, CupSoda,
  ChevronDown, ExternalLink, Shield, Zap, Sparkles, Star, Navigation, Compass,
  UserCheck, ShieldAlert
} from 'lucide-react';
import PhoneSimulator from './components/PhoneSimulator';
import InteractiveFeatures from './components/InteractiveFeatures';
import { VipProfile } from './types';

export default function App() {
  // Shared VIP config state. Toggling these immediately reflects on the PhoneSimulator!
  const [vip, setVip] = useState<VipProfile>({
    displayVip: true,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    frameId: 'Sakura',
    avatarModerationStatus: 'pending'
  });

  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Quick stats array
  const stats = [
    { value: '300+', label: 'Активных студентов ТюмГУ' },
    { value: '4.8 ★', label: 'Оценка студентов на отзывы' },
    { value: '0.3 сек', label: 'Быстрый запуск (с кэшированием)' },
    { value: '1.3.7', label: 'Стабильная текущая версия' }
  ];

  // Comparisons table
  const comparisons = [
    { feature: 'Офлайн просмотр пар', web: false, app: true },
    { feature: 'Быстрый автолог по токенам', web: false, app: true },
    { feature: 'Кастомизация профиля и аватара', web: false, app: true },
    { feature: 'Предупреждение наложений пар', web: false, app: true },
    { feature: 'Анонимный рейтинг преподавателей', web: false, app: true },
    { feature: 'Групповые списки с фаворитами', web: false, app: true },
  ];

  return (
    <div id="home_landing" className="min-h-screen bg-[#f8fafc] text-[#1e293b] font-sans subtle-grid antialiased">
      
      {/* Banner / Floating Header */}
      <header className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-blue-100/80 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Custom Brand Logo matching Bento template with rotating square inside */}
            <div className="w-11 h-11 bg-gradient-to-br from-[#0275FF] to-[#00ABEB] shadow-lg shadow-blue-500/30 rounded-[14px] flex items-center justify-center shrink-0">
              <div className="w-4.5 h-4.5 border-2 border-white rotate-45"></div>
            </div>
            <div>
              <div className="flex items-center gap-2"><span className="bg-[#0275FF] text-white text-xs font-black px-2 py-0.5 rounded-md">PRO</span><h1 className="font-display font-black text-xl tracking-tight text-slate-800 leading-none">Modeus Mobile</h1></div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold font-sans">UTMN Official Client</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#features" className="hover:text-[#0275FF] transition-colors">Функции</a>
            <a href="#simulator" className="hover:text-[#0275FF] transition-colors">Демонстратор</a>
            <a href="#comparison" className="hover:text-[#0275FF] transition-colors">Сравнение</a>
            <a href="#faq" className="hover:text-[#0275FF] transition-colors">Вопросы</a>
            <a href="#support" className="hover:text-[#0275FF] transition-colors">Поддержка</a>
          </nav>

          <div className="flex items-center gap-3.5">
            <a 
              href="https://rawdyjpne.github.io/ModeusMobilePWA/" 
              target="_blank" 
              rel="noreferrer"
              className="hidden lg:flex items-center gap-1 text-[#0275FF] hover:underline font-bold text-sm"
            >
              Веб PWA <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a 
              href="https://t.me/UTMN_Modeus_mobile/27" 
              className="bg-[#0275FF] hover:bg-[#00448a] text-white px-5 py-2 rounded-full text-xs font-bold transition-all shadow-md shadow-blue-100"
            >
              Скачать
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-16 md:pt-20 lg:pt-24 flex flex-col lg:flex-row items-center gap-12 relative overflow-hidden">
        
        {/* Background blobs for premium layout */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-100/20 blur-3xl rounded-full -z-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-16 w-80 h-80 bg-sky-200/20 blur-3xl rounded-full -z-10"></div>

        {/* Hero Text */}
        <div className="flex-1 space-y-6 text-center lg:text-left">
          <div className="inline-block bg-[#0275FF]/10 border border-[#0275FF]/20 rounded-full px-5 py-2 text-[13px] font-black text-[#0275FF] tracking-wide shadow-sm">
            ⚡️ Намного лучше обычного сайта Modeus UTMN
          </div>
          
          <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-[54px] lg:leading-[1.1] text-slate-800 tracking-tight">
            Modeus Mobile <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0275FF] to-[#009beb]">
              Модеус ТюмГУ
            </span> <br className="hidden lg:block"/> в кармане
          </h1>

          <p className="text-slate-500 text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 font-sans">
            Неофициальный клиент для студентов ТюмГУ. Забудьте о частой повторной авторизации и лагающих веб-страницах. Просматривайте пары офлайн в подвалах института без интернета!
          </p>

          {/* Action Links */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <a 
              href="https://rawdyjpne.github.io/ModeusMobilePWA/" 
              target="_blank" 
              rel="noreferrer"
              className="w-full sm:w-auto bg-gradient-to-r from-[#0275FF] to-[#008de4] text-white px-7 py-4 rounded-2xl font-bold hover:shadow-xl hover:shadow-blue-200/55 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              Запустить Web PWA <ExternalLink className="w-5 h-5 text-white" />
            </a>
            
            <a 
              href="https://t.me/UTMN_Modeus_mobile/27" 
              className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white px-7 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
            >
              Скачать Android APK <Download className="w-5 h-5 text-white" />
            </a>
          </div>

          <p className="text-xs text-slate-400 font-medium tracking-wide">
            * Web PWA идеально адаптирован под iOS/Android; APK файл подготовлен специально под Android девайсы.
          </p>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 border-t border-slate-100">
            {stats.map((st, idx) => (
              <div key={idx} className="text-center lg:text-left">
                <span className="block font-display font-black text-2xl text-[#0275FF] leading-none mb-1.5">{st.value}</span>
                <span className="block text-slate-400 text-xs font-bold leading-tight">{st.label}</span>
              </div>
            ))}
          </div>

        </div>

        {/* Visual Mock / Phone Frame side-by-side on desktop */}
        <div className="flex-1 w-full max-w-sm flex items-center justify-center relative">
          {/* Accent decoration behind */}
          <div className="absolute inset-0 bg-blue-500/5 rounded-full filter blur-3xl transform scale-110 -z-10"></div>
          
          <PhoneSimulator vip={vip} setVip={setVip} />
        </div>

      </section>

      {/* Main Features Display Grid Section */}
      <section id="features" className="bg-white border-t border-b border-blue-100/50 py-20 relative">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-[10px] uppercase font-mono font-black text-[#0275FF] tracking-widest bg-blue-50 px-3.5 py-1 rounded-full">
              ВОЗМОЖНОСТИ ПРИЛОЖЕНИЯ
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-800 leading-snug">
              Всё, о чём вы мечтали на официальном сайте ТюмГУ, но боялись попросить
            </h2>
            <p className="text-slate-500 text-base leading-relaxed">
              Мы создали набор инструментов, полностью оптимизирующий ежедневную рутину обучения. Забудьте о медленных загрузках, постоянных разлогиниваниях и непонятном интерфейсе. Modeus Mobile — это ваш надежный компаньон для учебы в ТюмГУ, работающий со скоростью мысли.
            </p>
          </div>

          <InteractiveFeatures />
        </div>
      </section>

      {/* Interactive Simulator Section with custom presets */}
      <section id="simulator" className="py-20 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6 lg:pr-6 text-center lg:text-left">
            <span className="text-[10px] uppercase font-mono font-black text-[#0275FF] tracking-widest bg-blue-50 px-3.5 py-1 rounded-full inline-block">
              ПОПРОБУЙТЕ ДЕМОНСТРАТОР
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-800 leading-snug">
              Интерактивный симулятор <br />прямо в браузере!
            </h2>
            <p className="text-slate-500 text-base leading-relaxed">
              Мы портировали ключевые элементы нашего Flutter-клиента прямо на этот сайт. Нажимайте на вкладки на мобильном макете справа, чтобы активировать разные страницы:
            </p>

            <ul className="space-y-4.5 text-left max-w-xl mx-auto lg:mx-0">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-50 text-[#0275FF] flex items-center justify-center text-xs font-bold grow-0 shrink-0 mt-0.5">1</div>
                <div>
                  <h4 className="font-bold text-[14px] text-slate-800 font-display">Карточки расписания</h4>
                  <p className="text-xs text-slate-500 mt-1">Кликните на карточку на вкладке «Расписание», чтобы открыть подробное окно с именами однокурсников и увидеть кликабельный адрес!</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-50 text-[#0275FF] flex items-center justify-center text-xs font-bold grow-0 shrink-0 mt-0.5">2</div>
                <div>
                  <h4 className="font-bold text-[14px] text-slate-800 font-display">Прогресс БРС по предметам</h4>
                  <p className="text-xs text-slate-500 mt-1">Оцените графический интерфейс успеваемости. Переключитесь на вкладку «Оценки» и кликните на предмет из списка.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-50 text-[#0275FF] flex items-center justify-center text-xs font-bold grow-0 shrink-0 mt-0.5">3</div>
                <div>
                  <h4 className="font-bold text-[14px] text-slate-800 font-display">Выбор учебных курсов</h4>
                  <p className="text-xs text-slate-500 mt-1">Перейдите на вкладку «Выбор», выберите кампанию («Майноры»), чтобы увидеть подробные остатки мест по группам в режиме реального времени!</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-50 text-[#0275FF] flex items-center justify-center text-xs font-bold grow-0 shrink-0 mt-0.5">4</div>
                <div>
                  <h4 className="font-bold text-[14px] text-slate-800 font-display">VIP Рамки & Аватарки</h4>
                  <p className="text-xs text-slate-500 mt-1">Поиграйте с настройками VIP в Профиле! Выберите рамку «Neon», «Gold» или «Sakura» и посмотрите, как преобразится аватар на симуляторе!</p>
                </div>
              </li>
            </ul>

            {/* Custom interactive dashboard on main page to control the phone config dynamically from desktop */}
            <div className="bg-white rounded-3xl p-5 border border-blue-100/50 text-left space-y-4 max-w-xl mx-auto lg:mx-0 shadow-sm">
              <span className="text-[10px] text-[#0275FF] font-bold tracking-widest block uppercase">Внешний пульт управления (VIP-Профиль)</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">ФРЕЙМ / РАМКА</label>
                  <select 
                    value={vip.frameId}
                    onChange={(e) => setVip(prev => ({ ...prev, frameId: e.target.value as any }))}
                    className="w-full text-xs p-2 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                  >
                    <option value="none">Без рамки</option>
                    <option value="Gold">Gold (Золотая рамка)</option>
                    <option value="Neon">Neon (Неоновая рамка)</option>
                    <option value="Sakura">Sakura (Цветущая сакура)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">ФОТО / АВАТАР URL</label>
                  <input 
                    type="text" 
                    value={vip.avatarUrl}
                    onChange={(e) => setVip(prev => ({ ...prev, avatarUrl: e.target.value }))}
                    className="w-full text-xs p-2 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                    placeholder="URL картинки..."
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Right column with the simulator centered */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <PhoneSimulator vip={vip} setVip={setVip} />
          </div>

        </div>
      </section>

      {/* Modeus Web VS Modeus Mobile Comparison Section */}
      <section id="comparison" className="bg-white py-20 border-t border-b border-blue-100/50">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <span className="text-[10px] font-bold text-[#0275FF] uppercase tracking-wider bg-blue-50 px-3 py-1 rounded">ХАРАКТЕРИСТИКИ</span>
            <h2 className="font-display font-black text-3xl text-slate-800 font-display">Сравнение систем</h2>
            <p className="text-slate-500 text-sm">Почему 93% опрошенных студентов ТюмГУ предпочитают наше мобильное решение официальному сайту.</p>
          </div>

          <div className="max-w-3xl mx-auto bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-100 font-display font-extrabold text-slate-700">
                  <th className="p-4 sm:p-5">Возможность / Функция</th>
                  <th className="p-4 sm:p-5 text-center">Официальный сайт</th>
                  <th className="p-4 sm:p-5 text-center text-[#0275FF]">Modeus Mobile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparisons.map((c, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="p-4 sm:p-5 font-medium text-slate-700">{c.feature}</td>
                    <td className="p-4 sm:p-5 text-center">
                      {c.web ? (
                        <Check className="w-5 h-5 text-emerald-500 mx-auto" />
                      ) : (
                        <span className="text-slate-400 font-mono text-center block">—</span>
                      )}
                    </td>
                    <td className="p-4 sm:p-5 text-center text-[#0275FF]">
                      {c.app ? (
                        <Check className="w-5 h-5 text-emerald-500 mx-auto" />
                      ) : (
                        <span className="text-slate-400 font-mono block">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-[#f8fafc]">
        <div className="max-w-4xl mx-auto px-6 space-y-12">
          
          <div className="text-center space-y-3">
            <span className="text-[10px] font-bold text-[#0275FF] uppercase tracking-wider bg-blue-50 px-3 py-1 rounded">ИЩЕШЬ ОТВЕТЫ?</span>
            <h2 className="font-display font-black text-3xl text-slate-800">Часто задаваемые вопросы</h2>
            <p className="text-slate-500 text-sm">Вся правда о приложении, безопасности ваших данных ТюмГУ и поддержке.</p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Это официальное приложение от ТюмГУ?",
                a: "Нет. Это полностью независимый проект, разработанный инициативными студентами ТюмГУ на добровольной основе для удобства всего университетского сообщества. Приложение не аффилировано с администрацией ТюмГУ или разработчиками официального сайта Modeus."
              },
              {
                q: "Безопасно ли авторизоваться под своим логином и паролем?",
                a: "Абсолютно. Процесс входа (авторизации) происходит непосредственно через официальный шлюз входа ТюмГУ (ADFS Single Sign-On). Приложение работает исключительно по токенам (digital keys), выдаваемым самой системой. Ваши пароли не передаются на сторонние сервера, не хранятся у разработчиков и находятся в полной безопасности."
              },
              {
                q: "Будет ли версия под iOS в App Store?",
                a: "В связи со сложностью публикации неофициальных клиентов в App Store, мы адаптировали веб-версию как полноценное PWA (Progressive Web App). Вы можете установить ее на свой экран 'Домой' прямо из Safari, и она будет работать как полноценное приложение."
              },
              {
                q: "Работает ли приложение без интернета?",
                a: "Да. Одно из важнейших преимуществ Modeus Mobile — надежное локальное кэширование. Последнее скачанное расписание уроков, оценки БРС и ваши фавориты сохраняются прямо на телефоне. Вы можете проверить, в каком кабинете пара, даже если внутри корпуса полностью пропал мобильный интернет."
              }
            ].map((item, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="bg-white rounded-2xl border border-blue-100/45 shadow-[0_4px_16px_rgba(0,85,164,0.01)]"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 flex justify-between items-center focus:outline-none"
                  >
                    <span className="font-display font-black text-sm sm:text-base text-slate-800">{item.q}</span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#0275FF]' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="p-5 pt-0 text-slate-500 text-xs sm:text-sm leading-relaxed border-t border-slate-50">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Support & Project Info Section */}
      <section id="support" className="bg-white py-20 border-t border-blue-100/40">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-10">
          
          <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto shadow-sm">
            <Heart className="w-8 h-8 fill-rose-500" />
          </div>

          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="font-display font-black text-3xl text-slate-800">Поддержите команду проекта</h2>
            <p className="text-slate-500 text-base leading-relaxed">
              Мобильный клиент Modeus Mobile развивается и обслуживается исключительно в свободное от учебы время. Каждая ваша транзакция помогает оплачивать сервера баз данных Supabase и мотивирует совершенствовать новые разделы в приложении!
            </p>
          </div>

          {/* Donation info card */}
          <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 max-w-lg mx-auto text-left gap-4 flex flex-col sm:flex-row items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <CupSoda className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-bold">СБЕРБАНК ДЛЯ ДОНАТОВ</span>
                <span className="font-mono font-bold text-slate-800 text-base block mt-0.5">2200 1545 2810 9746</span>
                <span className="text-xs text-slate-400 mt-0.5 block">Получатель: Алексей А.</span>
              </div>
            </div>
            
            <button 
              onClick={() => {
                navigator.clipboard.writeText('2200154528109746');
                alert('Реквизиты скопированы!');
              }}
              className="bg-[#0275FF] hover:bg-[#00448a] text-white font-bold text-xs px-5 py-3 rounded-xl transition-all"
            >
              Скопировать номер
            </button>
          </div>

          <div className="pt-4 border-t border-slate-55 flex flex-wrap gap-4 items-center justify-center text-sm text-slate-500 font-semibold">
            <span>🧙‍♂️ Ведущий разработчик: <strong>Алексей Артемов (@JasonVurhyz)</strong></span>
            <span className="hidden md:inline text-slate-300">|</span>
            <span>🎨 Дизайн UI/UX: <strong>Зимнев Иван (@Murcilton)</strong></span>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 text-sm">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0275FF] flex items-center justify-center text-white shrink-0">
              <div className="w-4.5 h-4.5 border-2 border-white rotate-45"></div>
            </div>
            <div>
              <span className="font-display font-black text-white text-base tracking-tight block">Modeus Mobile</span>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Неофициальное сообщество студентов UTMN</span>
            </div>
          </div>

          <div className="text-center md:text-right space-y-1">
            <p className="text-xs text-slate-400">
              © 2026 UTMN Modeus Mobile Unofficial Client.
            </p>
            <p className="text-[10px] text-slate-500 leading-tight">
              Все товарные знаки, названия учебных заведений и систем принадлежат их законным правообладателям. Разработчики не представляют университет ТюмГУ. Сделано с любовью для студентов ТюмГУ &bull; Неофициальный клиент &bull; 2026
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
