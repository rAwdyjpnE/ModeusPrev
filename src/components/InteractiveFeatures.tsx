import React from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, Award, MessageSquare, WifiOff, Map, Sparkles, Zap, ArrowUpRight
} from 'lucide-react';

export default function InteractiveFeatures() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
      
      {/* Bento Item 1: Умное расписание (Large width cell) */}
      <motion.div
        whileHover={{ y: -6, transition: { duration: 0.2 } }}
        className="md:col-span-4 bg-white rounded-3xl p-7 sm:p-8 border border-blue-100/50 hover:border-[#0275FF]/40 shadow-[0_4px_20px_rgba(0,85,164,0.02)] hover:shadow-[0_12px_30px_rgba(0,85,164,0.06)] transition-all flex flex-col md:flex-row justify-between gap-6"
      >
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] uppercase font-bold text-[#0275FF] bg-blue-50 px-2.5 py-1 rounded-full">
                ГЛАВНАЯ ФИШКА
              </span>
              <span className="text-[10px] uppercase font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                СИНХРОННОСТЬ 100%
              </span>
            </div>
            <h3 className="font-display font-black text-xl sm:text-2xl text-slate-800 tracking-tight mb-3">
              Умное расписание на весь семестр
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed max-w-md">
              Цветные маркеры под датами автоматически классифицируют лекции, практики и лабораторные работы. Зеленый индикатор в реальном времени подсвечивает текущую или следующую пару.
            </p>
          </div>
          <div className="border-t border-slate-100 pt-4 mt-6 flex items-center justify-between text-xs text-[#0275FF] font-bold">
            <span className="flex items-center gap-1">Посмотреть в демонстраторе <Zap className="w-3.5 h-3.5 fill-[#0275FF]/10" /></span>
          </div>
        </div>

        {/* Decorative mini agenda block inside the bento cell */}
        <div className="w-full md:w-48 bg-slate-50 rounded-2xl p-4 border border-slate-100/80 flex flex-col justify-between shrink-0">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-bold text-slate-400 font-mono">ПН, 01 ИЮНЯ</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          </div>
          <div className="space-y-2">
            <div className="p-2 bg-white rounded-lg border border-slate-100 text-left">
              <span className="text-[9px] font-extrabold text-[#0275FF] block">08:30 - 10:00</span>
              <span className="text-[11px] font-bold text-slate-700 block truncate">АЯ-Elem · Лекция</span>
            </div>
            <div className="p-2 bg-[#0275FF]/5 rounded-lg border border-[#0275FF]/20 text-left">
              <span className="text-[9px] font-extrabold text-[#0275FF] block">10:15 - 11:45</span>
              <span className="text-[11px] font-bold text-slate-800 block truncate">Speaking Session</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bento Item 2: Успеваемость БРС (Compact cell) */}
      <motion.div
        whileHover={{ y: -6, transition: { duration: 0.2 } }}
        className="md:col-span-2 bg-white rounded-3xl p-7 border border-blue-100/50 hover:border-[#0275FF]/40 shadow-[0_4px_20px_rgba(0,85,164,0.02)] hover:shadow-[0_12px_30px_rgba(0,85,164,0.06)] transition-all flex flex-col justify-between"
      >
        <div>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
              <Award className="w-5.5 h-5.5" />
            </div>
            <span className="text-[9px] uppercase font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
              БРС Баллы
            </span>
          </div>
          <h3 className="font-display font-extrabold text-[16px] text-slate-800 tracking-tight mb-2">
            Контроль успеваемости
          </h3>
          <p className="text-slate-500 text-[12.5px] leading-relaxed">
            Отслеживайте свои баллы, модули, прогулы и посещаемость в один клик. Система автоматически рассчитывает средний балл за семестр.
          </p>
        </div>
        <div className="bg-slate-50 rounded-xl px-3 py-2 flex items-center justify-between text-xs mt-4 border border-slate-100">
          <span className="text-slate-400 font-medium">Мой средний балл:</span>
          <span className="font-bold text-[#0275FF]">80.6 (хорошо)</span>
        </div>
      </motion.div>

      {/* Bento Item 3: Оффлайн режим (Corporate Colored cell matching HTML style) */}
      <motion.div
        whileHover={{ y: -6, transition: { duration: 0.2 } }}
        className="md:col-span-3 bg-[#0275FF] text-white rounded-3xl p-7 hover:shadow-[0_12px_24px_rgba(0,85,164,0.25)] transition-all flex flex-col justify-between"
      >
        <div>
          <div className="flex justify-between items-start mb-5">
            <div className="p-2.5 bg-white/10 rounded-xl text-white">
              <WifiOff className="w-5.5 h-5.5" />
            </div>
            <span className="text-[9px] uppercase font-extrabold text-blue-100 bg-white/20 px-2.5 py-0.5 rounded-full">
              Офлайн доступ
            </span>
          </div>
          <h3 className="font-display font-black text-lg text-white tracking-tight mb-2">
            Оффлайн режим работы
          </h3>
          <p className="text-blue-100 text-[12.8px] leading-relaxed">
            Ваше расписание автоматически сохраняется на устройстве и остается полностью доступным даже при отсутствии стабильного интернета в подвалах или лифтах университета.
          </p>
        </div>
        <div className="mt-6 flex items-center justify-between text-xs font-bold text-white/90 border-t border-white/10 pt-3">
          <span>Работает без интернета</span>
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </motion.div>

      {/* Bento Item 4: Отзывы о преподавателях (Medium Width cell) */}
      <motion.div
        whileHover={{ y: -6, transition: { duration: 0.2 } }}
        className="md:col-span-3 bg-white rounded-3xl p-7 border border-blue-100/50 hover:border-[#0275FF]/40 shadow-[0_4px_20px_rgba(0,85,164,0.02)] hover:shadow-[0_12px_30px_rgba(0,85,164,0.06)] transition-all flex flex-col justify-between"
      >
        <div>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2.5 bg-sky-50 rounded-xl text-sky-600">
              <MessageSquare className="w-5.5 h-5.5" />
            </div>
            <span className="text-[9px] uppercase font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded">
              Мнения
            </span>
          </div>
          <h3 className="font-display font-extrabold text-[16px] text-slate-800 tracking-tight mb-2">
            Анонимные отзывы о преподавателях
          </h3>
          <p className="text-slate-500 text-[12.8px] leading-relaxed">
            Читайте обзоры студентов прошлых курсов. Узнайте об их лояльности, строгости на экзаменах, любви к посещаемости и полезности материала перед выбором преподавателя.
          </p>
        </div>
        <div className="flex gap-1.5 mt-4">
          <span className="text-[9px] font-bold px-2 py-1 bg-[#67E275]/10 text-[#277c2f] rounded">Объективно</span>
          <span className="text-[9px] font-bold px-2 py-1 bg-blue-50 text-blue-600 rounded">Полностью анонимно</span>
        </div>
      </motion.div>

      {/* Bento Item 5: Корпуса & Локации (Compact cell) */}
      <motion.div
        whileHover={{ y: -6, transition: { duration: 0.2 } }}
        className="md:col-span-2 bg-white rounded-3xl p-7 border border-blue-100/50 hover:border-[#0275FF]/40 shadow-[0_4px_20px_rgba(0,85,164,0.02)] hover:shadow-[0_12px_30px_rgba(0,85,164,0.06)] transition-all flex flex-col justify-between"
      >
        <div>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2.5 bg-amber-50 rounded-xl text-amber-600">
              <Map className="w-5.5 h-5.5" />
            </div>
            <span className="text-[9px] uppercase font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
              Навигация
            </span>
          </div>
          <h3 className="font-display font-extrabold text-[16px] text-slate-800 tracking-tight mb-2">
            Локации & Корпуса ТюмГУ
          </h3>
          <p className="text-slate-500 text-[12.5px] leading-relaxed">
            Все адреса полностью кликабельны. Кликните внутри расписания и приложение сразу построит кратчайший маршрут в Яндекс Картах с учетом всех корпусов.
          </p>
        </div>
        <div className="text-[10px] text-[#0275FF] font-extrabold mt-4">Интеграция с картами</div>
      </motion.div>

      {/* Bento Item 6: Кастомизация & VIP (Wider cell) */}
      <motion.div
        whileHover={{ y: -6, transition: { duration: 0.2 } }}
        className="md:col-span-4 bg-white rounded-3xl p-7 sm:p-8 border border-blue-100/50 hover:border-[#0275FF]/40 shadow-[0_4px_20px_rgba(0,85,164,0.02)] hover:shadow-[0_12px_30px_rgba(0,85,164,0.06)] transition-all flex flex-col md:flex-row justify-between gap-6"
      >
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-4">
              <span className="text-[10px] uppercase font-bold text-fuchsia-600 bg-fuchsia-50 px-2.5 py-1 rounded-full">
                ДЛЯ ФАНАТОВ
              </span>
              <span className="text-[9px] px-2 py-0.5 bg-amber-100 text-amber-700 font-bold rounded">SUPPORT</span>
            </div>
            <h3 className="font-display font-black text-xl text-slate-800 tracking-tight mb-3">
              Кастомизация & VIP статусы
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Выделитесь в анонимных отзывах и профиле с помощью уникальных декоративных анимированных рамок. Одобрите аватар в панели модерации, чтобы продемонстрировать свой статус.
            </p>
          </div>
          <div className="text-[11px] text-slate-400 font-medium">Рамки: Золото, Сакура, Кибер-Неон</div>
        </div>

        {/* Decorative dynamic frames mock */}
        <div className="flex items-center justify-center gap-4 bg-slate-50 rounded-2xl p-4 border border-slate-100/80 shrink-0">
          <div className="relative">
            <div className="w-14 h-14 rounded-full border-4 border-amber-400 ring-4 ring-amber-200 p-0.5 bg-slate-200">
              <div className="w-full h-full rounded-full bg-slate-400/85"></div>
            </div>
            <span className="absolute -bottom-1 -right-1 bg-amber-400 text-slate-900 text-[8px] px-1 font-bold rounded">Gold</span>
          </div>
          <div className="relative">
            <div className="w-14 h-14 rounded-full border-4 border-fuchsia-500 ring-4 ring-cyan-200 p-0.5 bg-slate-200">
              <div className="w-full h-full rounded-full bg-slate-400/85"></div>
            </div>
            <span className="absolute -bottom-1 -right-1 bg-fuchsia-500 text-white text-[8px] px-1 font-bold rounded">Neon</span>
          </div>
        </div>
      </motion.div>

    </div>
  );
}
