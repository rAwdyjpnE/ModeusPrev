import { MockEvent, MockCourse, MockTeacher } from './types';

export const mockEvents: MockEvent[] = [
  {
    id: 'e1',
    courseName: 'АЯ-Pre-int I',
    name: 'Revision Lesson.Extra Reading',
    start: '08:30',
    end: '10:00',
    typeId: 'LAB',
    roomName: '216',
    buildingName: 'Корпус-04',
    address: 'ул. Ленина, 16',
    teacherName: 'Ковальчук Светлана Сергеевна',
    locationString: 'Корпус-04 | ул. Ленина, 16'
  },
  {
    id: 'e2',
    courseName: 'АЯ-Pre-int I',
    name: 'Work: types of work',
    start: '10:15',
    end: '11:45',
    typeId: 'SEMI',
    roomName: '216',
    buildingName: 'Корпус-04',
    address: 'ул. Ленина, 16',
    teacherName: 'Ковальчук Светлана Сергеевна',
    locationString: 'Корпус-04 | ул. Ленина, 16'
  },
  {
    id: 'e3',
    courseName: 'ПиОА',
    name: 'Строковый и файловый тип данных.',
    start: '20:50',
    end: '22:20',
    typeId: 'LECT',
    roomName: 'LXP',
    buildingName: 'LXP',
    address: 'LXP Онлайн платформа',
    teacherName: 'Артемов Алексей Сергеевич',
    locationString: 'LXP Онлайн'
  },
  {
    id: 'e4',
    courseName: 'Зоогеография',
    name: 'Флора мира и Тюменской области',
    start: '12:05',
    end: '13:35',
    typeId: 'SEMI',
    roomName: '304',
    buildingName: 'Главный корпус',
    address: 'ул. Володарского, 6',
    teacherName: 'Баранов Алексей Анатольевич',
    locationString: 'Главный корпус | ул. Володарского, 6'
  },
  {
    id: 'e5',
    courseName: 'ОРГ 2025',
    name: 'Россия в системе глобальных вызовов',
    start: '12:05',
    end: '15:35',
    typeId: 'SEMI',
    roomName: '404',
    buildingName: 'Главный корпус',
    address: 'ул. Володарского, 6',
    teacherName: 'Зубарев Дмитрий Леонидович',
    locationString: 'Главный корпус | ул. Володарского, 6'
  },
  {
    id: 'e6',
    courseName: 'ОГ',
    name: 'Пространственный анализ',
    start: '12:05',
    end: '15:35',
    typeId: 'LAB',
    roomName: '415а',
    buildingName: 'ШКН',
    address: 'ул. Перекопская, 15а',
    teacherName: 'Артемов Алексей Сергеевич',
    locationString: 'УЛК ШКН | ул. Перекопская, 15а'
  }
];

export const mockCourses: MockCourse[] = [
  {
    id: 'c1',
    name: 'АЯ-Elem (Иностранный язык)',
    score: '91.5',
    grade: '5.0',
    verbal: 'отлично',
    modules: [
      {
        id: 'c1_m1',
        title: 'Модуль 1: Грамматика и тесты',
        currentScore: '45.0',
        finalScore: '50.0',
        attendance: 0.95,
        absence: 0.05,
        unknown: 0.0
      },
      {
        id: 'c1_m2',
        title: 'Модуль 2: Разговорная сессия',
        currentScore: '46.5',
        finalScore: '50.0',
        attendance: 1.0,
        absence: 0.0,
        unknown: 0.0
      }
    ]
  },
  {
    id: 'c2',
    name: 'Зоогеография и Биоразнообразие',
    score: '84.0',
    grade: '4.1',
    verbal: 'хорошо',
    modules: [
      {
        id: 'c2_m1',
        title: 'Модуль 1: Теоретическая зоология',
        currentScore: '40.0',
        finalScore: '50.0',
        attendance: 0.85,
        absence: 0.15,
        unknown: 0.0
      },
      {
        id: 'c2_m2',
        title: 'Модуль 2: Лабораторная практика',
        currentScore: '44.0',
        finalScore: '50.0',
        attendance: 0.90,
        absence: 0.10,
        unknown: 0.0
      }
    ]
  },
  {
    id: 'c3',
    name: 'ОРГ 2025 (Глобальные вызовы)',
    score: '78.5',
    grade: '3.7',
    verbal: 'хорошо',
    modules: [
      {
        id: 'c3_m1',
        title: 'Модуль 1: Аналитические эссе',
        currentScore: '38.0',
        finalScore: '50.0',
        attendance: 0.80,
        absence: 0.10,
        unknown: 0.10
      },
      {
        id: 'c3_m2',
        title: 'Модуль 2: Семинарские дискуссии',
        currentScore: '40.5',
        finalScore: '50.0',
        attendance: 0.85,
        absence: 0.15,
        unknown: 0.0
      }
    ]
  },
  {
    id: 'c4',
    name: 'ОГ (Пространственный анализ)',
    score: '65.0',
    grade: '3.1',
    verbal: 'удовл.',
    modules: [
      {
        id: 'c4_m1',
        title: 'Модуль 1: Основы ГИС',
        currentScore: '30.0',
        finalScore: '50.0',
        attendance: 0.70,
        absence: 0.30,
        unknown: 0.0
      },
      {
        id: 'c4_m2',
        title: 'Модуль 2: Картографические расчеты',
        currentScore: '35.0',
        finalScore: '50.0',
        attendance: 0.80,
        absence: 0.20,
        unknown: 0.0
      }
    ]
  }
];

