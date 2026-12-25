import {
  Briefcase,
  Building2,
  Cloud,
  Compass,
  Cpu,
  Factory,
  Globe,
  GraduationCap,
  Headphones,
  HeartPulse,
  Landmark,
  Layers,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';

const ICON_MAP = {
  Globe,
  Smartphone,
  Layers,
  Sparkles,
  Cloud,
  Compass,
  Cpu,
  SlidersHorizontal,
  ShieldCheck,
  Headphones,
  TrendingUp,
  Users,
  HeartPulse,
  GraduationCap,
  ShoppingBag,
  Factory,
  Building2,
  Landmark,
  Briefcase,
} as const;

export type IconName = keyof typeof ICON_MAP;

interface DynamicIconProps {
  name: IconName;
  className?: string;
}

export function DynamicIcon({ name, className = 'w-5 h-5' }: DynamicIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} />;
}

