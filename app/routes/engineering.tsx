import { AgentPicture } from "../components/agent-picture";
import { PathPage } from "../components/path-page";
import { engineeringPath, lessonsIn } from "../curriculum";

export default function Engineering() {
  return (
    <PathPage
      path={engineeringPath}
      title="AI-assisted engineering"
      about="Get the right result from a coding agent, check its work, and explain your choices. For working engineers."
      picture={<AgentPicture />}
      heading="The lessons"
      intro={`${lessonsIn(engineeringPath).length} lessons in ${engineeringPath.modules.length} modules. Each lesson is one session of 30 to 45 minutes. Open any lesson, in any order.`}
    />
  );
}
