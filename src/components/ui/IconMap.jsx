import {
  Code2,
  Server,
  Database,
  Cloud,
  Network,
  Cpu,
  Layers,
  Sparkles,
  Terminal,
  Shield,
  Wrench,
  Globe,
  Mail,
  Link2,
  Briefcase,
  GraduationCap,
  BookOpen,
  Trophy,
  Rocket,
  Heart,
  Coffee,
} from "lucide-react";
import { FiGithub, FiLinkedin, FiTwitter, FiInstagram, FiYoutube } from "react-icons/fi";

export const ICON_MAP = {
  Code2,
  Server,
  Database,
  Cloud,
  Network,
  Cpu,
  Layers,
  Sparkles,
  Terminal,
  Shield,
  Wrench,
  Globe,
  Mail,
  Link2,
  Briefcase,
  GraduationCap,
  BookOpen,
  Trophy,
  Rocket,
  Heart,
  Coffee,
};

export const SOCIAL_ICON_MAP = {
  github: FiGithub,
  linkedin: FiLinkedin,
  twitter: FiTwitter,
  instagram: FiInstagram,
  youtube: FiYoutube,
  mail: Mail,
  email: Mail,
  globe: Globe,
  link: Link2,
};

export function DynamicIcon({ name, className = "w-5 h-5", style }) {
  const Icon = ICON_MAP[name] || Code2;
  return <Icon className={className} style={style} />;
}

export function SocialIcon({ name, className = "w-5 h-5" }) {
  const key = (name || "link").toLowerCase();
  const Icon = SOCIAL_ICON_MAP[key] || Link2;
  return <Icon className={className} />;
}

export const CATEGORY_ICON_OPTIONS = [
  "Network",
  "Code2",
  "Server",
  "Database",
  "Cloud",
  "Cpu",
  "Shield",
  "Layers",
  "Terminal",
  "Wrench",
  "Sparkles",
  "Globe",
];
