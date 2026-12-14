import { useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../../routes/navigation';

interface HeaderProps {
  onMenuClick: () => void;
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

export default function Header({ onMenuClick }: HeaderProps) {
  const { pathname } = useLocation();
  const title =
    NAV_ITEMS.find((item) => pathname.startsWith(item.path))?.label ?? 'FinTrack';

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <span className="block h-0.5 w-5 bg-current" />
          <span className="mt-1 block h-0.5 w-5 bg-current" />
          <span className="mt-1 block h-0.5 w-5 bg-current" />
        </button>
        <div>
          <h1 className="text-lg font-semibold leading-tight">{title}</h1>
          <p className="hidden text-xs text-slate-500 sm:block">
            {dateFormatter.format(new Date())}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
          A
        </div>
        <span className="hidden text-sm font-medium sm:block">Administrator</span>
      </div>
    </header>
  );
}