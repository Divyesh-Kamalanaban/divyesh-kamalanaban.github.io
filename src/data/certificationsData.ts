import certificationsContent from './content/certifications.json';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  iconBg: string;
  iconType:
    | 'google-cloud'
    | 'openai'
    | 'aws'
    | 'nvidia'
    | 'meta'
    | 'stanford'
    | 'huggingface'
    | 'docker'
    | 'github'
    | 'mongodb'
    | 'figma'
    | 'postman'
    | 'ibm'
    | 'intel'
    | 'hackerrank';
  url: string;
}

export const CERTIFICATIONS_DATA: CertificationItem[] = certificationsContent as unknown as CertificationItem[];

export default CERTIFICATIONS_DATA;
