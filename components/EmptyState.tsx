import { GlobeIcon } from "./icons";

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-ink-200 bg-white px-6 py-16 text-center">
      <div className="rounded-full bg-ink-100 p-3 text-ink-500">
        <GlobeIcon className="h-6 w-6" />
      </div>
      <h3 className="text-base font-semibold text-ink-900">{title}</h3>
      {description && (
        <p className="max-w-md text-sm text-ink-500">{description}</p>
      )}
      {action}
    </div>
  );
}
