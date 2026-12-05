import { Droplets, Flame, Thermometer, Trash2, Wifi, Zap, type LucideIcon } from 'lucide-react';
import type { ServiceKind } from '@/content/demo';

export const SERVICE_ICON: Record<ServiceKind, LucideIcon> = {
  electricity: Zap,
  water: Droplets,
  gas: Flame,
  internet: Wifi,
  heating: Thermometer,
  waste: Trash2,
};
