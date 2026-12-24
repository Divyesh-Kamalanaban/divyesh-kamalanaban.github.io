import { useState } from 'react';

const organizationLogos: Record<string, string> = {
  airbus: 'airbus.png',
  'nit-trichy': 'nit-trichy.png',
  github: 'github.svg',
  ibm: 'ibm.svg',
  meta: 'meta.svg',
  intel: 'intel.svg',
  mongodb: 'mongodb.svg',
  hackerrank: 'hackerrank.svg',
};

interface OrganizationLogoProps {
  organization: string;
  className: string;
}

export function OrganizationLogo({ organization, className }: OrganizationLogoProps) {
  const [unavailable, setUnavailable] = useState(false);
  const logo = organizationLogos[organization];
  if (!logo || unavailable) return <span className={`${className} logo-space`} aria-hidden="true" />;
  return (
    <img className={className} src={`/assets/logos/${logo}`} alt="" loading="lazy"
      onError={() => setUnavailable(true)} />
  );
}
