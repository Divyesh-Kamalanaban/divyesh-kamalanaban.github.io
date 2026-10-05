import openSourceData from './content/openSource.json';

export interface OpenSourceContribution {
  id: string;
  repo: string;
  repoUrl: string;
  description: string;
  language: string;
  languageColor: { bg: string; text: string };
  prs: number;
  issues: number;
  stars: number;
  bannerType: 'onnxruntime' | 'transformers' | 'langchain' | 'nextjs' | 'ollama' | 'evals';
  platform?: 'github' | 'kaggle' | 'huggingface';
  statLabel?: string;
}

export const OPEN_SOURCE_CONTRIBUTIONS: OpenSourceContribution[] = openSourceData as unknown as OpenSourceContribution[];

export default OPEN_SOURCE_CONTRIBUTIONS;
