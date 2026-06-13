import {
  Code2,
  LayoutTemplate,
  GitBranch,
  Palette,
  PenTool,
  ImageIcon,
  Server,
  Film,
  GraduationCap,
  Target,
  MapPin,
  Clock,
  Network,
  Mail,
  Camera,
  LucideIcon,
} from "lucide-react";

export const skillIconMap: Record<string, LucideIcon> = {
  Code2,
  LayoutTemplate,
  GitBranch,
  Palette,
  PenTool,
  Image: ImageIcon,
  Server,
  Film,
};

export const infoIconMap: Record<string, LucideIcon> = {
  GraduationCap,
  Target,
  MapPin,
  Clock,
};

export const socialIconMap: Record<string, LucideIcon> = {
  GitBranch,
  Network,
  Camera,
  Mail,
};

export function getSkillIcon(name: string): LucideIcon {
  return skillIconMap[name] || Code2;
}

export function getInfoIcon(name: string): LucideIcon {
  return infoIconMap[name] || Target;
}

export function getSocialIcon(name: string): LucideIcon {
  return socialIconMap[name] || Mail;
}
