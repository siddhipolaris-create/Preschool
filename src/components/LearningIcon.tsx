import React from 'react';
import {
  Activity,
  BookOpen,
  Brain,
  Calculator,
  Heart,
  Palette,
  Scissors,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react';
import type { LearningArea } from '../data/schoolData';

export const LearningIcon: React.FC<{
  name: LearningArea['iconName'];
  className?: string;
}> = ({ name, className = 'w-6 h-6' }) => {
  switch (name) {
    case 'book':
      return <BookOpen className={className} />;
    case 'palette':
      return <Palette className={className} />;
    case 'activity':
      return <Activity className={className} />;
    case 'brain':
      return <Brain className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'calculator':
      return <Calculator className={className} />;
    case 'scissors':
      return <Scissors className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'sun':
      return <Sun className={className} />;
    default:
      return <Sparkles className={className} />;
  }
};
