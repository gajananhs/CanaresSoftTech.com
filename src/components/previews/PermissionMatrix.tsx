import { Eye, Minus, Pencil } from 'lucide-react';
import { cn } from '../../lib/cn';

type Access = 'edit' | 'view' | 'none';

const columns = ['Sales', 'Purchase', 'Stores', 'Production', 'Quality', 'Billing'];

/**
 * Sample role rows. CANARES Factoryx provides 21 roles; the rows shown are an illustrative subset.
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
  view: { icon: Eye, label: 'View', cls: 'bg-blue-soft text-blue-700' },
  none: { icon: Minus, label: 'No access', cls: 'bg-transparent text-steel-400' },
};

/**
 * Role × module access matrix. `onDark` is kept for compatibility: the site uses a single light
 * theme, so both variants render as the same light panel.
 */
export function PermissionMatrix({ highlightRole }: { highlightRole?: string; /** @deprecated Single light theme; ignored. */ onDark?: boolean }) {
  return (
    <div className="relative overflow-x-auto rounded-[8px] border border-line bg-white shadow-card">
      <table className="w-full min-w-[34rem] border-collapse text-left">
        <caption className="sr-only">Illustrative role permission matrix: access level per module for a subset of roles</caption>
        <thead>
          <tr className="border-b border-line bg-ivory">
            <th scope="col" className="sticky left-0 z-[1] bg-ivory px-4 py-3 font-mono text-[0.6rem] font-medium uppercase tracking-[0.08em] text-steel-500">
              Role
            </th>
            {columns.map((c) => (
              <th key={c} scope="col" className="px-2 py-3 text-center font-mono text-[0.6rem] font-medium uppercase tracking-[0.08em] text-steel-500">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const highlighted = highlightRole === r.role;
            return (
              <tr key={r.role} className={cn('border-b border-line last:border-0', highlighted && 'bg-signal-soft/70')}>
                <th
                  scope="row"
                  className={cn(
                    'sticky left-0 z-[1] whitespace-nowrap px-4 py-2.5 text-[0.8rem] font-semibold text-ink-900',
                    highlighted ? 'bg-[#fef2ed] shadow-[inset_3px_0_0_var(--color-signal)]' : 'bg-white',
                  )}
                >
                  {r.role}
                </th>
                {r.access.map((a, i) => {
                  const { icon: Icon, label, cls } = cell[a];
                  return (
                    <td key={columns[i]} className="px-2 py-2.5 text-center">
                      <span className={cn('inline-flex h-6 min-w-14 items-center justify-center gap-1 rounded-[4px] px-1.5 font-mono text-[0.6rem]', cls)}>
                        <Icon className="size-3" aria-hidden="true" />
                        <span className={a === 'none' ? 'sr-only' : ''}>{label}</span>
                      </span>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