export const mockTeachers: MockTeacher[] = [
  {
    id: 't1',
    fullName: 'Ковальчук Светлана Сергеевна',
    department: 'Кафедра иностранных языков и лингводидактики',
    rating: 4.8,
    qualities: [
      { name: 'Понятно объясняет', percent: '94%', isPositive: true },
      { name: 'Справедливый', percent: '89%', isPositive: true },
      { name: 'Посещаемость важна', percent: '75%', isPositive: false }
    ],
    reviews: [
      {
        id: 'r1_1',
        rating: 5,
        comment: 'Очень сильный преподаватель. Весь материал подает максимально структурировано. Оценки всегда справедливые. Рекомендую!',
        createdAt: 'Май 2026',
        qualities: ['Понятно объясняет', 'Справедливый']
      },
      {
        id: 'r1_2',
        rating: 4.6,
        comment: 'Светлана Сергеевна прекрасно знает свой предмет. На парах интересно, но пропуски лучше не копить — придется отрабатывать.',
        createdAt: 'Апрель 2026',
        qualities: ['Справедливый', 'Посещаемость важна'],
        isVip: true
      }
    ]
  },
  {
    id: 't2',
    fullName: 'Баранов Алексей Анатольевич',
    department: 'Школа естественных наук (ШЕН ТюмГУ)',
    rating: 4.9,
    qualities: [
      { name: 'Приятный в общении', percent: '98%', isPositive: true },
      { name: 'Увлекательные лекции', percent: '95%', isPositive: true },
      { name: 'Сложные зачёты', percent: '60%', isPositive: false }
    ],
    reviews: [
      {
        id: 'r2_1',
        rating: 5,
        comment: 'Абсолютный гений флоры и фауны Тюменской области! Лекции слушать — одно удовольствие, рассказывает как сказку. Но зачет принимает строго.',
        createdAt: 'Май 2026',
        qualities: ['Приятный в общении', 'Увлекательные лекции']
      }
    ]
  },
  {
    id: 't3',
    fullName: 'Артемов Алексей Сергеевич',
    department: 'Школа компьютерных наук (ШКН ТюмГУ)',
    rating: 4.5,
    qualities: [
      { name: 'Много практики', percent: '90%', isPositive: true },
      { name: 'Дает вторые шансы', percent: '80%', isPositive: true },
      { name: 'Быстрый темп', percent: '65%', isPositive: false }
    ],
    reviews: [
      {
        id: 'r3_1',
        rating: 4,
        comment: 'Классный спец по ГИС. Пары интересные, очень много прикладных вещей. Темп бешеный, зевать некогда.',
        createdAt: 'Март 2026',
        qualities: ['Много практики', 'Быстрый темп']
      }
    ]
  }
];

