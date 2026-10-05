import experienceContent from '../../../data/content/experience.json';

export interface ExperienceCardData {
  title: string;
  subtitle: string;
  iconBg: string;
  iconColor: string;
  iconType: 'document' | 'chart' | 'tool' | 'people';
}

export interface DashboardStat {
  label: string;
  value: string;
  trend: string;
  trendUp: boolean;
  color: string;
}

export interface DashboardLog {
  title: string;
  date: string;
}

export interface ExperienceItemDetailed {
  id: string;
  organization: string;
  wheelLabel: string;
  role: string;
  period: string;
  location: string;
  category: string;
  categoryColor: { bg: string; text: string };
  badgeColor: string;
  iconType: 'plane' | 'bolt' | 'chat' | 'code' | 'award';
  description: string;
  cards: ExperienceCardData[];
  dashboard: {
    appTitle: string;
    appIconBg: string;
    appIconColor: string;
    stats: DashboardStat[];
    chartTitle: string;
    chartSeries: { name: string; color: string; pathD: string }[];
    chartLegend: { label: string; color: string }[];
    logsTitle: string;
    logs: DashboardLog[];
  };
}

export const EXPERIENCES_DATA: ExperienceItemDetailed[] = experienceContent as unknown as ExperienceItemDetailed[];

export default EXPERIENCES_DATA;
