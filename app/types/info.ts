export interface InformationBlock {
  id: number;
  roadmapId: number;
  title: string;
  content: string;
  type: 'optional' | 'recommended' | 'mandatory' | 'for_reference';
  order: number;
  estimatedTime?: number;
  resources?: string; // JSON string
  createdAt: Date;
  updatedAt: Date;
}

export interface Roadmap {
  id: number;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedDuration?: number;
  isPublic: boolean;
  authorId: number;
  tags?: string; // JSON string
  createdAt: Date;
  updatedAt: Date;
  informationBlocks?: InformationBlock[];
}

export interface User {
  id: number;
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  avatar?: string;
  bio?: string;
  isActive: boolean;
  role: 'user' | 'admin' | 'moderator';
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProgress {
  id: number;
  userId: number;
  roadmapId: number;
  informationBlockId: number;
  status: 'not_started' | 'in_progress' | 'completed' | 'skipped';
  startedAt?: Date;
  completedAt?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Quiz {
  id: number;
  roadmapId: number;
  informationBlockId: number;
  title: string;
  description?: string;
  isRequired: boolean;
  passingScore: number;
  timeLimit?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Question {
  id: number;
  quizId: number;
  questionText: string;
  questionType: 'multiple_choice' | 'true_false' | 'short_answer' | 'essay';
  options?: string; // JSON string
  correctAnswer: string; // JSON string
  explanation?: string;
  points: number;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}
