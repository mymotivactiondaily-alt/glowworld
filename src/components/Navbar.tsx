import type { Lang, Translation } from '../types';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translation;
}

export const Navbar = (_props: NavbarProps) => {
  return <div />;
};
