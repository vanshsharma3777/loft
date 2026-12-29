import type { ReactNode } from "react";

export default function Workspace({ children }: { children: ReactNode }) {
  return (
    <div className="workspace [--editor-size:14px] compact:[--editor-size:12px] [.largeCode_&]:[--editor-size:16px] my-[20px] grid grid-cols-2 gap-[18px] compact:grid-cols-1
      [&>div]:min-w-0 [&_small]:mb-[10px]!
      [&_.scrollArea]:m-0! [&_.scrollArea]:h-[300px] [&_.scrollArea]:min-h-0! [&_.scrollArea]:w-full! [&_.scrollArea]:resize-none!
      [&_.scrollArea]:[border:1px_solid_var(--edge)]! [&_.scrollArea]:rounded-[2px]! [&_.scrollArea]:bg-panel!
      [&_:is(textarea,.console)]:p-[16px]! [&_:is(textarea,.console)]:[font:var(--editor-size)/1.7_var(--mono),monospace]!
      [&_.scrollArea.console]:[border-left:2px_solid_var(--primary)]! [&_.console]:[overflow-wrap:anywhere]
      [&_.console_p]:[font:inherit]! [&_.console_p]:m-[0_0_12px]! [&_.console_summary]:text-[color:var(--yellow)]!
      compact:[&_.scrollArea]:h-[230px] compact:[&_.code.scrollArea]:text-[12px]! compact:[&_:is(textarea,.console)]:p-[12px]!">
      {children}
    </div>
  );
}
