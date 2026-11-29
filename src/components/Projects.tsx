import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { CloseButton, Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import {
  COMPANY_PROJECTS,
  PERSONAL_PROJECTS,
  type CompanyProject,
  type PersonalProject,
} from "../data/projects";

type TabKey = "personal" | "company";

// Order here = tab order. Empty lists get no tab; with one tab left, no tab row at all.
const TABS = [
  { key: "personal" as const, label: "Personal Projects", count: PERSONAL_PROJECTS.length },
  { key: "company" as const, label: "Company Projects", count: COMPANY_PROJECTS.length },
].filter((t) => t.count > 0);

// Responsibilities shown in the panel before "View more" (one fewer on short phones)
const PREVIEW_COUNT = 4;

// Same distance useSnapScroll uses for vertical panel swipes
const SWIPE_THRESHOLD = 50;

const iconProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const DocIcon = () => (
  <svg {...iconProps}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6M8 13h8M8 17h8" />
  </svg>
);

const ExternalIcon = () => (
  <svg {...iconProps}>
    <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </svg>
);

const GithubIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z" />
  </svg>
);

// `scroll`: one row that scrolls sideways, with a right-edge fade as the "there's more" cue.
// data-scrollable lets the swipe scroll the row instead of changing panels or projects.
const StackPills = ({ stack, scroll = false }: { stack: string[]; scroll?: boolean }) => (
  <ul
    data-scrollable={scroll ? "" : undefined}
    className={`flex gap-2 ${
      scroll
        ? "overflow-x-auto overscroll-x-contain pr-6 [mask-image:linear-gradient(to_right,black_85%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        : "flex-wrap"
    }`}
  >
    {stack.map((tech) => (
      <li
        key={tech}
        className="shrink-0 whitespace-nowrap rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1 text-xs text-neutral-300 md:text-sm"
      >
        {tech}
      </li>
    ))}
  </ul>
);

// --- Personal project: mockup image + case study / demo / GitHub ---

function PersonalMedia({ project }: { project: PersonalProject }) {
  return project.screenshot ? (
    <img
      src={project.screenshot}
      alt={`${project.title} screenshot`}
      className="h-full w-full object-cover object-top"
    />
  ) : (
    <div className="flex h-full items-center justify-center text-sm text-neutral-600">
      Screenshot
    </div>
  );
}

