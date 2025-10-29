
import { Status } from "../Components/Status";
import { Tasks } from "../Components/Tasks";

export function OverviewPage() {
  return (
    <div className="space-y-6">
      <Status />
      <Tasks />
    </div>
  );
}

export default OverviewPage;
