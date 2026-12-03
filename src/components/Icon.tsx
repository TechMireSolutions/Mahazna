import { Ship, Factory, Search, FileCheck, type LucideProps } from "lucide-react";

const map = { Ship, Factory, Search, FileCheck };
export default function Icon({ name, ...p }: { name: keyof typeof map } & LucideProps) {
  const C = map[name];
  return <C {...p} />;
}
