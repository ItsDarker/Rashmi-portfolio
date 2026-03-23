import { cn } from '@lib/utils';
import Container from './container';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  background?: 'default' | 'muted' | 'gradient';
}

export default function Section({
  children,
  className,
  id,
  background = 'default',
}: SectionProps) {
  const bgClasses = {
    default: 'bg-background',
    muted: 'bg-muted/30',
    gradient: 'bg-gradient-to-br from-background to-muted/30',
  };

  return (
    <section className={cn(bgClasses[background], 'py-16 md:py-24 lg:py-32', className)} id={id}>
      <Container>{children}</Container>
    </section>
  );
}
