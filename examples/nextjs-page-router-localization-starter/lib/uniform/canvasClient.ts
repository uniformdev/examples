import { CANVAS_DRAFT_STATE, CANVAS_PUBLISHED_STATE } from "@uniformdev/canvas";
import { ProjectMapClient } from "@uniformdev/project-map";

export const getState = (preview: boolean | undefined) =>
  process.env.NODE_ENV === "development" || preview
    ? CANVAS_DRAFT_STATE
    : CANVAS_PUBLISHED_STATE;

export const projectMapClient = new ProjectMapClient({
  apiKey: process.env.UNIFORM_API_KEY,
  apiHost: process.env.UNIFORM_CLI_BASE_URL || "https://uniform.app",
  projectId: process.env.UNIFORM_PROJECT_ID,
  bypassCache: true,
});

// getting the first level nodes of composition type from project map
export async function getCompositionsForNavigation(preview: boolean) {
  const response = await projectMapClient.getNodes({
    state: getState(preview),
    depth: 1,
  });
  return response.nodes
    .filter(
      (node) => node.path && node.type === "composition" && node.compositionId
    )
    .map((node) => {
      return {
        title: node.name,
        url: node.path,
      };
    });
}