function PersonalText({ project }: { project: PersonalProject }) {
  return (
    <>
      <div>
        <h3 className="text-4xl font-bold tracking-tight md:text-6xl">
          <span className="text-neutral-900">{project.title.slice(0, 3)}</span>
          <span className="text-teal-500">{project.title.slice(3)}</span>
        </h3>
        <p className="mt-1 text-gray-600 md:mt-2 md:text-xl">{project.subtitle}</p>
      </div>

      <p className="text-sm leading-relaxed text-gray-700 md:max-w-md md:text-base lg:text-lg">
        {project.description}
      </p>

      <StackPills stack={project.stack} />

      {/* Buttons: stacked on mobile, one row on desktop (end of the Z, bottom-left of the text) */}
      <div className="flex flex-col gap-2 pt-2 md:flex-row md:flex-wrap md:items-center md:gap-3 md:pt-3">
        <a
          href={project.caseStudyUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-400 md:px-6 md:py-3 md:text-base"
        >
          <DocIcon />
          View Case Study
        </a>
        <div className="grid grid-cols-2 gap-2 md:contents">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-full border border-teal-500 px-3 py-2 text-sm font-medium text-teal-400 transition hover:bg-teal-500/10 md:px-6 md:py-3 md:text-base"
          >
            <ExternalIcon />
            Live Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-full border border-gray-400 px-3 py-2 text-sm font-medium text-gray-900 transition hover:bg-neutral-800 md:px-6 md:py-3 md:text-base"
          >
            <GithubIcon />
            GitHub
          </a>
        </div>
      </div>
    </>
  );
}

// --- Company project: no box, no links. Responsibilities preview + full-list modal ---

// Chevron bullet, drawn (not a typed ">") so screen readers don't read "greater than"
const BulletIcon = () => (
  <svg
    {...iconProps}
    width={14}
    height={14}
    strokeWidth={2.5}
    className="mt-[0.2em] shrink-0 text-teal-600"
  >
    <path d="m9 6 6 6-6 6" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg {...iconProps}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const CloseIcon = () => (
  <svg {...iconProps} width={20} height={20}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

type ResponsibilityListProps = { items: string[]; preview?: boolean; className?: string };

const ResponsibilityList = ({ items, preview = false, className = "" }: ResponsibilityListProps) => (
  <ul className={`flex flex-col text-sm text-gray-800 md:text-base ${className}`}>
    {items.map((item, i) => (
      <li
        key={item}
        // Short phones preview one item fewer so the panel still fits
        className={`flex gap-2 ${
          preview && i === PREVIEW_COUNT - 1 ? "max-md:[@media(max-height:680px)]:hidden" : ""
        }`}
      >
        <BulletIcon />
        {item}
      </li>
    ))}
  </ul>
);

function CompanyProjectView({ project }: { project: CompanyProject }) {
  const [open, setOpen] = useState(false);
  const hasMore = project.responsibilities.length > PREVIEW_COUNT;
  const preview = project.responsibilities.slice(0, PREVIEW_COUNT);

  return (
    <div className="mt-[clamp(0.5rem,3dvh,2rem)] flex flex-1 flex-col gap-3 md:my-auto md:grid md:flex-none md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:content-center md:gap-x-12 md:gap-y-6 lg:gap-x-16">
      {/* Title, type + company, description: top on mobile, left column on desktop */}
      <div className="flex flex-col gap-2 md:col-start-1 md:row-start-1 md:self-end md:gap-4">
        <div>
          <h3 className="text-2xl font-bold leading-tight tracking-tight text-neutral-900 md:text-5xl">
            {project.title}
          </h3>
          <p className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-xs md:mt-2 md:text-base">
            <span className="font-semibold text-teal-700">{project.type}</span>
            <span className="text-gray-500">{project.company}</span>
          </p>
        </div>
        <p className="text-sm leading-relaxed text-gray-700 md:max-w-md md:text-base">
          {project.description}
        </p>
      </div>

      {/* Responsibilities preview: the whole area opens the modal; the button is the
          keyboard/screen-reader entry point. Right column on desktop. */}
      <div
        className={`md:col-start-2 md:row-span-2 md:row-start-1 md:self-center ${hasMore ? "cursor-pointer" : ""}`}
        onClick={hasMore ? () => setOpen(true) : undefined}
      >
        <ResponsibilityList
          items={preview}
          preview
          className={`gap-1.5 md:gap-2.5 ${
            hasMore ? "[mask-image:linear-gradient(to_bottom,black_45%,transparent)]" : ""
          }`}
        />
        {hasMore && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(true);
            }}
            className="mt-1 flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-semibold text-teal-700 outline-none hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 md:text-base"
          >
            View more
            <ChevronDownIcon />
          </button>
        )}
      </div>

      {/* Stack: footer of the project on mobile, under the text on desktop.
          min-w-0 lets the row scroll inside the grid column instead of widening it. */}
      <div className="mt-auto min-w-0 border-t border-gray-200 pt-3 md:col-start-1 md:row-start-2 md:mt-0 md:self-start md:border-0 md:pt-0">
        <StackPills stack={project.stack} scroll />
      </div>

      {/* Full list. Sized to fit the screen, never scrolls. Bottom sheet on phones,
          centered on desktop. role="dialog" makes useSnapScroll ignore input inside it. */}
      <Dialog open={open} onClose={() => setOpen(false)} className="relative z-50">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-black/40 transition-opacity duration-300 data-closed:opacity-0 motion-reduce:transition-none"
        />
        <div className="fixed inset-0 flex items-end justify-center md:items-center md:p-8">
          <DialogPanel
            transition
            className="w-full max-w-2xl rounded-t-3xl bg-white px-6 pb-8 pt-5 shadow-xl transition duration-300 ease-out data-closed:translate-y-full md:rounded-3xl md:p-10 md:data-closed:translate-y-4 md:data-closed:opacity-0 motion-reduce:transition-none"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <DialogTitle className="text-xl font-bold leading-tight text-neutral-900 md:text-3xl">
                  {project.title}
                </DialogTitle>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-teal-700 md:text-sm">
                  Responsibilities
                </p>
              </div>
              <CloseButton
                aria-label="Close"
                className="-mr-2 -mt-1 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-gray-500 outline-none hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-teal-500"
              >
                <CloseIcon />
              </CloseButton>
            </div>
            <ResponsibilityList
              items={project.responsibilities}
              className="mt-4 gap-2 md:mt-6 md:gap-3"
            />
          </DialogPanel>
        </div>
      </Dialog>
    </div>
  );
}

