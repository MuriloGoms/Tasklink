import { getMissionType } from "./missionTypes";

export function MissionIcon({ type }) {
  return (
    <div
      aria-hidden="true"
      className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-tl-bd bg-tl-bg text-xs font-semibold"
    >
      {getMissionType(type).abbr}
    </div>
  );
}
