import { useState } from 'react';
import { getUnsetSetupEntries } from '../config/setup';

/**
 * Dev-only floating panel listing all unset Required and Optional config placeholders.
 * Never rendered in production builds (`import.meta.env.DEV === false`).
 */
export function SetupChecklist() {
  const [open, setOpen] = useState(false);

  if (!import.meta.env.DEV) {
    return null;
  }

  const { required, optional } = getUnsetSetupEntries();
  const totalUnset = required.length + optional.length;

  return (
    <aside
      aria-label="Development setup checklist"
      className="fixed bottom-4 right-4 z-50 max-w-sm"
    >
      {open ? (
        <div className="w-[min(92vw,380px)] rounded-[20px] bg-[#0F001A] text-[#EFEFEF] shadow-[0_24px_48px_-12px_rgba(15,0,26,0.55)] ring-2 ring-[#4B0082] overflow-hidden">
          <div className="flex items-center justify-between gap-4 bg-[#2C004D] px-5 py-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#E8CD00]">DEV ONLY</p>
              <h2 className="text-base font-bold text-[#EFEFEF]">
                Setup Checklist ({totalUnset} unset)
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="res-focus rounded-[8px] bg-[#4B0082] px-3 py-1.5 text-xs font-semibold text-[#EFEFEF] hover:bg-[#6000A6] cursor-pointer"
            >
              Close
            </button>
          </div>

          <div className="max-h-[60vh] overflow-y-auto p-5 space-y-5 text-sm">
            {totalUnset === 0 ? (
              <p className="font-semibold text-[#E8CD00]">All configuration values are set.</p>
            ) : (
              <>
                {required.length > 0 && (
                  <div className="space-y-2.5">
                    <p className="text-xs font-semibold tracking-wide text-[#E8CD00]">
                      REQUIRED ({required.length})
                    </p>
                    <ul className="space-y-2.5">
                      {required.map((item) => (
                        <li
                          key={item.key}
                          className={`rounded-[12px] p-3 space-y-1 ${
                            item.critical ? 'bg-[#2C004D] ring-1 ring-[#D94FB5]' : 'bg-[#1D0033]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-semibold text-[#EFEFEF]">{item.label}</p>
                            {item.critical && (
                              <span className="rounded-[6px] bg-[#9C0075] px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#EFEFEF]">
                                CRITICAL
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-mono text-[#D94FB5] break-all">{item.key}</p>
                          <p className="text-xs text-[#EFEFEF]/75">{item.usedIn}</p>
                          {item.note && (
                            <p className="text-xs text-[#EFEFEF]/90 pt-1">{item.note}</p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {optional.length > 0 && (
                  <div className="space-y-2.5">
                    <p className="text-xs font-semibold tracking-wide text-[#EFEFEF]/75">
                      OPTIONAL — HIDDEN UNTIL SET ({optional.length})
                    </p>
                    <ul className="space-y-2">
                      {optional.map((item) => (
                        <li
                          key={item.key}
                          className="rounded-[12px] bg-[#1D0033]/75 p-3 space-y-1"
                        >
                          <p className="font-semibold text-[#EFEFEF]/90">{item.label}</p>
                          <p className="text-xs font-mono text-[#EFEFEF]/65 break-all">
                            {item.key}
                          </p>
                          <p className="text-xs text-[#EFEFEF]/65">{item.usedIn}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="res-focus inline-flex items-center gap-2.5 rounded-[12px] bg-[#0F001A] px-4 py-2.5 text-xs font-semibold text-[#EFEFEF] shadow-[0_12px_28px_-6px_rgba(15,0,26,0.45)] ring-2 ring-[#4B0082] hover:bg-[#2C004D] cursor-pointer"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#E8CD00]" aria-hidden="true" />
          <span>Setup: {totalUnset} unset</span>
        </button>
      )}
    </aside>
  );
}
