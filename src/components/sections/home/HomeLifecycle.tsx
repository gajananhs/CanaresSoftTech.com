import { SectionHeader } from '../../ui/SectionHeader';
import { FactoryOS } from '../../visuals/FactoryOS';

/** Section 4 — interactive manufacturing lifecycle (Experience A). */
export function HomeLifecycle() {
  return (
    <section id="lifecycle" className="surface-dark relative overflow-hidden py-24 sm:py-32 lg:py-36" aria-labelledby="lifecycle-heading">
      <div aria-hidden="true" className="grid-blueprint pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="container-x relative">
        <SectionHeader
          tone="light"
          index="03"
          eyebrow="The factory operating system"
          title={<span id="lifecycle-heading">Eight departments. One continuous flow of work.</span>}
          lede="Select a department to see what it does, which modules support it, what it receives and what it hands on. Every connection on this ring is a handover CANARES ERP manages for you."
          align="split"
        />
        <div className="mt-16 lg:mt-20">
          <FactoryOS />
        </div>
      </div>
    </section>
  );
}
