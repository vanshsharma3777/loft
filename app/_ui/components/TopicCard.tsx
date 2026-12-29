import type { ReactNode } from "react";

export default function TopicCard({ children }: { children: ReactNode }) {
  return (
    <div className="topicCard relative flex flex-col gap-[8px] motion-safe:[transition:transform_.2s] motion-safe:hover:[transform:translateY(-6px)]
      [&>.topic]:flex [&>.topic]:flex-col [&>.topic]:flex-1 [&>.topic]:bg-(--topic-fill) [&>.topic]:p-[24px] compact:[&>.topic]:p-[16px] [&>.topic_p]:text-[14px]! [&>.topic]:rounded-[22px] [&>.topic]:[border:1px_solid_var(--card-edge)]! [&>.topic]:[backdrop-filter:blur(20px)_saturate(160%)] [&>.topic]:shadow-(--card-shadow)! [&>.topic]:[transition:border-color_.25s,box-shadow_.25s]!
      [&:hover>a.topic]:border-(--card-hover-edge)! [&>a.topic:focus-visible]:border-(--card-hover-edge)! [&:hover>a.topic]:shadow-(--card-hover-shadow)! [&>a.topic:focus-visible]:shadow-(--card-hover-shadow)!
      [&>.mark]:absolute [&>.mark]:top-[21px] [&>.mark]:right-[24px] [&_.mark_button]:text-[11px]! [&_.mark_button]:px-[8px]! [&_.mark_button]:py-[4px]! [&_.mark_button]:min-h-0 [&_.mark_button]:gap-[6px] [&_.mark_button]:backdrop-blur-[12px] [&_.mark_button]:shadow-[inset_0_1px_0_#fff3]
      [&_.mark>button]:rounded-[999px]! [&_.mark>button]:bg-(--secondary-hover)! [&_.mark_button_span]:size-[12px] [&_.mark_button_span]:border-[1px]! [&_.mark_button_span]:text-[9px] [&_.mark_button_span]:leading-[10px]!">
      {children}
    </div>
  );
}
