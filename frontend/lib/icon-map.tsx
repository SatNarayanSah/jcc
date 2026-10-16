import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle,
  ClipboardList,
  Clock,
  FileText,
  GraduationCap,
  HeartHandshake,
  Leaf,
  Lightbulb,
  Mail,
  MapPin,
  Phone,
  Shield,
  TrendingUp,
  Users,
} from 'lucide-react'

const iconMap = {
  award: Award,
  bookOpen: BookOpen,
  calendar: Calendar,
  checkCircle: CheckCircle,
  clipboardList: ClipboardList,
  clock: Clock,
  fileText: FileText,
  graduationCap: GraduationCap,
  heartHandshake: HeartHandshake,
  leaf: Leaf,
  lightbulb: Lightbulb,
  mail: Mail,
  mapPin: MapPin,
  phone: Phone,
  shield: Shield,
  trendingUp: TrendingUp,
  users: Users,
}

export type IconName = keyof typeof iconMap

export function getIcon(name: IconName) {
  return iconMap[name]
}
