/**
 * Skill category enumeration
 */
export enum SkillCategory {
  LANGUAGE = 'language',
  FRAMEWORK = 'framework',
  DATABASE = 'database',
  TOOLS = 'tools',
  OTHER = 'other',
}

/**
 * Skill level enumeration
 */
export enum SkillLevel {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced',
  EXPERT = 'expert',
}

/**
 * Skill interface
 */
export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  yearsOfExperience: number;
  description?: string;
  icon?: string;
}


