import { Badge } from '../ui/Badge';

type SkillBadgeProps = {
  name: string;
  tone?: 'default' | 'accent';
};

export function SkillBadge({ name, tone = 'default' }: SkillBadgeProps) {
  return <Badge tone={tone}>{name}</Badge>;
}
