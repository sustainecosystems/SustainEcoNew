// Explicit icon map so bundlers only pull in the icons actually used.
// A wildcard `import * as Icons from 'lucide-react'` defeats tree-shaking
// and pulls the entire icon set into the bundle.
import {
  Recycle,
  Building2,
  Shovel,
  Package,
  BatteryCharging,
  Shirt,
  Droplets,
  Cloud,
  ClipboardCheck,
  Trees,
  Megaphone,
  ChartNoAxesCombined,
  Armchair,
  LayoutDashboard,
  Factory,
  IndianRupee,
  Landmark,
  Briefcase,
  Globe,
  Leaf,
  Users,
} from 'lucide-react';

const ICONS = {
  Recycle,
  Building2,
  Shovel,
  Package,
  BatteryCharging,
  Shirt,
  Droplets,
  Cloud,
  ClipboardCheck,
  Trees,
  Megaphone,
  ChartNoAxesCombined,
  Armchair,
  LayoutDashboard,
  Factory,
  IndianRupee,
  Landmark,
  Briefcase,
  Globe,
  Leaf,
  Users,
};

export const icon = (name, fallback = Leaf) => ICONS[name] ?? fallback;

export default ICONS;
