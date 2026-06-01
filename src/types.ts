export type LessonType = 'LECT' | 'SEMI' | 'LAB' | 'OTHER';

export interface MockEvent {
  id: string;
  courseName: string;
  name: string;
  start: string; // "08:30" etc.
  end: string;
  typeId: LessonType;
  roomName: string;
  buildingName: string;
  address: string;
  teacherName: string;
  locationString: string;
}

export interface MockModule {
  id: string;
  title: string;
  currentScore: string;
  finalScore: string;
  attendance: number; // 0-1
  absence: number; // 0-1
  unknown: number; // 0-1
}

export interface MockCourse {
  id: string;
  name: string;
  score: string;
  grade: string;
  verbal: 'отлично' | 'хорошо' | 'удовл.' | 'неудовл.';
  modules: MockModule[];
}

export interface MockQuality {
  id: number;
  name: string;
  isPositive: boolean;
}

export interface MockReview {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  qualities: string[];
  isVip?: boolean;
}

export interface MockTeacher {
  id: string;
  fullName: string;
  department: string;
  rating: number;
  qualities: { name: string; percent: string; isPositive: boolean }[];
  reviews: MockReview[];
}

export interface VipProfile {
  displayVip: boolean;
  avatarUrl: string;
  frameId: 'none' | 'Gold' | 'Neon' | 'Sakura';
  avatarModerationStatus: 'none' | 'pending' | 'rejected' | 'done';
}
