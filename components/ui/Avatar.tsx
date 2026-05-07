'use client';
import { TeamMember } from '@/lib/types';

interface Props {
  member: TeamMember;
  size?: 'sm' | 'md' | 'lg';
}

const sizes = { sm: 'w-7 h-7 text-xs', md: 'w-9 h-9 text-sm', lg: 'w-12 h-12 text-base' };

export default function Avatar({ member, size = 'md' }: Props) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full font-semibold text-white select-none shrink-0 ${sizes[size]}`}
      style={{ backgroundColor: member.avatarColor }}
      title={member.name}
    >
      {member.avatar}
    </span>
  );
}
