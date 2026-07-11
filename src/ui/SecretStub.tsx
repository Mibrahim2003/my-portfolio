import type { SecretProps } from '../scene/registry';

interface Props extends SecretProps {
  title: string;
  blurb: string;
}

/**
 * Phase 3 placeholder body for a secret modal. Each real interaction
 * (Phase 5) replaces its folder's component; this shared stub keeps the
 * unlock → achievement flow testable meanwhile.
 */
export default function SecretStub({ title, blurb, onUnlock, onClose }: Props) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="font-mono text-base font-bold">{title}</h2>
      <p className="text-sm text-white/80">{blurb}</p>
      <p className="font-mono text-xs text-white/50">
        [ under construction — the real thing is coming ]
      </p>
      <button
        type="button"
        className="self-start border border-white/60 px-3 py-1 font-mono text-sm hover:bg-white/20"
        onClick={() => {
          onUnlock();
          onClose();
        }}
      >
        Found it ✓
      </button>
    </div>
  );
}
