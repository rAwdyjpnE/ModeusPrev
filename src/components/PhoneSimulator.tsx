import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, Award, MessageSquare, User, Smartphone, Wifi, Battery, Signal, 
  MapPin, Loader2, ArrowLeft, Heart, Search, Check, AlertTriangle, Play, Square,
  Clock, CheckCircle, ChevronRight, ChevronLeft, UserCheck, Star, Sparkles, Sliders, ChevronDown,
  Pencil, Shield, Moon, Cloud, LogOut, Bell
} from 'lucide-react';
import { mockEvents, mockCourses, mockTeachers, mockSearchStudents } from '../data';
import { MockEvent, MockCourse, MockTeacher, VipProfile } from '../types';

interface PhoneSimulatorProps {
  vip: VipProfile;
  setVip: React.Dispatch<React.SetStateAction<VipProfile>>;
}

export default function PhoneSimulator({ vip, setVip }: PhoneSimulatorProps) {
  // Mobile active tab: 0 (Schedule), 1 (Grades), 2 (Electives), 3 (Reviews), 4 (Profile)
  const [activeTab, setActiveTab] = useState<number>(0);
  const [isEditingProfile, setIsEditingProfile] = useState<boolean>(false);
  const [profileName, setProfileName] = useState<string>('Артемов Алексей Сергеевич');
  const [profileMajor, setProfileMajor] = useState<string>('09.03.02 Информационные системы и технологии');
  const [darkModeActive, setDarkModeActive] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<string>('25.09.2025'); // Вс
  const [selectedEvent, setSelectedEvent] = useState<MockEvent | null>(null);

  // Search students and friends states
  const [searchStudentsActive, setSearchStudentsActive] = useState<boolean>(false);
  const [studentSearchInput, setStudentSearchInput] = useState<string>('');
  const [studentsList, setStudentsList] = useState<any[]>(mockSearchStudents);
  
  // Custom expandable blocks in "Информация о паре"
  const [studentsExpanded, setStudentsExpanded] = useState<boolean>(true);
  const [notesExpanded, setNotesExpanded] = useState<boolean>(true);
  const [studentInGroupSearch, setStudentInGroupSearch] = useState<string>('');
  const [groupListPage, setGroupListPage] = useState<number>(1);
  const [eventNotes, setEventNotes] = useState<Record<string, string>>({
    e1: 'Подготовиться к тесту, повторить времена Лексики 4.',
    e2: 'Написать диалог для разговорной сессии на тему "Работа мечты".'
  });
  const [saveNoteSuccess, setSaveNoteSuccess] = useState<boolean>(false);
  const [isCalendarExpanded, setIsCalendarExpanded] = useState<boolean>(false);
  
  // Electives sub-states
  const [selectedCampaign, setSelectedCampaign] = useState<string | null>(null);
  const [enrolledGroups, setEnrolledGroups] = useState<Record<string, string>>({});
  const [selectedElectiveGroup, setSelectedElectiveGroup] = useState<any | null>(null);

  // Grades states
  const [selectedCourse, setSelectedCourse] = useState<MockCourse | null>(null);
  const [selectedSemester, setSelectedSemester] = useState<string>('Весенний семестр 2026 (09.02.2026-05.07.2026)');

  // Reviews states
  const [searchTeacherQuery, setSearchTeacherQuery] = useState<string>('');
  const [selectedTeacher, setSelectedTeacher] = useState<MockTeacher | null>(null);
  const [isReviewSheetOpen, setIsReviewSheetOpen] = useState<boolean>(false);
  const [newRating, setNewRating] = useState<number>(5);
  const [newComment, setNewComment] = useState<string>('');
  const [votedTags, setVotedTags] = useState<string[]>([]);

  // Simulation time
  const [simTime, setSimTime] = useState<string>('09:41');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hh = now.getHours().toString().padStart(2, '0');
      const mm = now.getMinutes().toString().padStart(2, '0');
      setSimTime(`${hh}:${mm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const toggleFriend = (id: string) => {
    setStudentsList(prev => prev.map(s => s.id === id ? { ...s, isFriend: !s.isFriend } : s));
  };

  // Helper date lists & calculations
  const getDayFromDate = (dateStr: string) => {
    const parts = dateStr.split('.');
    return parseInt(parts[0], 10);
  };

  const handlePrevWeek = () => {
    setSelectedDate('19.09.2025');
  };

  const handleNextWeek = () => {
    setSelectedDate('25.09.2025');
  };

  const getWeekRangeString = (dateStr: string) => {
    return '19.09 – 25.09';
  };

  const getWeekDays = (dateStr: string) => {
    const dayLabels = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
    const list = [];
    for (let d = 19; d <= 25; d++) {
      const labelIndex = d - 19;
      const padded = d.toString();
      
      let dots: string[] = [];
      if (d === 19 || d === 20 || d === 21) {
        dots = ['bg-emerald-400', 'bg-[#477AFA]'];
      } else if (d === 23) {
        dots = ['bg-[#FCB231]'];
      } else if (d === 25) {
        dots = ['bg-[#FCB231]', 'bg-[#477AFA]', 'bg-emerald-400'];
      }
      
      list.push({
        label: dayLabels[labelIndex],
        day: padded,
        key: `${padded}.09.2025`,
        dots: dots
      });
    }
    return list;
  };

  const getDateLabelEnglish = (dateStr: string) => {
    const parts = dateStr.split('.');
    const day = parseInt(parts[0], 10);
    const dayLabels: Record<number, string> = {
      19: 'Monday, 19 Sept, 2025',
      20: 'Tuesday, 20 Sept, 2025',
      21: 'Wednesday, 21 Sept, 2025',
      22: 'Thursday, 22 Sept, 2025',
      23: 'Friday, 23 Sept, 2025',
      24: 'Saturday, 24 Sept, 2025',
      25: 'Sunday, 25 Sept, 2025'
    };
    return dayLabels[day] || `Sunday, ${day} Sept, 2025`;
  };

  const getFilteredEvents = () => {
    const parts = selectedDate.split('.');
    const day = parseInt(parts[0], 10);
    if (day === 19 || day === 20) {
      return mockEvents.filter(e => e.id === 'e1' || e.id === 'e2');
    }
    if (day === 21) {
      return mockEvents.filter(e => e.id === 'e4');
    }
    if (day === 23) {
      return mockEvents.filter(e => e.id === 'e5');
    }
    if (day === 24) {
      return mockEvents.filter(e => e.id === 'e6');
    }
    if (day === 25) {
      return mockEvents.filter(e => e.id === 'e1' || e.id === 'e2' || e.id === 'e3');
    }
    return [];
  };

  const getFrameStyle = (frame: string) => {
    switch (frame) {
      case 'Gold':
        return 'border-4 border-amber-400 ring-4 ring-amber-300 ring-offset-1 p-0.5 animate-pulse';
      case 'Neon':
        return 'border-4 border-fuchsia-500 ring-4 ring-cyan-400 ring-offset-1 p-0.5 shadow-[0_0_15px_rgba(244,63,94,0.7)]';
      case 'Sakura':
        return 'border-4 border-pink-400 ring-4 ring-rose-200 ring-offset-1 p-0.5 shadow-[0_0_12px_rgba(244,143,177,0.6)]';
      default:
        return 'border-2 border-slate-300';
    }
  };

  const getBorderColor = (typeId: string) => {
    switch (typeId) {
      case 'LECT':
        return '#67E275';
      case 'SEMI':
        return '#B2E6FE';
      case 'LAB':
        return '#FCB231';
      default:
        return '#8F9098';
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-[340px] aspect-[9/18] rounded-[48px] bg-slate-900 p-3 shadow-2xl border-4 border-slate-800 ring-12 ring-slate-950/20 select-none">
      {/* Speaker Bar & Camera Hole */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 w-32 h-5 bg-slate-950 rounded-2xl flex items-center justify-between px-4 z-40">
        <div className="w-12 h-1 bg-slate-800 rounded-full"></div>
        <div className="w-2 h-2 bg-slate-900 rounded-full border border-slate-800"></div>
      </div>

      {/* Screen Frame */}
      <div className="w-full h-full rounded-[38px] bg-slate-50 overflow-hidden relative flex flex-col font-sans text-slate-800">
        
        {/* Status Bar */}
        <div className="bg-[#0275FF] text-white pt-6 pb-2 px-6 flex items-center justify-between text-xs font-semibold z-30 shrink-0">
          <span>{simTime}</span>
          <div className="flex items-center gap-1.5">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4" />
          </div>
        </div>

        {/* Content Panel */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden relative bg-slate-50">
          
          {/* TAB 0: SCHEDULE */}
          {activeTab === 0 && (
            <div className="flex flex-col h-full bg-[#f8fafc]">
              {selectedEvent ? (
                /* SCREEN 1: FULL PAIR VIEW ("Информация о паре") */
                <div className="flex flex-col h-full bg-slate-50 relative pb-20">
                  {/* Top Bar Navigation */}
                  <div className="bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between sticky top-0 z-10 shadow-xs">
                    <button 
                      onClick={() => setSelectedEvent(null)}
                      className="text-slate-600 hover:text-[#0275FF] flex items-center justify-center p-1 rounded-full hover:bg-slate-100 transition-colors"
                      id="back_to_schedule"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <span className="font-sans font-black text-[13.5px] text-slate-800 flex-1 text-center pr-6 uppercase tracking-wider">Информация о паре</span>
                  </div>

                  {/* Header Event Details */}
                  <div className="bg-white px-5 py-4 border-b border-slate-100 shrink-0 shadow-3xs flex flex-col justify-start text-left">
                    <h2 className="font-sans font-[900] text-[19px] text-slate-800 leading-tight tracking-tight">
                      {selectedEvent.courseName}
                    </h2>
                    <p className="text-slate-500 font-sans font-semibold text-[13px] mt-1.5 leading-snug">
                      {selectedEvent.name}
                    </p>
                  </div>

                  {/* Accordion and Card Container */}
                  <div className="p-4 flex-1 overflow-y-auto space-y-3.5 scrollbar-thin">
                    
                    {/* Card: Преподаватели */}
                    <div 
                      onClick={() => {
                        const matchedTeach = mockTeachers.find(t => 
                          t.fullName.toLowerCase().includes(selectedEvent.teacherName.toLowerCase())
                        ) || mockTeachers[0];
                        setSelectedTeacher(matchedTeach);
                        setActiveTab(3); // Jump to Reviews
                        setSelectedEvent(null);
                      }}
                      className="bg-white rounded-[20px] p-4 border border-slate-100/90 shadow-2xs hover:border-slate-200 cursor-pointer transition-all active:scale-[0.99] text-left flex justify-between items-center"
                    >
                      <div className="min-w-0 flex-1 pr-2">
                        <span className="text-[10px] text-slate-400 font-extrabold tracking-widest block uppercase mb-1">
                          Преподаватели
                        </span>
                        <span className="text-xs font-bold text-slate-700 hover:text-[#0275FF] transition-colors leading-snug break-words block">
                          {selectedEvent.teacherName}
                        </span>
                      </div>
                      <div className="bg-slate-50 p-2 rounded-full text-slate-800 shrink-0 border border-slate-100/40">
                        <span className="text-lg">🎓</span>
                      </div>
                    </div>

                    {/* Card: Место и время */}
                    <div 
                      className="bg-white rounded-[20px] p-4 border border-slate-100/90 shadow-2xs space-y-3 border-l-4 text-left transition-all" 
                      style={{ borderLeftColor: getBorderColor(selectedEvent.typeId) }}
                    >
                      <div className="flex items-center gap-2 border-b border-slate-50 pb-2">
                        <MapPin className="w-4 h-4 text-[#FCB231] shrink-0" />
                        <span className="font-sans font-black text-[12.5px] uppercase tracking-wider text-slate-700">Место и время</span>
                      </div>

                      <div className="space-y-2.5 text-[11.5px] text-slate-500 font-sans leading-tight">
                        <div>
                          <span className="font-semibold block text-slate-600">
                            {selectedEvent.buildingName} | ФЭИ | <span className="text-[#477AFA] font-bold underline cursor-pointer hover:text-blue-700">ул. Ленина, 16</span>
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-slate-400">
                          <div>
                            <span>Аудитория {selectedEvent.roomName}</span>
                          </div>
                          <div>
                            <span>Вместимость 42/42</span>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-slate-50 space-y-1 text-slate-500">
                          <div>
                            <span className="font-medium">Начало : 20.10.2025 <span className="text-emerald-500 font-bold font-mono bg-emerald-50 px-1 py-0.5 rounded text-[10px]">{selectedEvent.start}</span></span>
                          </div>
                          <div>
                            <span className="font-medium">Завершение 20.10.2025 <span className="text-slate-600 font-bold font-mono bg-slate-100 px-1 py-0.5 rounded text-[10px]">{selectedEvent.end}</span></span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Collapsible Card: Обучающиеся */}
                    <div className="bg-white rounded-[20px] border border-slate-100/90 overflow-hidden shadow-2xs flex flex-col">
                      <button 
                        onClick={() => setStudentsExpanded(!studentsExpanded)}
                        className="w-full flex justify-between items-center p-4 text-left border-b border-slate-50 hover:bg-slate-50/50 transition-all font-sans"
                      >
                        <div className="flex items-center gap-2 text-slate-700">
                          <span className="text-base">👥</span>
                          <span className="font-sans font-black text-[12.5px] uppercase tracking-wider text-slate-700">Обучающиеся ({studentsList.length})</span>
                        </div>
                        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${studentsExpanded ? 'rotate-180 text-[#0275FF]' : ''}`} />
                      </button>

                      {studentsExpanded && (() => {
                        const filtered = studentsList.filter(s => 
                          s.fullName.toLowerCase().includes(studentInGroupSearch.toLowerCase())
                        );
                        
                        const groupPageSize = 5;
                        const totalGroupPages = Math.ceil(filtered.length / groupPageSize) || 1;
                        const currentPage = Math.min(groupListPage, totalGroupPages);
                        const startIdx = (currentPage - 1) * groupPageSize;
                        const paginatedList = filtered.slice(startIdx, startIdx + groupPageSize);
                        const hasSearch = studentInGroupSearch.trim().length > 0;

                        return (
                          <div className="p-3.5 space-y-3.5 flex flex-col text-left">
                            {/* Search box and pagination controls */}
                            <div className="flex gap-2 items-center justify-between">
                              <div className="relative flex-1 flex items-center bg-slate-50 border border-slate-100/70 rounded-[12px] px-2.5 py-1.5 text-slate-600">
                                <Search className="w-3.5 h-3.5 text-slate-400 mr-1.5 shrink-0" />
                                <input 
                                  type="text"
                                  placeholder="Поиск..."
                                  value={studentInGroupSearch}
                                  onChange={(e) => {
                                    setStudentInGroupSearch(e.target.value);
                                    setGroupListPage(1);
                                  }}
                                  className="w-full text-[10.5px] outline-none bg-transparent placeholder-slate-400 font-sans text-slate-800"
                                />
                              </div>

                              <div className="flex items-center bg-white rounded-[12px] border border-slate-100 px-1 py-0.5 shrink-0 shadow-3xs">
                                <button 
                                  onClick={() => setGroupListPage(p => Math.max(1, p - 1))}
                                  disabled={currentPage <= 1}
                                  className="p-1 hover:bg-slate-50 rounded text-slate-700 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                                >
                                  <ChevronLeft className="w-3.5 h-3.5" />
                                </button>
                                <div className="flex items-center gap-1 px-1.5 text-[10px] font-sans font-black text-slate-500">
                                  <span>{currentPage}</span>
                                  <span className="text-slate-300 font-light">|</span>
                                  <span>{totalGroupPages}</span>
                                </div>
                                <button 
                                  onClick={() => setGroupListPage(p => Math.min(totalGroupPages, p + 1))}
                                  disabled={currentPage >= totalGroupPages}
                                  className="p-1 hover:bg-slate-50 rounded text-slate-700 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                                >
                                  <ChevronRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            {/* List of members with category groupings matching Screenshot #1! */}
                            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-0.5">
                              {paginatedList.length === 0 ? (
                                <p className="text-[11px] text-slate-400 text-center py-4 font-sans font-semibold">Ничего не найдено</p>
                              ) : (() => {
                                const friends = paginatedList.filter(s => s.isFriend);
                                const normalStudents = paginatedList.filter(s => !s.isFriend);

                                const renderStudentRow = (stud: any) => (
                                  <div key={stud.id} className="flex items-center justify-between py-1.5 border-b border-slate-50 last:border-0 hover:bg-slate-50/50 rounded-lg px-1 transition-all">
                                    <div className="flex gap-2.5 items-center min-w-0 pr-1 flex-1">
                                      <div className={`w-8.5 h-8.5 rounded-full flex items-center justify-center font-bold text-[11px] shrink-0 border border-slate-100 relative ${stud.avatarColor || 'bg-slate-100 text-slate-600'}`}>
                                        {stud.fullName[0]}
                                        {stud.isTeamLead && (
                                          <span className="absolute -top-1.5 -right-1 text-[9.5px]">👑</span>
                                        )}
                                        {stud.isVip && (
                                          <span className="absolute -bottom-1 -right-1 text-[7px] bg-amber-400 text-slate-900 border border-white rounded px-0.5 font-black">V</span>
                                        )}
                                      </div>

                                      <div className="min-w-0 flex-1">
                                        <span className="text-[11px] font-bold text-slate-700 block truncate leading-none">
                                          {stud.fullName}
                                        </span>
                                        <span className="text-[9.5px] text-slate-400 font-sans block truncate mt-1 leading-snug">
                                          {stud.major}
                                        </span>
                                      </div>
                                    </div>

                                    <div className="flex items-center gap-1.5 shrink-0 pl-1">
                                      <span className="text-[9.5px] font-bold text-slate-400 font-mono">
                                        {stud.number || '№ 5'}
                                      </span>
                                      
                                    </div>
                                  </div>
                                );

                                if (hasSearch) {
                                  return paginatedList.map(renderStudentRow);
                                }

                                return (
                                  <div className="space-y-4">
                                    {friends.length > 0 && (
                                      <div className="space-y-2">
                                        <span className="text-[9px] text-[#9D9C9E] font-black uppercase tracking-widest pl-0.5 block">⭐ Друзья</span>
                                        <div className="space-y-2">
                                          {friends.map(renderStudentRow)}
                                        </div>
                                      </div>
                                    )}

                                    {normalStudents.length > 0 && (
                                      <div className="space-y-2 pt-2 border-t border-slate-50/50">
                                        <span className="text-[9px] text-[#9D9C9E] font-black uppercase tracking-widest pl-0.5 block">👥 Студенты</span>
                                        <div className="space-y-2">
                                          {normalStudents.map(renderStudentRow)}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                );
                              })()}
                            </div>
                          </div>
                        );
                      })()}
                    </div>

                    {/* Collapsible Card: Заметки */}
                    <div className="bg-white rounded-[20px] border border-slate-100/90 overflow-hidden shadow-2xs flex flex-col text-left">
                      <button 
                        onClick={() => setNotesExpanded(!notesExpanded)}
                        className="w-full flex justify-between items-center p-4 text-left border-b border-slate-50 hover:bg-slate-50/50 transition-all font-sans"
                      >
                        <div className="flex items-center gap-2 text-slate-700">
                          <span className="text-base text-emerald-500">📝</span>
                          <span className="font-sans font-black text-[12.5px] uppercase tracking-wider text-slate-700">Заметки</span>
                        </div>
                        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${notesExpanded ? 'rotate-180 text-emerald-500' : ''}`} />
                      </button>

                      {notesExpanded && (
                        <div className="p-4 space-y-3.5">
                          <span className="text-[10px] text-slate-400 font-extrabold tracking-widest block uppercase mb-1">Ваши заметки по паре</span>
                          <div className="relative">
                            <textarea 
                              rows={3}
                              placeholder="Расскажи о своих планах..."
                              value={eventNotes[selectedEvent.id] || ''}
                              onChange={(e) => {
                                const val = e.target.value;
                                setEventNotes(prev => ({ ...prev, [selectedEvent.id]: val }));
                              }}
                              className="w-full text-[11.5px] p-3 pb-8 bg-slate-50 border border-slate-200/70 rounded-[14px] outline-none focus:border-emerald-400 font-sans leading-relaxed text-slate-700"
                            />
                            <button 
                              onClick={() => {
                                setSaveNoteSuccess(true);
                                setTimeout(() => setSaveNoteSuccess(false), 2000);
                              }}
                              className="absolute bottom-2.5 right-2.5 w-7 h-7 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center shadow transition-all active:scale-90 hover:scale-[1.03] cursor-pointer"
                              title="Сохранить заметку"
                            >
                              <Check className="w-4 h-4 text-white" />
                            </button>
                          </div>

                          <AnimatePresence>
                            {saveNoteSuccess && (
                              <motion.div 
                                initial={{ opacity: 0, y: -4, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                className="bg-emerald-50 text-emerald-600 border border-emerald-100/50 p-2.5 rounded-[12px] text-center text-[10.5px] font-bold font-sans flex items-center justify-center gap-1.5 shadow-3xs"
                              >
                                <span>🟢</span>
                                <span>Изменения успешно сохранены!</span>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          {eventNotes[selectedEvent.id] && (
                            <div className="bg-amber-50/60 border border-amber-100/60 p-3.5 rounded-[14px] text-[11px] text-amber-950 font-serif leading-relaxed italic relative shadow-3xs">
                              <span className="absolute -top-1 -left-1 text-base opacity-40">“</span>
                              <div className="pl-1.5">{eventNotes[selectedEvent.id]}</div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                  </div>
                </div>
              ) : searchStudentsActive ? (
                /* SCREEN 2: HIGH FIDELITY STUDENTS DIRECT SEARCH LIST */
                <div className="flex flex-col h-full bg-slate-50 pb-20">
                  <div className="bg-white px-4 pb-3 pt-4 shrink-0 shadow-sm border-b border-slate-100 z-10">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => {
                          setSearchStudentsActive(false);
                          setStudentSearchInput('');
                        }}
                        className="text-slate-500 hover:text-slate-800 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
                      >
                        <ArrowLeft className="w-5 h-5" />
                      </button>
                      <div className="relative flex-1 flex items-center bg-slate-100 rounded-full px-3 py-2 text-slate-700">
                        <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                        <input
                          type="text"
                          placeholder="Поиск студентов..."
                          value={studentSearchInput}
                          onChange={(e) => setStudentSearchInput(e.target.value)}
                          className="w-full text-xs outline-none bg-transparent placeholder-slate-400 font-sans text-slate-800"
                          autoFocus
                        />
                      </div>
                    </div>
                  </div>

                  {/* Results list */}
                  <div className="p-3.5 space-y-3 overflow-y-auto flex-1 text-left">
                    <span className="text-[9px] text-slate-400 font-extrabold tracking-widest block uppercase px-1 mb-1">
                      НАЙДЕНО ПО ЗАПРОСУ ({studentsList.filter(s => s.fullName.toLowerCase().includes(studentSearchInput.toLowerCase())).length})
                    </span>

                    <div className="space-y-3">
                      {studentsList
                        .filter(s => s.fullName.toLowerCase().includes(studentSearchInput.toLowerCase()))
                        .map((stud) => {
                          const isFr = stud.isFriend;
                          return (
                            <motion.div 
                              key={stud.id}
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="bg-white rounded-[20px] border border-slate-100 shadow-xs overflow-hidden flex transition-all hover:shadow-xs"
                            >
                              {/* Avatar and Info Block */}
                              <div className="p-3.5 flex-1 min-w-0 flex gap-3 text-left">
                                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-extrabold text-[11.5px] shrink-0 border border-slate-100 relative ${stud.avatarColor || 'bg-slate-100 text-slate-600'}`}>
                                  {stud.fullName[0]}
                                  {stud.isTeamLead && <span className="absolute -top-1 -right-1 text-[10px]">👑</span>}
                                </div>

                                <div className="min-w-0 flex-1">
                                  <h4 className="font-bold text-[12px] text-slate-800 leading-tight block truncate font-sans">
                                    {stud.fullName}
                                  </h4>
                                  <p className="text-[9px] text-slate-400 font-medium leading-tight mt-0.5 font-sans">
                                    {stud.year} · {stud.studyForm}
                                  </p>
                                  <p className="text-[9px] text-[#0275FF] font-medium leading-snug mt-1 font-sans truncate">
                                    {stud.major}
                                  </p>
                                </div>
                              </div>

                              {/* Swipe hint */}
                              <div className="flex items-center justify-center pr-4">
                                <span className="text-[8px] text-slate-300 font-bold uppercase tracking-wider flex items-center gap-1">
                                  <ChevronLeft className="w-3 h-3 text-slate-300" />
                                  Свайп
                                </span>
                              </div>
                            </motion.div>
                          );
                        })
                      }
                    </div>
                  </div>
                </div>
              ) : (
                /* SCREEN 3: STANDARD HIGH FIDELITY UPGRADED CALENDAR VIEW */
                <div className="flex flex-col h-full bg-white select-none">
                  {/* Clean White Floating Header Navigation */}
                  <div className="px-4.5 pt-4 pb-2 bg-white shrink-0">
                    <div className="flex items-center justify-between bg-white border border-slate-200 shadow-xs rounded-full py-2 px-3.5">
                      {/* Left Chevron Week Navigation button */}
                      <button 
                        onClick={handlePrevWeek}
                        className="p-1.5 hover:bg-slate-50 text-slate-800 hover:text-[#0275FF] active:scale-95 rounded-full transition-all flex items-center justify-center shrink-0"
                        title="Предыдущая неделя"
                      >
                        <ChevronLeft className="w-5 h-5 stroke-[2.7]" />
                      </button>

                      {/* Dynamic week range display */}
                      <span className="text-[12px] font-sans font-black text-slate-800 tracking-tight">
                        {getWeekRangeString(selectedDate)}
                      </span>

                      {/* Right controls: chevron + separator + search glass */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button 
                          onClick={handleNextWeek}
                          className="p-1.5 hover:bg-slate-50 text-slate-800 hover:text-[#0275FF] active:scale-95 rounded-full transition-all flex items-center justify-center"
                          title="Следующая неделя"
                        >
                          <ChevronRight className="w-5 h-5 stroke-[2.7]" />
                        </button>

                        <span className="w-px h-5 bg-slate-200 block mx-1"></span>

                        <button
                          onClick={() => setSearchStudentsActive(true)}
                          className="p-1.5 hover:bg-slate-50 text-slate-800 hover:text-[#0275FF] active:scale-95 rounded-full transition-all flex items-center justify-center"
                          title="Поиск однокурсников"
                        >
                          <Search className="w-4.5 h-4.5 stroke-[2.7]" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Expandable/Collapsible Calendar Segment */}
                  <div className="px-5 pb-4.5 pt-2 shrink-0 bg-white transition-all duration-300">
                    {isCalendarExpanded ? (
                      /* MONTHLY CALENDAR GRID */
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="space-y-3"
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-display font-black text-rose-500 text-sm">
                            Июнь 2026 г.
                          </span>
                          <span className="text-[9.5px] bg-[#0275FF]/10 text-[#0275FF] px-2.5 py-0.5 rounded-full font-extrabold tracking-wider uppercase">
                            НЕД. 23 - 27
                          </span>
                        </div>

                        {/* Days Abbreviations Row */}
                        <div className="grid grid-cols-7 text-center text-[10px] font-black uppercase text-slate-400 tracking-wider">
                          <span>ПН</span>
                          <span>ВТ</span>
                           <span>СР</span>
                          <span>ЧТ</span>
                          <span>ПТ</span>
                          <span>СБ</span>
                          <span>ВС</span>
                        </div>

                        {/* 30 Days Grid for June 2026 */}
                        <div className="grid grid-cols-7 gap-y-2.5 justify-items-center">
                          {Array.from({ length: 30 }, (_, i) => {
                            const dayNum = i + 1;
                            const padded = dayNum.toString().padStart(2, '0');
                            const dayKey = `${padded}.06.2026`;
                            const isSelected = selectedDate === dayKey;
                            
                            let dots: string[] = [];
                            if (dayNum === 1 || dayNum === 2) dots = ['bg-emerald-400', 'bg-[#477AFA]'];
                            else if (dayNum === 3) dots = ['bg-[#477AFA]', 'bg-[#FCB231]'];
                            else if (dayNum === 5) dots = ['bg-[#FCB231]'];
                            else if (dayNum === 6) dots = ['bg-emerald-400'];

                            return (
                              <button
                                key={dayNum}
                                onClick={() => {
                                  setSelectedDate(dayKey);
                                }}
                                className={`w-9 h-9 rounded-full flex flex-col items-center justify-center transition-all ${
                                  isSelected 
                                    ? 'bg-[#0275FF] text-white font-black shadow-md shadow-blue-500/10 scale-105' 
                                    : 'hover:bg-slate-50 text-slate-700 font-bold'
                                }`}
                              >
                                <span className="text-[12px] leading-none mb-0.5">{dayNum}</span>
                                <div className="flex gap-0.5 justify-center h-0.5">
                                  {dots.map((dot, index) => (
                                    <span key={index} className={`w-1 h-1 rounded-full ${isSelected ? 'bg-white' : dot}`}></span>
                                  ))}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    ) : (
                      /* STANDARD WEEK DAY SLIDER (White background cards) */
                      <div className="grid grid-cols-7 gap-1.5 justify-items-center">
                        {getWeekDays(selectedDate).map((date) => {
                          const isSelected = selectedDate === date.key;
                          return (
                            <button
                              key={date.key}
                              onClick={() => setSelectedDate(date.key)}
                              className={`transition-all duration-300 flex flex-col items-center justify-between rounded-2xl ${
                                isSelected 
                                  ? 'bg-[#0275FF] text-white w-12 h-16.5 py-2.5 shadow-md shadow-blue-500/20 scale-102 font-sans' 
                                  : 'bg-white hover:bg-slate-50 text-slate-700 w-12 h-15.5 py-2 border border-slate-100 shadow-xs font-sans'
                              }`}
                            >
                              <span className={`text-[9.5px] font-extrabold uppercase tracking-tight ${isSelected ? 'text-white/85' : 'text-slate-400'}`}>
                                {date.label}
                              </span>
                              <span className="text-xs font-black mt-0.5 leading-none">
                                {date.day}
                              </span>
                              <div className="flex gap-0.5 justify-center mt-1 h-1">
                                {date.dots && date.dots.map((dotColor, idx) => (
                                  <span key={idx} className={`w-1 h-1 rounded-full ${isSelected ? 'bg-white' : dotColor}`}></span>
                                ))}
                                {(!date.dots || date.dots.length === 0) && (
                                  <span className="w-1 h-1 rounded-full bg-transparent"></span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Premium Charcoal Selected Date Accordion Band */}
                  <button 
                    onClick={() => setIsCalendarExpanded(!isCalendarExpanded)}
                    className="w-full bg-[#343434] hover:bg-[#3d3d3d] transition-colors py-3 px-[18px] flex items-center justify-between text-white shrink-0 shadow-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
                      <span className="font-sans text-[11px] font-black uppercase tracking-widest text-[#ececec]">
                        {getDateLabelEnglish(selectedDate)}
                      </span>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-white/90 transition-transform duration-300 ${isCalendarExpanded ? 'rotate-180 text-emerald-400' : ''}`} />
                  </button>

                  {/* Event card list with high-fidelity indicators and layout */}
                  <div className="flex-1 px-4.5 pb-20 space-y-3.5 overflow-y-auto pt-4 bg-[#f8fafc]">
                    {getFilteredEvents().length > 0 ? (
                      getFilteredEvents().map((ev) => (
                        <motion.div
                          key={ev.id}
                          initial={{ opacity: 0, scale: 0.98, y: 5 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          onClick={() => setSelectedEvent(ev)}
                          className="relative bg-white rounded-[24px] shadow-sm hover:shadow-md cursor-pointer overflow-hidden transform hover:-translate-y-0.5 transition-all duration-200 border border-slate-100/70 flex text-left pl-5 pr-5 py-4.5"
                        >
                          {/* Accent left outline pill styled perfectly like the screenshot */}
                          <div className={`absolute left-0 top-0 bottom-0 w-1.5 
                            ${ev.typeId === 'LECT' ? 'bg-[#67E275]' : ''}
                            ${ev.typeId === 'SEMI' ? 'bg-[#477AFA]' : ''}
                            ${ev.typeId === 'LAB' ? 'bg-[#FCB231]' : ''}
                          `}></div>

                          {/* Card Content body */}
                          <div className="flex-1 min-w-0">
                            {/* Time badge in capsule */}
                            <div className="inline-flex items-center gap-1.5 bg-[#f1f5f9]/80 px-3 py-1 rounded-full text-slate-600 font-bold font-mono text-[11px] mb-2.5">
                              <Clock className="w-3.5 h-3.5 text-[#0275FF]" />
                              {ev.start} - {ev.end}
                            </div>

                            <h4 className="font-display font-black text-[15.5px] text-slate-800 leading-tight">
                              {ev.courseName}
                            </h4>
                            <p className="text-slate-500 font-medium text-[11.5px] mt-0.5 leading-snug">
                              {ev.name}
                            </p>
                            
                            <div className="mt-3.5 flex items-center justify-between pointer-events-none">
                              <div className="flex items-center gap-1 text-[11.5px] font-sans font-medium text-slate-400 min-w-0">
                                <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                                <span className="truncate pr-2 font-semibold text-slate-400">
                                  {ev.buildingName} · Каб. {ev.roomName}
                                </span>
                              </div>
                              <span className="text-[10px] bg-slate-100/70 py-1 px-2.5 rounded-full text-slate-500 font-extrabold uppercase tracking-wide shrink-0">
                                {ev.typeId === 'LECT' ? 'Лекция' : ev.typeId === 'SEMI' ? 'Семинар' : 'Лаб. работа'}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      <div className="py-20 text-center text-slate-400 flex flex-col items-center justify-center">
                        <Loader2 className="w-8 h-8 opacity-25 animate-spin text-[#0275FF] mb-3" />
                        <span className="text-xs font-sans font-semibold">На выбранный день занятий нет</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 1: BRS GRADES */}
          {activeTab === 1 && (
            <div className="flex flex-col h-full">
              <div className="bg-gradient-to-b from-[#0275FF] to-[#00448a] text-white px-4 pb-5 pt-2 rounded-b-3xl shadow-md shrink-0">
                <div className="flex justify-between items-center mb-3">
                  <h2 className="font-display font-bold text-lg tracking-tight">Мои оценки (БРС)</h2>
                  <div className="bg-white/20 p-2 rounded-full">
                    <Award className="w-4 h-4 text-white" />
                  </div>
                </div>
                {/* Semester dropdown emulator */}
                <div className="relative bg-white/10 rounded-full px-3 py-2 text-xs backdrop-blur-md font-medium text-white flex items-center justify-between cursor-pointer">
                  <span className="truncate max-w-[200px]">{selectedSemester}</span>
                  <Sliders className="w-3 h-3 shrink-0 ml-1.5 text-white/80" />
                </div>
              </div>

              {selectedCourse ? (
                <div className="p-4 space-y-4">
                  <button 
                    onClick={() => setSelectedCourse(null)}
                    className="flex items-center gap-1 text-xs text-[#0275FF] font-bold"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Назад к списку
                  </button>

                  <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100">
                    <h3 className="font-display font-extrabold text-[14px] text-slate-800 leading-snug">{selectedCourse.name}</h3>
                    <div className="flex justify-between items-end mt-4">
                      <div>
                        <span className="text-slate-400 text-[10px] block uppercase font-bold">Балл БРС</span>
                        <span className="font-display font-extrabold text-3xl text-rose-500">{selectedCourse.score}</span>
                        <span className="text-xs text-slate-500 ml-1">из 100</span>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-400 text-[10px] block uppercase font-bold">Оценка</span>
                        <span className="font-display font-extrabold text-2xl text-emerald-500">{selectedCourse.grade}</span>
                        <span className="text-xs text-slate-400 block font-semibold">({selectedCourse.verbal})</span>
                      </div>
                    </div>
                  </div>

                  {/* Modules list */}
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Модули</h4>
                  <div className="space-y-3">
                    {selectedCourse.modules.map(mod => (
                      <div key={mod.id} className="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-100">
                        <div className="flex justify-between items-center mb-2.5">
                          <h5 className="font-semibold text-xs text-slate-700">{mod.title}</h5>
                          <span className="font-display font-bold text-xs text-[#0275FF]">{mod.currentScore} / {mod.finalScore}</span>
                        </div>
                        {/* Progress bar mock */}
                        <div className="w-full bg-slate-100 rounded-full h-1.5 mb-3 overflow-hidden">
                          <div 
                            className="bg-[#0275FF] h-1.5 rounded-full"
                            style={{ width: `${(parseFloat(mod.currentScore) / parseFloat(mod.finalScore)) * 100}%` }}
                          ></div>
                        </div>
                        {/* Attendance tags emulating Dart widget */}
                        <div className="flex gap-2">
                          <span className="text-[9px] font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">П: {(mod.attendance*100).toFixed(0)}%</span>
                          <span className="text-[9px] font-extrabold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">Н: {(mod.absence*100).toFixed(0)}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-4 pb-20 space-y-3">
                  {/* Summary card */}
                  <div className="bg-blue-50 border border-blue-100 rounded-3xl p-4 flex justify-between items-center">
                    <div>
                      <h4 className="text-xs text-slate-500 font-semibold mb-1">Средний балл БРС</h4>
                      <span className="font-display font-extrabold text-3xl text-[#0275FF]">80.6</span>
                      <span className="text-xs text-[#0275FF] ml-1 font-bold">хорошо</span>
                    </div>
                    <div className="bg-[#0275FF] text-white p-3 rounded-2xl">
                      <Award className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-4">Предметы</h3>
                  
                  {mockCourses.map((course, idx) => (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      onClick={() => setSelectedCourse(course)}
                      className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between hover:border-blue-200 cursor-pointer transition-all"
                    >
                      <div className="flex-1 min-w-0 pr-2">
                        <h4 className="font-semibold text-xs text-slate-800 truncate">{course.name}</h4>
                        <div className="w-full bg-slate-100 rounded-full h-1 mt-2.5">
                          <div className="bg-[#0275FF] h-1 rounded-full" style={{ width: `${course.score}%` }}></div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0 ml-1">
                        <span className="font-mono text-[11px] text-slate-500 font-bold">{course.score} б.</span>
                        <div className="bg-blue-50 text-[#0275FF] font-bold text-xs px-2 py-1 rounded-lg">
                          {course.grade}
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: ELECTIVES */}
          {activeTab === 2 && (
            <div className="flex flex-col h-full font-sans text-slate-800">
              {selectedCampaign ? (
                <div className="p-4 space-y-4">
                  <button 
                    onClick={() => setSelectedCampaign(null)}
                    className="flex items-center gap-1 text-[11px] text-[#0275FF] font-black uppercase tracking-wider bg-blue-50 hover:bg-blue-100/70 px-3 py-1.5 rounded-full mr-auto transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> К кампаниям
                  </button>

                  <div className="bg-white rounded-[20px] p-4 shadow-3xs border border-slate-100/90 text-left">
                    <h3 className="font-bold text-[13px] leading-snug text-slate-800">Майнор / Электив: Python для анализа данных</h3>
                    <div className="mt-3 bg-rose-50/70 text-rose-600 px-3 py-2.5 rounded-[14px] text-[11px] font-medium flex items-start gap-2 border border-rose-100/50">
                      <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <div>
                        <strong>Наложение расписания!</strong> Группа 1 пересекается с парой «ОРГ 2025». Выберите Группу 2 или Группу 3.
                      </div>
                    </div>
                  </div>

                  <h4 className="text-[10px] pr-1 font-black text-slate-400 uppercase tracking-widest text-left pl-1">Доступные группы</h4>
                  
                  {/* Group items */}
                  {[
                    { id: 'g1', name: 'Группа 1 (Бабанов И.И.)', spots: '24/24', isFull: true, hasConflict: true },
                    { id: 'g2', name: 'Группа 2 (Чемезов М.А.)', spots: '18/24', isFull: false, hasConflict: false },
                    { id: 'g3', name: 'Группа 3 (Решетнев П.В.)', spots: '12/24', isFull: false, hasConflict: false }
                  ].map((gp) => (
                    <div 
                      key={gp.id}
                      className={`bg-white p-4 rounded-[20px] border shadow-2xs space-y-3.5 transition-all text-left ${gp.hasConflict ? 'border-amber-200' : 'border-slate-100/90'}`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="min-w-0 pr-1">
                           <h5 className="font-bold text-[12px] text-slate-800 truncate">{gp.name}</h5>
                           <p className="text-[10px] text-slate-400 mt-1">ул. Перекопская, 15а · Каб. 210</p>
                        </div>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold shrink-0 ${gp.isFull ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'}`}>
                          {gp.spots} мест
                        </span>
                      </div>

                      <div className="flex items-center gap-1 text-[10px] text-amber-600 font-medium">
                        {gp.hasConflict && (
                          <>
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-500" /> Наложение со вторником
                          </>
                        )}
                      </div>

                      <div className="flex gap-2 w-full">
                        {gp.isFull ? (
                          <button 
                            disabled
                            className="w-full py-2.5 rounded-[12px] bg-slate-50 text-slate-400 font-bold text-[11px] font-sans border border-slate-100 cursor-not-allowed"
                          >
                            Мест нет
                          </button>
                        ) : (
                          <button 
                            type="button"
                            onClick={() => {
                              const isEnrolled = enrolledGroups[selectedCampaign || ''] === gp.id;
                              setEnrolledGroups(prev => ({
                                ...prev,
                                [selectedCampaign || '']: isEnrolled ? '' : gp.id
                              }));
                            }}
                            className={`w-full py-2.5 rounded-[12px] font-bold text-[11px] font-sans flex items-center justify-center gap-1.5 transition-all cursor-pointer
                              ${enrolledGroups[selectedCampaign || ''] === gp.id 
                                ? 'bg-[#67E275] text-white shadow-3xs' 
                                : 'bg-[#0275FF] hover:bg-[#004e96] text-white hover:scale-[1.01] active:scale-[0.99]'
                              }`}
                          >
                            {enrolledGroups[selectedCampaign || ''] === gp.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-white" /> Вы записаны
                              </>
                            ) : (
                              'Записаться'
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 pb-20 space-y-3.5 text-left">
                  {/* List of active campaigns */}
                  {[
                    { id: 'c_1', title: 'Выбор майноров 3 курс', date: '01.06.26 - 15.06.26', status: 'available', spots: 'Доступна', color: 'bg-emerald-500' },
                    { id: 'c_2', title: 'Общеуниверситетские дисциплины', date: '10.05.26 - 29.05.26', status: 'completed', spots: 'Завершена', color: 'bg-slate-400' }
                  ].map((cp) => (
                    <div
                      key={cp.id}
                      onClick={() => cp.status === 'available' ? setSelectedCampaign(cp.id) : null}
                      className={`bg-white p-4.5 rounded-[20px] border border-slate-100 shadow-3xs transition-all flex flex-col cursor-pointer ${
                        cp.status === 'available' ? 'hover:border-blue-200/90 hover:shadow-2xs active:scale-[0.99]' : 'opacity-70'
                      }`}
                    >
                      <div className="flex justify-between items-center w-full">
                        <div>
                          <h4 className="font-bold text-[13px] text-slate-800 leading-tight">{cp.title}</h4>
                          <p className="text-[10px] text-slate-400 mt-1.5 font-mono">{cp.date}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                            cp.status === 'available' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100/50' : 'bg-slate-100 text-slate-500 border border-slate-150'
                          }`}>
                            {cp.spots}
                          </span>
                        </div>
                      </div>
                      
                      {enrolledGroups[cp.id] && (
                        <div className="mt-3.5 bg-green-50/80 text-emerald-600 border border-green-100 px-3 py-1.5 rounded-[12px] text-[10.5px] font-bold font-sans flex items-center gap-1.5">
                          <span>🟢</span>
                          <span>Зарегистрирован: Python для анализа данных (Группа {enrolledGroups[cp.id].replace('g', '')})</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: REVIEWS */}
          {activeTab === 3 && (
            <div className="flex flex-col h-full font-sans text-slate-800">
              {!selectedTeacher && (
                <div className="bg-gradient-to-b from-[#0275FF] to-[#00448a] text-white px-4 pb-5 pt-2 rounded-b-3xl shadow-md shrink-0">
                  <div className="flex justify-between items-center mb-3">
                    <h2 className="font-display font-bold text-lg tracking-tight">Отзывы</h2>
                    <div className="bg-white/20 p-2 rounded-full">
                      <MessageSquare className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  
                  {/* Search bar emulator */}
                  <div className="relative flex items-center bg-white rounded-full px-3 py-1.5 shadow-sm text-slate-700">
                    <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                    <input
                      type="text"
                      value={searchTeacherQuery}
                      onChange={(e) => setSearchTeacherQuery(e.target.value)}
                      placeholder="Поиск по ФИО..."
                      className="w-full text-xs outline-none bg-transparent placeholder-slate-400 font-sans"
                    />
                  </div>
                </div>
              )}

              {selectedTeacher ? (
                <div className="p-4 space-y-4">
                  <button 
                    onClick={() => setSelectedTeacher(null)}
                    className="flex items-center gap-1 text-xs text-[#0275FF] font-bold"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Назад к списку
                  </button>

                  <div className="bg-white rounded-3xl p-3.5 shadow-sm border border-slate-100 text-left">
                    <div className="flex gap-2.5 items-start">
                      <div className="w-10 h-10 rounded-full bg-blue-50 text-[#0275FF] flex items-center justify-center font-bold text-xs shrink-0">
                        {selectedTeacher.fullName[0]}
                      </div>
                      <div>
                        <h4 className="font-bold text-[13px] text-slate-800 leading-snug">{selectedTeacher.fullName}</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5 leading-snug">{selectedTeacher.department}</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-3 border-t border-slate-50 pt-2.5">
                      <div className="flex items-center gap-1">
                        <span className="text-xl font-extrabold text-[#0275FF]">{selectedTeacher.rating}</span>
                        <div className="flex text-amber-400">
                          {Array.from({ length: 5 }).map((_, sIdx) => (
                            <Star 
                              key={sIdx} 
                              className={`w-3 h-3 ${sIdx < Math.round(selectedTeacher.rating) ? 'fill-amber-400' : 'text-slate-200'}`} 
                            />
                          ))}
                        </div>
                      </div>
                      <button 
                        onClick={() => setIsReviewSheetOpen(true)}
                        className="bg-[#0275FF] text-white font-bold text-[10px] px-3 py-1.5 rounded-full"
                      >
                        Оценить
                      </button>
                    </div>
                  </div>

                  {/* Qualities chips */}
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Качества</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedTeacher.qualities.map((qual, qIdx) => (
                      <span 
                        key={qIdx} 
                        className={`text-[9.5px] px-2 py-1 rounded-full font-bold ${
                          qual.isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                        }`}
                      >
                        {qual.name} ({qual.percent})
                      </span>
                    ))}
                  </div>

                  {/* Comments */}
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Мнения студентов</h4>
                  <div className="space-y-3">
                    {selectedTeacher.reviews.map(rev => (
                      <div 
                        key={rev.id} 
                        className={`p-3 rounded-2xl bg-white border text-left shadow-sm ${
                          rev.isVip ? 'border-amber-300 ring-2 ring-amber-100' : 'border-slate-100'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-[10px] text-slate-400 font-bold">{rev.createdAt}</span>
                          {rev.isVip && (
                            <span className="text-[8px] bg-amber-400 text-slate-900 px-1.5 py-0.5 rounded font-extrabold">VIP</span>
                          )}
                        </div>
                        <p className="text-[11.5px] text-slate-600 leading-normal italic">"{rev.comment}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-4 pb-20 space-y-3">
                  {mockTeachers
                    .filter(t => t.fullName.toLowerCase().includes(searchTeacherQuery.toLowerCase()))
                    .map((t) => (
                      <div
                        key={t.id}
                        onClick={() => setSelectedTeacher(t)}
                        className="bg-white p-3 rounded-2xl border border-slate-100 shadow-xs hover:border-blue-200 cursor-pointer transition-all flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3 min-w-0 pr-1">
                          <div className="w-10 h-10 rounded-full bg-blue-50 text-[#0275FF]/90 flex items-center justify-center font-bold text-sm shrink-0">
                            {t.fullName[0]}
                          </div>
                          <div className="min-w-0 text-left">
                            <h4 className="font-bold text-[13px] text-slate-800 leading-snug truncate">{t.fullName}</h4>
                            <p className="text-[10px] text-slate-400 truncate mt-0.5">{t.department}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5 bg-blue-50 text-[#0275FF] font-extrabold text-xs px-2 py-1 rounded-lg shrink-0">
                          {t.rating} <Star className="w-3.5 h-3.5 fill-[#0275FF] text-[#0275FF]" />
                        </div>
                      </div>
                    ))
                  }
                </div>
              )}
            </div>
          )}

          {/* TAB 4: PROFILE */}
          {activeTab === 4 && (
            <div className="flex flex-col h-full bg-[#f8fafc] font-sans text-slate-800 pb-20 overflow-y-auto">
              {/* Profile Card exactly as requested */}
              <div className="bg-gradient-to-r from-[#00A4E4] to-[#008AE4] text-white p-5 rounded-[24px] shadow-sm flex items-center justify-between mx-4.5 mt-4 text-left relative">
                <div className="flex items-center gap-3.5 min-w-0">
                  {/* Avatar wrapper */}
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shrink-0 shadow-xs relative overflow-hidden">
                    {vip.avatarUrl ? (
                      <img 
                        src={vip.avatarUrl} 
                        alt="Avatar" 
                        className="w-full h-full object-cover" 
                      />
                    ) : (
                      <div className="w-full h-full bg-white flex items-center justify-center">
                        {/* Beautiful user standard profile silhouette */}
                        <svg className="w-10 h-10 text-sky-400" viewBox="0 0 24 24" fill="currentColor">
                          <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.75 19.5a8.25 8.25 0 0116.5 0v.75H3.75v-.75z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                  
                  {/* Text Information */}
                  <div className="min-w-0 pr-1 shrink-0 flex-1">
                    {isEditingProfile ? (
                      <div className="space-y-1.5 py-1 text-slate-800">
                        <input 
                          type="text"
                          value={profileName}
                          onChange={(e) => setProfileName(e.target.value)}
                          className="w-full bg-white text-xs font-bold px-2 py-0.5 rounded outline-none text-slate-800"
                        />
                        <input 
                          type="text"
                          value={profileMajor}
                          onChange={(e) => setProfileMajor(e.target.value)}
                          className="w-full bg-white text-[10px] px-2 py-0.5 rounded outline-none text-slate-800"
                        />
                      </div>
                    ) : (
                      <>
                        <h3 className="font-bold text-[14px] leading-tight text-white tracking-wide truncate">
                          {profileName}
                        </h3>
                        <p className="text-[10px] text-white/95 mt-1 font-medium leading-[1.3] truncate max-w-[180px]">
                          2025, Бакалавриат, Специалитет, Очная форма
                        </p>
                        <p className="text-[10px] text-white/90 font-medium leading-[1.3] mt-0.5 truncate max-w-[180px]">
                          {profileMajor}
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {/* Pencil Edit Icon */}
                <button 
                  type="button"
                  onClick={() => setIsEditingProfile(!isEditingProfile)}
                  className="p-1 hover:bg-white/10 active:scale-90 rounded-full transition-all cursor-pointer select-none shrink-0"
                >
                  {isEditingProfile ? (
                    <Check className="w-5 h-5 text-white" />
                  ) : (
                    <Pencil className="w-4.5 h-4.5 text-white/90" />
                  )}
                </button>
              </div>

              {/* Menu listings */}
              <div className="px-4.5 mt-4 space-y-4 text-left">
                
                {/* Main Settings Card */}
                <div className="bg-white rounded-[24px] border border-slate-100/90 shadow-3xs overflow-hidden divide-y divide-slate-100/80">
                  
                  {/* Item 1: My Account */}
                  <div className="p-3.5 flex items-center justify-between hover:bg-slate-50/50 cursor-pointer transition-colors text-left">
                    <div className="flex items-center gap-3.5">
                      <div className="w-9 h-9 rounded-full bg-indigo-50/80 text-indigo-500 flex items-center justify-center shrink-0">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-bold text-[12px] text-slate-800 block leading-tight">My Account</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">Make changes to your account</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </div>

                  {/* Item 2: Language */}
                  <div className="p-3.5 flex items-center justify-between hover:bg-slate-50/50 cursor-pointer transition-colors text-left">
                    <div className="flex items-center gap-3.5">
                      <div className="w-9 h-9 rounded-full bg-blue-50/80 text-blue-500 flex items-center justify-center shrink-0">
                        <Shield className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-bold text-[12px] text-slate-800 block leading-tight">Language</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">Change the application language</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </div>

                  {/* Item 3: Dark Theme */}
                  <div className="p-3.5 flex items-center justify-between hover:bg-slate-50/50 cursor-pointer transition-colors text-left">
                    <div className="flex items-center gap-3.5">
                      <div className="w-9 h-9 rounded-full bg-slate-50/80 text-slate-500 flex items-center justify-center shrink-0">
                        <Moon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-bold text-[12px] text-slate-800 block leading-tight">Dark theme</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">Turn on dark mode</span>
                      </div>
                    </div>
                    
                    {/* Custom Toggle Switch */}
                    <button 
                      type="button"
                      onClick={() => setDarkModeActive(!darkModeActive)}
                      className={`w-10 h-6 rounded-full flex items-center p-0.5 transition-colors duration-300 cursor-pointer shrink-0 ${darkModeActive ? 'bg-[#0275FF]' : 'bg-slate-200'}`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${darkModeActive ? 'translate-x-4' : 'translate-x-0'}`} />
                    </button>
                  </div>

                  {/* Item 4: Update */}
                  <div className="p-3.5 flex items-center justify-between hover:bg-slate-50/50 cursor-pointer transition-colors text-left">
                    <div className="flex items-center gap-3.5">
                      <div className="w-9 h-9 rounded-full bg-blue-50/80 text-blue-600 flex items-center justify-center shrink-0 relative">
                        <Cloud className="w-5 h-5" />
                        <span className="absolute top-0 right-0 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
                      </div>
                      <div>
                        <span className="font-bold text-[12px] text-slate-800 block leading-tight">Update</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">Update mobile app</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </div>

                  {/* Item 5: Log out */}
                  <div className="p-3.5 flex items-center justify-between hover:bg-rose-50/20 cursor-pointer transition-colors text-left">
                    <div className="flex items-center gap-3.5">
                      <div className="w-9 h-9 rounded-full bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                        <LogOut className="w-5 h-5 rotate-180" />
                      </div>
                      <div>
                        <span className="font-bold text-[12px] text-slate-800 block leading-tight">Log out</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">Log out of your account</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </div>

                </div>

                {/* More header */}
                <div>
                  <h4 className="font-sans font-black text-[11px] uppercase tracking-widest text-[#8A8A8F] text-left pl-1 mt-4.5 mb-2">
                    More
                  </h4>
                  
                  {/* More settings group */}
                  <div className="bg-white rounded-[24px] border border-slate-100/90 shadow-3xs overflow-hidden divide-y divide-slate-100/80">
                    
                    {/* Item 1: Help & Support */}
                    <div className="p-3.5 flex items-center justify-between hover:bg-slate-50/50 cursor-pointer transition-colors text-left">
                      <div className="flex items-center gap-3.5">
                        <div className="w-9 h-9 rounded-full bg-indigo-50/80 text-indigo-500 flex items-center justify-center shrink-0">
                          <Bell className="w-5 h-5 animate-pulse" />
                        </div>
                        <div>
                          <span className="font-bold text-[12px] text-slate-800 block leading-tight">Help & Support</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-300" />
                    </div>

                    {/* Item 2: About App */}
                    <div className="p-3.5 flex items-center justify-between hover:bg-slate-50/50 cursor-pointer transition-colors text-left">
                      <div className="flex items-center gap-3.5">
                        <div className="w-9 h-9 rounded-full bg-rose-50/80 text-rose-500 flex items-center justify-center shrink-0">
                          <Heart className="w-5 h-5 fill-rose-5/10" />
                        </div>
                        <div>
                          <span className="font-bold text-[12px] text-slate-800 block leading-tight">About App</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-300" />
                    </div>

                  </div>
                </div>

              </div>
            </div>
          )}

        </div>

        {/* Dynamic event drawer modal inside simulated screen */}
        <AnimatePresence>
          {selectedEvent && activeTab !== 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 z-40 flex flex-col justify-end"
            >
              {/* Sheet container */}
              <motion.div
                initial={{ y: 200 }}
                animate={{ y: 0 }}
                exit={{ y: 200 }}
                className="bg-white rounded-t-3xl p-5 text-left border-t-[3px] shadow-2xl max-h-[85%] overflow-y-auto space-y-4"
                style={{ borderTopColor: getBorderColor(selectedEvent.typeId) }}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full text-white inline-block mb-1.5
                      ${selectedEvent.typeId === 'LECT' ? 'bg-[#67E275]' : ''}
                      ${selectedEvent.typeId === 'SEMI' ? 'bg-[#477AFA]' : ''}
                      ${selectedEvent.typeId === 'LAB' ? 'bg-[#FCB231]' : ''}
                    `}>
                      {selectedEvent.typeId === 'LECT' ? 'Лекция' : selectedEvent.typeId === 'SEMI' ? 'Семинар' : 'Лабораторная работа'}
                    </span>
                    <h3 className="font-display font-extrabold text-[15px] leading-tight text-slate-800">{selectedEvent.courseName}</h3>
                    <p className="text-[11.5px] text-slate-400 mt-0.5 leading-snug">{selectedEvent.name}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedEvent(null)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs w-7 h-7 rounded-full flex items-center justify-center font-bold"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-2 border-t border-slate-100 pt-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Clock className="w-4 h-4 text-[#0275FF]" />
                    <span>Время: <strong>{selectedEvent.start} - {selectedEvent.end}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                    <span>Адрес: <strong className="text-blue-500 underline cursor-pointer">{selectedEvent.address}</strong> (Каб. {selectedEvent.roomName})</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-slate-500">
                    <UserCheck className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                    <div>
                      <span>Преподаватель:</span>
                      <p className="font-semibold text-slate-700 mt-0.5 leading-snug">{selectedEvent.teacherName}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <h5 className="font-semibold text-xs text-slate-400 uppercase tracking-widest mb-2.5">Обучающиеся в группе</h5>
                  
                  {/* Students simulator */}
                  <div className="space-y-2 max-h-36 overflow-y-auto">
                    {mockSearchStudents.map((stud) => (
                      <div key={stud.id} className="flex gap-2 items-center">
                        <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] text-slate-500">
                          {stud.fullName[0]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-[11px] font-bold text-slate-700 block truncate">{stud.fullName}</span>
                          <span className="text-[9.5px] text-slate-400 block truncate">{stud.major}</span>
                        </div>
                        {stud.isFriend && (
                          <Heart className="w-3 h-3 text-red-500 fill-red-500" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Review entry simulated overlay sheet */}
        <AnimatePresence>
          {isReviewSheetOpen && selectedTeacher && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 z-40 flex flex-col justify-end"
            >
              {/* Form container */}
              <motion.div
                initial={{ y: 200 }}
                animate={{ y: 0 }}
                exit={{ y: 200 }}
                className="bg-white rounded-t-3xl p-5 text-left shadow-2xl max-h-[85%] overflow-y-auto space-y-4"
              >
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-display font-extrabold text-[14px] text-slate-800">Оценить преподавателя</h3>
                  <button 
                    onClick={() => setIsReviewSheetOpen(false)}
                    className="text-slate-400 font-bold"
                  >
                    Отмена
                  </button>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase mb-1">ФИО</span>
                  <span className="text-xs font-semibold text-slate-800 leading-snug block">{selectedTeacher.fullName}</span>
                </div>

                {/* Score Stars */}
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase mb-1.5">Рейтинг</span>
                  <div className="flex gap-1.5">
                    {Array.from({ length: 5 }).map((_, stIdx) => (
                      <button
                        key={stIdx}
                        onClick={() => setNewRating(stIdx + 1)}
                        className="focus:outline-none"
                      >
                        <Star 
                          className={`w-6 h-6 ${stIdx < newRating ? 'fill-amber-400 text-amber-500' : 'text-slate-200'}`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quality list checkmarks */}
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase mb-1.5">Качества преподавателя</span>
                  <div className="flex flex-wrap gap-1.5">
                    {['Понятно объясняет', 'Справедливый', 'Увлекательные лекции', 'Приятный в общении', 'Сложные зачёты'].map((tag) => {
                      const isVoted = votedTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          onClick={() => {
                            if (isVoted) {
                              setVotedTags(prev => prev.filter(t => t !== tag));
                            } else {
                              setVotedTags(prev => [...prev, tag]);
                            }
                          }}
                          className={`text-[9.5px] px-2 py-1 rounded-full font-bold border transition-all ${
                            isVoted 
                              ? 'bg-blue-50 text-[#0275FF] border-[#0275FF]' 
                              : 'bg-slate-50 text-slate-500 border-transparent'
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Written review comment */}
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase mb-1">Отзыв</span>
                  <textarea
                    rows={2}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Напишите ваш отзыв (анонимно)..."
                    className="w-full text-[11.5px] p-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 font-sans"
                  />
                </div>

                {/* Submit button inside mock */}
                <button
                  onClick={() => {
                    if (newComment.trim().length === 0) return;
                    const newRevObj = {
                      id: `new_${Date.now()}`,
                      rating: newRating,
                      comment: newComment,
                      createdAt: 'Июнь 2026',
                      qualities: votedTags,
                      isVip: vip.displayVip
                    };
                    setSelectedTeacher(prev => {
                      if (!prev) return null;
                      return {
                        ...prev,
                        reviews: [newRevObj, ...prev.reviews],
                        rating: parseFloat((((prev.rating * prev.reviews.length) + newRating) / (prev.reviews.length + 1)).toFixed(1))
                      };
                    });
                    setIsReviewSheetOpen(false);
                    setNewComment('');
                    setVotedTags([]);
                    setNewRating(5);
                  }}
                  className="w-full bg-[#0275FF] text-white py-2.5 rounded-xl font-bold text-xs"
                >
                  Отправить
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Nav emulator exactly matching the Dart widgets! */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#E0E0E0] py-1.5 flex justify-around items-center z-30 shrink-0">
          
          <button 
            type="button"
            onClick={() => {
              setActiveTab(0);
              setSelectedEvent(null);
              setSelectedCourse(null);
              setSelectedCampaign(null);
              setSelectedTeacher(null);
            }}
            className={`flex flex-col items-center justify-center gap-0.5 transition-all w-14 ${activeTab === 0 ? 'text-[#0275FF]' : 'text-slate-400'}`}
          >
            <Calendar className="w-5.5 h-5.5" />
            <span className="text-[9px] font-bold font-sans">Расписание</span>
          </button>

          <button 
            type="button"
            onClick={() => {
              setActiveTab(1);
              setSelectedEvent(null);
              setSelectedCourse(null);
              setSelectedCampaign(null);
              setSelectedTeacher(null);
            }}
            className={`flex flex-col items-center justify-center gap-0.5 transition-all w-14 ${activeTab === 1 ? 'text-[#0275FF]' : 'text-slate-400'}`}
          >
            <Award className="w-5.5 h-5.5" />
            <span className="text-[9px] font-bold font-sans">Оценки</span>
          </button>

          <button 
            type="button"
            onClick={() => {
              setActiveTab(2);
              setSelectedEvent(null);
              setSelectedCourse(null);
              setSelectedCampaign(null);
              setSelectedTeacher(null);
            }}
            className={`flex flex-col items-center justify-center gap-0.5 transition-all w-14 ${activeTab === 2 ? 'text-[#0275FF]' : 'text-slate-400'}`}
          >
            <div className="relative">
              <Sliders className="w-5.5 h-5.5" />
              {Object.values(enrolledGroups).filter(Boolean).length > 0 && <span className="absolute -top-1.5 -right-1.5 bg-rose-500 w-2.5 h-2.5 rounded-full"></span>}
            </div>
            <span className="text-[9px] font-bold font-sans">Выбор</span>
          </button>

          <button 
            type="button"
            onClick={() => {
              setActiveTab(3);
              setSelectedEvent(null);
              setSelectedCourse(null);
              setSelectedCampaign(null);
              setSelectedTeacher(null);
            }}
            className={`flex flex-col items-center justify-center gap-0.5 transition-all w-14 ${activeTab === 3 ? 'text-[#0275FF]' : 'text-slate-400'}`}
          >
            <MessageSquare className="w-5.5 h-5.5" />
            <span className="text-[9px] font-bold font-sans">Отзывы</span>
          </button>

          <button 
            type="button"
            onClick={() => {
              setActiveTab(4);
              setSelectedEvent(null);
              setSelectedCourse(null);
              setSelectedCampaign(null);
              setSelectedTeacher(null);
            }}
            className={`flex flex-col items-center justify-center gap-0.5 transition-all w-14 ${activeTab === 4 ? 'text-[#0275FF]' : 'text-slate-400'}`}
          >
            <User className="w-5.5 h-5.5" />
            <span className="text-[9px] font-bold font-sans">Профиль</span>
          </button>

        </div>

      </div>
    </div>
  );
}
