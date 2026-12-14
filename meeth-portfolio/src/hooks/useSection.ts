import { useAppStore } from '../store/appStore';

export function useSection() {
  const activeSection    = useAppStore((s) => s.activeSection);
  const setActiveSection = useAppStore((s) => s.setActiveSection);
  return { activeSection, setActiveSection };
}
