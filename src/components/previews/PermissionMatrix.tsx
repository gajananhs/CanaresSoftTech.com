import { Eye, Minus, Pencil } from 'lucide-react';
import { cn } from '../../lib/cn';

type Access = 'edit' | 'view' | 'none';

const columns = ['Sales', 'Purchase', 'Stores', 'Production', 'Quality', 'Billing'];

/**
 * Sample role rows. CANARES ERP provides 21 roles; the rows shown are an illustrative subset.
 * Access levels (No access / View / Edit per module) follow the product's permission model.
 */
const rows: { role: string; access: Access[] }[] = [
  { role: 'Sales', access: ['edit', 'none', 'view', 'view', 'none', 'view'] },
  { role: 'Purchase', access: ['none', 'edit', 'view', 'view', 'view', 'none'] },
  { role: 'Store', access: ['none', 'view', 'edit', 'view', 'none', 'none'] },
  { role: 'Production', access: ['view', 'view', 'view', 'edit', 'view', 'none'] },
  { role: 'Quality', access: ['none', 'view', 'view', 'view', 'edit', 'none'] },
  { role: 'Accounts', access: ['view', 'view', 'none', 'none', 'none', 'edit'] },
  { role: 'View-only', access: ['view', 'view', 'view', 'view', 'view', 'view'] },
];

const cell: Record<Access, { icon: typeof Eye; label: string; cls: string }> = {
  edit: { icon: Pencil, label: 'Edit', cls: 'bg-ink-900 text-white' },
  view: { icon: Eye, label: 'View', cls: 'bg-info-soft text-[#2a5f8c]' },
  none: { icon: Minus, label: 'No access', cls: 'bg-transparent text-steel-300' },
};

export function PermissionMatrix({ highlightRole, onDark = false }: { highlightRole?: string; onDark?: boolean }) {
  return (
    <div className={cn('relative overflow-x-auto rounded-[4px] ring-1', onDark ? 'bg-[#fbfaf7] ring-white/10' : 'bg-white ring-ink-900/10')}>
      <table className="w-full min-w-[34rem] border-collapse text-left">
        <caption className="sr-only">Illustrative role permission matrix: access level per module for a subset of roles</caption>
        <thead>
          <tr className="border-b border-ink-900/10">
            <th scope="col" className="px-3 py-2.5 font-mono text-[0.6rem] font-medium uppercase tracking-[0.08em] text-steel-500">
              Role
            </th>
            {columns.map((c) => (
              <th key={c} scope="col" className="px-2 py-2.5 text-center font-mono text-[0.6rem] font-medium uppercase tracking-[0.08em] text-steel-500">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.role} className={cn('border-b border-ink-900/[0.06] last:border-0', highlightRole === r.role && 'bg-signal/[0.07]')}>
              <th scope="row" className="whitespace-nowrap px-3 py-2 text-[0.8rem] font-semibold text-ink-900">
                {r.role}
              </th>
              {r.access.map((a, i) => {
                const { icon: Icon, label, cls } = cell[a];
                return (
                  <td key={columns[i]} className="px-2 py-2 text-center">
                    <span className={cn('inline-flex h-6 min-w-14 items-center justify-center gap-1 rounded-[3px] px-1.5 font-mono text-[0.6rem]', cls)}>
                      <Icon className="size-3" aria-hidden="true" />
                      <span className={a === 'none' ? 'sr-only' : ''}>{label}</span>
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
