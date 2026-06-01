const fs = require('fs');

const file = 'src/components/PhoneSimulator.tsx';
let content = fs.readFileSync(file, 'utf8');

const tab1Start = content.indexOf('{/* TAB 1: BRS GRADES */}');
const tab2Start = content.indexOf('{/* TAB 2: ELECTIVES */}');
const tab4Start = content.indexOf('{/* TAB 4: PROFILE */}');
const tabEnd = content.indexOf('{/* Dynamic event drawer modal inside simulated screen */}');

if (tab1Start === -1 || tab2Start === -1 || tab4Start === -1 || tabEnd === -1) {
    console.log('Markers not found!');
    process.exit(1);
}

const newTab1 = `{/* TAB 1: BRS GRADES */}
          {activeTab === 1 && (
            <div className="flex flex-col h-full bg-[#FEFEFE] font-sans text-slate-800">
              {selectedCourse ? (
                <div className="p-4 space-y-4">
                  <button 
                    onClick={() => setSelectedCourse(null)}
                    className="flex items-center gap-1 text-xs text-[#0275FF] font-bold"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Назад к списку
                  </button>

                  <div className="bg-white rounded-[15px] p-4 shadow-sm border border-[#E0E0E0]">
                    <h3 className="font-display font-extrabold text-[14px] text-[#181D27] leading-snug">{selectedCourse.name}</h3>
                    <div className="flex justify-between items-end mt-4">
                      <div>
                        <span className="text-[#8E8E93] text-[10px] block uppercase font-bold">Балл БРС</span>
                        <span className="font-display font-extrabold text-3xl text-rose-500">{selectedCourse.score}</span>
                        <span className="text-xs text-slate-500 ml-1">из 100</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[#8E8E93] text-[10px] block uppercase font-bold">Оценка</span>
                        <span className="font-display font-extrabold text-2xl text-[#0036E4]">{selectedCourse.grade}</span>
                        <span className="text-xs text-slate-400 block font-semibold">({selectedCourse.verbal})</span>
                      </div>
                    </div>
                  </div>

                  <h4 className="text-[12px] font-bold text-[#A6A2A2] uppercase tracking-wider">Модули</h4>
                  <div className="space-y-3">
                    {selectedCourse.modules.map(mod => (
                      <div key={mod.id} className="bg-white rounded-[15px] p-3.5 shadow-sm border border-[#E0E0E0]">
                        <div className="flex justify-between items-center mb-2.5">
                          <h5 className="font-semibold text-[13px] text-[#181D27]">{mod.title}</h5>
                          <span className="font-display font-bold text-xs text-[#0275FF]">{mod.currentScore} / {mod.finalScore}</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-1.5 mb-3 overflow-hidden">
                          <div 
                            className="bg-[#0275FF] h-1.5 rounded-full"
                            style={{ width: \`\${(parseFloat(mod.currentScore) / parseFloat(mod.finalScore)) * 100}%\` }}
                          ></div>
                        </div>
                        <div className="flex gap-2">
                          <span className="text-[9px] font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">П: {(mod.attendance*100).toFixed(0)}%</span>
                          <span className="text-[9px] font-extrabold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">Н: {(mod.absence*100).toFixed(0)}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col h-full">
                  <div className="px-4.5 pt-5 pb-3 flex justify-between items-center bg-[#FEFEFE]">
                    <h2 className="font-sans font-bold text-[22px] tracking-tight text-black">Оценки</h2>
                    <Bell className="w-6 h-6 text-black/80" />
                  </div>
                  
                  <div className="px-4.5">
                    <div className="relative bg-white border border-[#E0E0E0] rounded-[12px] px-3 py-2 text-xs font-medium text-[#181D27] flex items-center justify-between cursor-pointer shadow-sm">
                      <span className="truncate max-w-[200px]">{selectedSemester}</span>
                      <Sliders className="w-3.5 h-3.5 shrink-0 ml-1.5 text-[#8E8E93]" />
                    </div>
                  </div>

                  <div className="px-4.5 mt-4 flex gap-3">
                    <div className="flex-1 bg-[#0656EF] rounded-[15px] p-3.5 flex flex-col justify-between h-[100px] shadow-sm">
                      <span className="text-white font-sans font-bold text-[12px]">Средний балл</span>
                      <div>
                        <div className="text-white font-sans font-bold text-[26px] leading-[1.1]">80.6</div>
                        <div className="text-white/90 font-sans font-bold text-[12px]">(хорошо)</div>
                      </div>
                    </div>
                    <div className="flex-1 bg-[#ECE2FE]/40 rounded-[15px] p-3.5 flex flex-col justify-between h-[100px] shadow-sm">
                      <span className="text-[#343E5D] font-sans font-bold text-[12px]">Средняя оценка</span>
                      <div>
                        <div className="text-[#0036E4] font-sans font-bold text-[26px] leading-[1.1]">4.1</div>
                        <div className="text-[#616A9E] font-sans font-bold text-[11px]">(по 5-балльной)</div>
                      </div>
                    </div>
                  </div>

                  <div className="px-4.5 pt-8 pb-4">
                    <h3 className="text-black font-sans font-bold text-[15.5px]">Успеваемость по предметам</h3>
                  </div>
                  
                  <div className="px-4.5 pb-20 space-y-4 overflow-y-auto">
                    {mockCourses.map((course, idx) => {
                      const getGradeColor = (grade) => {
                        const g = parseFloat(grade);
                        if (g >= 4.5) return 'text-[#2A9945] bg-[#2A9945]/10';
                        if (g >= 3.6) return 'text-[#FC9300] bg-[#FC9300]/10';
                        if (g >= 3.0) return 'text-[#FD713B] bg-[#FD713B]/10';
                        return 'text-[#FD0713] bg-[#FD0713]/10';
                      };
                      return (
                        <motion.div
                          key={course.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          onClick={() => setSelectedCourse(course)}
                          className="flex items-center justify-between cursor-pointer"
                        >
                          <div className="flex-1 min-w-0 pr-2">
                            <h4 className="font-sans font-bold text-[13px] text-black truncate">{course.name}</h4>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="font-sans text-[12px] text-[#787D96] font-bold">{course.score} балла</span>
                            <div className={\`w-[38px] h-[24px] flex items-center justify-center font-bold text-[12px] rounded-[6px] \${getGradeColor(course.grade)}\`}>
                              {course.grade}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          `;

