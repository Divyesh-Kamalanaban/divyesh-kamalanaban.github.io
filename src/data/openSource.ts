import openSourceData from './content/openSource.json';

export interface OpenSourceContribution {
  id: string;
  repo: string;
  repoUrl: string;
  description: string;
  language: string;
}

export const OPEN_SOURCE_CONTRIBUTIONS: OpenSourceContribution[] = openSourceData;