export default function ProjectsPanel() {
  const [tab, setTab] = useState<TabKey>(TABS[0]?.key ?? "personal");
  // Each tab keeps its own carousel position
  const [indexes, setIndexes] = useState<Record<TabKey, number>>({ personal: 0, company: 0 });

  const showTabs = TABS.length > 1;
  const count = tab === "personal" ? PERSONAL_PROJECTS.length : COMPANY_PROJECTS.length;
  const index = indexes[tab];
  const hasMany = count > 1;

  // Direction of the last carousel move, for the slide-in animation (0 = tab switch, no slide)
  const [dir, setDir] = useState<-1 | 0 | 1>(0);

  const step = (delta: -1 | 1) => {
    setDir(delta);
    setIndexes((all) => ({ ...all, [tab]: (all[tab] + delta + count) % count }));
  };
  const prev = () => step(-1);
  const next = () => step(1);

  const selectTab = (key: TabKey) => {
    setDir(0);
    setTab(key);
  };

  // Horizontal swipe = previous/next project. Vertical swipes stay with useSnapScroll
  // (it ignores mostly-horizontal ones). Touches in the stack row (it scrolls sideways)
  // or in the modal (React bubbles its events through the portal) are left alone.
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const ignored =
      e.target instanceof Element && e.target.closest('[data-scrollable], [role="dialog"]');
    touchStart.current = ignored || !hasMany ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  };

  // Tabs pattern: Left/Right move between tabs (Up/Down stay with panel navigation)
  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const target = TABS[(i + dir + TABS.length) % TABS.length].key;
    selectTab(target);
    document.getElementById(`projects-tab-${target}`)?.focus();
  };

  const personal = tab === "personal" ? PERSONAL_PROJECTS[index] : undefined;
  const company = tab === "company" ? COMPANY_PROJECTS[index] : undefined;

  // Shared by the header (mobile) and the bottom-left footer (desktop)
  const pagerControls = (
    <>
      <span className="text-sm tabular-nums">
        {String(index + 1).padStart(2, "0")} /{" "}
        {String(count).padStart(2, "0")}
      </span>
      <button
        type="button"
        onClick={prev}
        aria-label="Previous project"
        className="px-1 hover:text-gray-900 md:px-2 md:text-lg"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next project"
        className="px-1 hover:text-gray-900 md:px-2 md:text-lg"
      >
        ›
      </button>
    </>
  );

  return (
    <div className="flex h-full w-full max-w-md flex-col self-stretch pb-6 pl-6 pr-11 pt-14 text-white md:max-w-none md:pb-10 md:pl-16 md:pr-16 md:pt-24 lg:pl-24 lg:pr-24">
      {/* HEADER: top-left on desktop (start of the Z) */}
      <header className="flex shrink-0 items-start justify-between gap-4">
        <h2
          id="projects-title"
          className="pb-3 text-3xl font-extrabold leading-tight tracking-tight text-black md:text-6xl lg:text-7xl"
        >
          What I Build
        </h2>

        {/* Pager: header on mobile only */}
        {hasMany && (
          <div className="flex shrink-0 items-center gap-3 pt-1 text-neutral-400 md:hidden">
            {pagerControls}
          </div>
        )}
      </header>

      {/* TABS: full-width, centered text headings. Active = teal + bold + teal underline
          (color is never the only cue). Inactive keeps a transparent underline so nothing shifts. */}
      {showTabs && (
        <div
          role="tablist"
          aria-label="Project type"
          className="grid shrink-0 grid-cols-2 gap-4"
        >
          {TABS.map((t, i) => {
            const on = t.key === tab;
            return (
              <button
                key={t.key}
                id={`projects-tab-${t.key}`}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="projects-tabpanel"
                tabIndex={on ? 0 : -1}
                onClick={() => selectTab(t.key)}
                onKeyDown={(e) => onTabKeyDown(e, i)}
                className={`min-h-11 cursor-pointer border-b-2 pb-2 text-center text-sm outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 md:text-xl ${
                  on
                    ? "border-teal-700 font-bold text-teal-700"
                    : "border-transparent font-normal text-gray-500 hover:text-gray-700"
                }`}
              >
                {t.label}
                <span className="tabular-nums"> ({t.count})</span>
              </button>
            );
          })}
        </div>
      )}

      {/* PROJECT CONTENT: stacked on mobile, two columns on desktop (text left, image right) */}
      <div
        id={showTabs ? "projects-tabpanel" : undefined}
        role={showTabs ? "tabpanel" : undefined}
        aria-labelledby={showTabs ? `projects-tab-${tab}` : undefined}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="mt-2 flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {/* Re-keyed on every move so the slide-in replays; skipped for reduced motion */}
        <div
          key={`${tab}-${index}`}
          className={`flex flex-1 flex-col ${
            dir === 1
              ? "motion-safe:animate-slide-from-right"
              : dir === -1
                ? "motion-safe:animate-slide-from-left"
                : ""
          }`}
        >
        {personal && (
          <div className="mb-auto mt-[clamp(0.5rem,4dvh,3rem)] flex flex-col gap-3 md:my-auto md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:items-center md:gap-12 lg:gap-16">
            {/* Image: first on mobile, right column on desktop.
                Short phones with tabs: smaller frame so the tab row fits. */}
            <div
              className={`h-[clamp(8rem,24dvh,16rem)] w-full overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 md:order-2 md:aspect-[16/10] md:h-auto md:max-h-[60dvh] ${
                showTabs ? "max-md:[@media(max-height:680px)]:h-[clamp(7rem,19dvh,9rem)]" : ""
              }`}
            >
              <PersonalMedia project={personal} />
            </div>

            {/* Text group: below the image on mobile, left column on desktop */}
            <div className="flex flex-col gap-3 md:order-1 md:gap-5">
              <PersonalText project={personal} />
            </div>
          </div>
        )}

        {/* key: a different project starts with its modal closed */}
        {company && <CompanyProjectView key={company.title} project={company} />}
        </div>
      </div>

      {/* Pager: footer-style, bottom-left on desktop only */}
      {hasMany && (
        <div className="mt-4 hidden w-72 shrink-0 items-center gap-3 border-t border-gray-300 pt-4 text-gray-500 md:flex">
          {pagerControls}
        </div>
      )}
    </div>
  );
}
