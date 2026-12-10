import { EyeOff, MapPin, ShieldCheck, UserCheck } from 'lucide-react';
import { usePageTitle } from '../lib/hooks';
import PageHeader from '../components/ui/PageHeader';
import Banner from '../components/ui/Banner';

const TIPS = [
  { icon: EyeOff, title: 'Keep details private', text: 'Do not post passwords, full ID numbers, serial numbers, or private verification answers.' },
  { icon: MapPin, title: 'Use approximate locations', text: 'Use a campus building or general area, never a home address.' },
  { icon: UserCheck, title: 'Verify before hand-over', text: 'A matching score is not proof. Ask for a private identifying detail only the owner would know.' },
  { icon: ShieldCheck, title: 'Choose a safe hand-over', text: 'Arrange collection through an authorized campus office or a safe public place.' },
];

export default function Safety() {
  usePageTitle('Safety & privacy');
  return (
    <div className="content">
      <PageHeader eyebrow="Safety center" title="Find safely. Return responsibly." subtitle="Simple rules help protect students and their belongings." />
      <div className="tips-grid">
        {TIPS.map((t) => (
          <div className="card tip-card" key={t.title}>
            <span className="tip-icon">
              <t.icon size={22} aria-hidden="true" />
            </span>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
          </div>
        ))}
      </div>
      <Banner icon={<ShieldCheck size={18} />}>This prototype does not yet have a connected moderation backend or official campus contact integration.</Banner>
    </div>
  );
}