export const mockSearchStudents = [
  { 
    id: 's1', 
    fullName: 'Артемов Алексей Сергеевич', 
    year: '2025, Бакалавриат, Специалитет', 
    major: 'Информационные системы и технологии : Web-разработка и технологии интеллектуальных систем', 
    studyForm: 'Очная форма', 
    isFriend: true,
    isTeamLead: true,
    avatarColor: 'bg-indigo-100 text-indigo-700',
    number: '№ 3'
  },
  { 
    id: 's2', 
    fullName: 'Котлягин Кирилл Олегович', 
    year: '2025, Бакалавриат, Специалитет', 
    major: 'Информационные системы и технологии : Web-разработка и технологии интеллектуальных систем', 
    studyForm: 'Очная форма', 
    isFriend: true,
    isTeamLead: false,
    avatarColor: 'bg-emerald-100 text-emerald-700',
    number: '№ 4'
  },
  { 
    id: 's3', 
    fullName: 'Зимнев Иван Евгеньевич', 
    year: '2023, Бакалавриат, Специалитет', 
    major: 'Прикладная информатика : Разработка информационных систем бизнеса', 
    studyForm: 'Очная форма', 
    isFriend: false,
    isTeamLead: false,
    isVip: true,
    avatarColor: 'bg-pink-100 text-pink-700',
    number: '№ 7'
  },
  { 
    id: 's4', 
    fullName: 'Андреев Александр', 
    year: '2025, Бакалавриат, Специалитет', 
    major: 'Информационная безопасность : Безопасность компьютерных систем (связь, информационные и коммуникационные технологии)', 
    studyForm: 'Очная форма', 
    isFriend: false,
    isTeamLead: false,
    avatarColor: 'bg-sky-100 text-sky-700',
    number: '№ 8'
  },
  { 
    id: 's5', 
    fullName: 'Аушев Берс Батырович', 
    year: '2025, Бакалавриат, Специалитет', 
    major: 'Механика и математическое моделирование : Механика жидкости, газа и плазмы', 
    studyForm: 'Очная форма', 
    isFriend: false,
    isTeamLead: false,
    avatarColor: 'bg-purple-100 text-purple-700',
    number: '№ 9'
  },
  { 
    id: 's6', 
    fullName: 'Баргаева Ева Романовна', 
    year: '2023, Бакалавриат, Специалитет', 
    major: 'Информационные системы и технологии : Web-разработка и технологии интеллектуальных систем', 
    studyForm: 'Очная форма', 
    isFriend: false,
    isTeamLead: false,
    avatarColor: 'bg-rose-100 text-rose-700',
    number: '№ 1'
  },
  { 
    id: 's7', 
    fullName: 'Ахматова Алина Игоревна', 
    year: '2025, Бакалавриат, Специалитет', 
    major: 'Правовое обеспечение национальной безопасности', 
    studyForm: 'Очная форма', 
    isFriend: false,
    isTeamLead: false,
    avatarColor: 'bg-amber-100 text-amber-700',
    number: '№ 2'
  },
  { 
    id: 's8', 
    fullName: 'Борисов Дмитрий Петрович', 
    year: '2025, Бакалавриат, Специалитет', 
    major: 'Механика и математическое моделирование : Механика жидкости, газа и плазмы', 
    studyForm: 'Очная форма', 
    isFriend: false,
    isTeamLead: false,
    avatarColor: 'bg-blue-100 text-blue-700',
    number: '№ 5'
  },
  { 
    id: 's9', 
    fullName: 'Васильченко Мария Алексеевна', 
    year: '2023, Бакалавриат, Специалитет', 
    major: 'Специальное (дефектологическое) образование', 
    studyForm: 'Заочная форма', 
    isFriend: false,
    isTeamLead: false,
    avatarColor: 'bg-orange-100 text-orange-700',
    number: '№ 6'
  },
  { 
    id: 's10', 
    fullName: 'Григорьев Никита Сергеевич', 
    year: '2023, Бакалавриат, Специалитет', 
    major: 'Прикладная информатика : Разработка информационных систем бизнеса', 
    studyForm: 'Очная форма', 
    isFriend: false,
    isTeamLead: false,
    avatarColor: 'bg-teal-100 text-teal-700',
    number: '№ 10'
  },
  { 
    id: 's11', 
    fullName: 'Давыдова Дарья Юрьевна', 
    year: '2025, Бакалавриат, Специалитет', 
    major: 'Информационная безопасность : Безопасность компьютерных систем', 
    studyForm: 'Очная форма', 
    isFriend: false,
    isTeamLead: false,
    avatarColor: 'bg-yellow-100 text-yellow-700',
    number: '№ 11'
  },
  { 
    id: 's12', 
    fullName: 'Егоров Степан Викторович', 
    year: '2025, Бакалавриат, Специалитет', 
    major: 'Механика и математическое моделирование : Механика жидкости, газа и плазмы', 
    studyForm: 'Очная форма', 
    isFriend: false,
    isTeamLead: false,
    avatarColor: 'bg-violet-100 text-violet-700',
    number: '№ 12'
  },
  { 
    id: 's13', 
    fullName: 'Жилина Полина Владимировна', 
    year: '2022, Бакалавриат, Специалитет', 
    major: 'Прикладная информатика : Разработка информационных систем бизнеса', 
    studyForm: 'Очная форма', 
    isFriend: false,
    isTeamLead: false,
    avatarColor: 'bg-fuchsia-100 text-fuchsia-700',
    number: '№ 13'
  }
];
