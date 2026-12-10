import {
  Backpack,
  BookOpen,
  CreditCard,
  KeyRound,
  Package,
  Shirt,
  Smartphone,
  Watch,
  type LucideIcon,
} from 'lucide-react';
import type { Status } from '../types';

export const CATEGORIES: { name: string; icon: LucideIcon }[] = [
  { name: 'Electronics', icon: Smartphone },
  { name: 'ID & Cards', icon: CreditCard },
  { name: 'Keys', icon: KeyRound },
  { name: 'Bags', icon: Backpack },
  { name: 'Books & Notes', icon: BookOpen },
  { name: 'Clothing', icon: Shirt },
  { name: 'Accessories', icon: Watch },
  { name: 'Other', icon: Package },
];

export const categoryIcon = (name: string): LucideIcon =>
  CATEGORIES.find((c) => c.name === name)?.icon ?? Package;

export const STATUSES: Status[] = ['Open', 'Claim pending', 'Returned'];

export const BRAND = 'Smart Lost & Found';
