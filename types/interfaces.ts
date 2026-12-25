import type { ReactNode } from 'react';
import type { StaticImageData } from 'next/image';

export interface FeatureProps {
  feature: string;
  children: ReactNode;
}

export interface FrameworkCardProps {
  name: string;
  link: string;
  img: StaticImageData;
}

/** A site as its owner's browser sees it. Dates are ISO strings. */
export interface SiteRecord {
  id: string;
  created_at: string;
  updated_at: string;
  site_name: string;
  site_url: string;
  site_desc: string;
  max_login_duration: number;
  is_login_blocked: boolean;
  no_of_logins: number;
  no_of_failed_logins: number;
  last_login: string | null;
  cap: string;
  title: string;
  logo_url: string;
}
