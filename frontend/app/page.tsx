import { buildDashboardSnapshot } from "@sameer/axiomreach-shared";

import { ControlSurface } from "../components/control-surface";

export default function Page() {
  const snapshot = buildDashboardSnapshot();

  return <ControlSurface snapshot={snapshot} />;
}