const newTab4 = `{/* TAB 4: PROFILE */}
          {activeTab === 4 && (
            <div className="flex flex-col h-full bg-[#F9F9F9] font-sans text-[#181D27] pb-20 overflow-y-auto">
              <div className="bg-gradient-to-br from-[#2394FF] to-[#2A9FFF] text-white p-5 rounded-[24px] shadow-[0_6px_16px_rgba(0,0,0,0.08)] flex items-center justify-between mx-4.5 mt-4 text-left relative overflow-hidden">
                <div className="flex items-center gap-4 min-w-0 z-10">
                  <div className="relative shrink-0">
                    <div className="w-[72px] h-[72px] rounded-full bg-white flex items-center justify-center shadow-xs overflow-hidden relative">
                      {vip.avatarUrl ? (
                        <img 
                          src={vip.avatarUrl} 
                          alt="Avatar" 
                          className="w-full h-full object-cover" 
                        />
                      ) : (
                        <div className="w-full h-full bg-white flex items-center justify-center">
                          <User className="w-10 h-10 text-slate-300" />
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="min-w-0 pr-1 shrink-0 flex-1">
                    {isEditingProfile ? (
                      <div className="space-y-1.5 py-1 text-slate-800">
                        <input 
                          type="text"
                          value={profileName}
                          onChange={(e) => setProfileName(e.target.value)}
                          className="w-full bg-white text-[16px] font-bold px-2 py-0.5 rounded outline-none text-slate-800"
                        />
                        <input 
                          type="text"
                          value={profileMajor}
                          onChange={(e) => setProfileMajor(e.target.value)}
                          className="w-full bg-white text-[11px] px-2 py-0.5 rounded outline-none text-slate-800"
                        />
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-bold text-[16px] leading-tight text-white tracking-wide truncate">
                            {profileName}
                          </h3>
                        </div>
                        <p className="text-[11px] text-white/90 mt-1.5 font-medium leading-[1.4] break-words whitespace-normal line-clamp-3">
                          {profileMajor}
                        </p>
                      </>
                    )}
                  </div>
                </div>

                <button 
                  type="button"
                  onClick={() => setIsEditingProfile(!isEditingProfile)}
                  className="p-1.5 hover:bg-white/10 active:scale-90 rounded-full transition-all cursor-pointer select-none shrink-0 z-10"
                >
                  {isEditingProfile ? (
                    <Check className="w-5 h-5 text-white" />
                  ) : (
                    <Pencil className="w-5 h-5 text-white" />
                  )}
                </button>
              </div>

              <div className="px-4.5 mt-4 space-y-4 text-left">
                
                <h4 className="font-sans font-bold text-[12px] text-[#A6A2A2] text-left pl-1 mb-1">
                  Settings
                </h4>
                
                <div className="bg-white rounded-[20px] shadow-sm overflow-hidden divide-y divide-[#E0E0E0]">
                  
                  <div className="p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors text-left">
                    <div className="flex items-center gap-4">
                      <div className="w-6 h-6 flex items-center justify-center shrink-0">
                        <User className="w-[22px] h-[22px] text-[#181D27]" />
                      </div>
                      <div>
                        <span className="font-bold text-[14px] text-[#181D27] block leading-tight">My Account</span>
                        <span className="text-[11px] text-[#8E8E93] block mt-1">Make changes to your account</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#A6A2A2]" />
                  </div>

                  <div className="p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors text-left">
                    <div className="flex items-center gap-4">
                      <div className="w-6 h-6 flex items-center justify-center shrink-0">
                        <Shield className="w-[22px] h-[22px] text-[#181D27]" />
                      </div>
                      <div>
                        <span className="font-bold text-[14px] text-[#181D27] block leading-tight">Language</span>
                        <span className="text-[11px] text-[#8E8E93] block mt-1">Change the application language</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#A6A2A2]" />
                  </div>

                  <div className="p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors text-left">
                    <div className="flex items-center gap-4">
                      <div className="w-6 h-6 flex items-center justify-center shrink-0">
                        <Moon className="w-[22px] h-[22px] text-[#181D27]" />
                      </div>
                      <div>
                        <span className="font-bold text-[14px] text-[#181D27] block leading-tight">Dark theme</span>
                        <span className="text-[11px] text-[#8E8E93] block mt-1">Turn on dark mode</span>
                      </div>
                    </div>
                    <button 
                      type="button"
                      onClick={() => setDarkModeActive(!darkModeActive)}
                      className={\`w-[44px] h-6 rounded-full flex items-center p-0.5 transition-colors duration-300 cursor-pointer shrink-0 \${darkModeActive ? 'bg-[#0275FF]' : 'bg-[#E0E0E0]'}\`}
                    >
                      <div className={\`w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-300 \${darkModeActive ? 'translate-x-[20px]' : 'translate-x-0'}\`} />
                    </button>
                  </div>

                  <div className="p-4 flex items-center justify-between hover:bg-rose-50/30 cursor-pointer transition-colors text-left">
                    <div className="flex items-center gap-4">
                      <div className="w-6 h-6 flex items-center justify-center shrink-0">
                        <LogOut className="w-[22px] h-[22px] rotate-180 text-rose-500" />
                      </div>
                      <div>
                        <span className="font-bold text-[14px] text-rose-500 block leading-tight">Log out</span>
                        <span className="text-[11px] text-rose-400 block mt-1">Log out of your account</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#A6A2A2]" />
                  </div>

                </div>

                <h4 className="font-sans font-bold text-[12px] text-[#A6A2A2] text-left pl-1 mt-6 mb-1">
                  More
                </h4>
                
                <div className="bg-white rounded-[20px] shadow-sm overflow-hidden divide-y divide-[#E0E0E0]">
                  
                  <div className="p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors text-left">
                    <div className="flex items-center gap-4">
                      <div className="w-6 h-6 flex items-center justify-center shrink-0">
                        <Bell className="w-[22px] h-[22px] text-[#181D27]" />
                      </div>
                      <div>
                        <span className="font-bold text-[14px] text-[#181D27] block leading-tight">Help & Support</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#A6A2A2]" />
                  </div>

                  <div className="p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors text-left">
                    <div className="flex items-center gap-4">
                      <div className="w-6 h-6 flex items-center justify-center shrink-0">
                        <Heart className="w-[22px] h-[22px] text-rose-500" />
                      </div>
                      <div>
                        <span className="font-bold text-[14px] text-[#181D27] block leading-tight">About App</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#A6A2A2]" />
                  </div>

                </div>

                <div className="bg-[#E0E0E0]/20 p-3.5 rounded-[18px] border border-dashed border-[#A6A2A2]/50 text-left mt-4">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">VIP Отладка</span>
                  <label className="flex items-center justify-between text-[11px] font-bold cursor-pointer text-[#181D27]">
                    <span>Подсвечивать рамку аватара</span>
                    <input 
                      type="checkbox" 
                      checked={vip.displayVip}
                      onChange={(e) => setVip(prev => ({ ...prev, displayVip: e.target.checked }))}
                      className="rounded border-slate-300 text-[#0275FF] focus:ring-[#0275FF] w-4 h-4 cursor-pointer"
                    />
                  </label>
                  {vip.displayVip && (
                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {(['none', 'Gold', 'Neon', 'Sakura']).map((fr) => (
                        <button
                          key={fr}
                          type="button"
                          onClick={() => setVip(prev => ({ ...prev, frameId: fr }))}
                          className={\`px-2 py-1 rounded text-[9px] font-bold border transition-all cursor-pointer \${vip.frameId === fr ? 'bg-[#0275FF] text-white border-transparent' : 'bg-white text-slate-600 border-slate-200'}\`}
                        >
                          {fr === 'none' ? 'Рамка: нет' : fr === 'Gold' ? 'Золотая' : fr === 'Neon' ? 'Неон' : 'Сакура'}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

        `;

content = content.substring(0, tab1Start) + newTab1 + content.substring(tab2Start, tab4Start) + newTab4 + content.substring(tabEnd);

fs.writeFileSync(file, content);
console.log('Successfully updated PhoneSimulator.tsx tabs');
