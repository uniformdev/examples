import { CANVAS_DRAFT_STATE, CANVAS_PUBLISHED_STATE } from "@uniformdev/canvas";
import { ProjectMapClient } from "@uniformdev/project-map";

const getState = (preview: boolean | undefined) =>
  process.env.NODE_ENV === "development" || preview
    ? CANVAS_DRAFT_STATE
    : CANVAS_PUBLISHED_STATE;

/** Returns links to the first-level pages of the project map. */
export function getCompositionsForNavigation(preview: boolean) {
  return getCompositionLinks(preview, { depth: 1 });
}

/** Returns links to the news articles below /news in the project map. */
export async function getNewsLinks(preview: boolean) {
  const links = await getCompositionLinks(preview, { path: "/news", depth: 1 });
  return links.filter((link) => link.url !== "/news");
}

async function getCompositionLinks(
  preview: boolean,
  nodeQuery: { path?: string; depth: number }
) {
  if (!process.env.UNIFORM_API_KEY) {
    throw "Uniform API key is not provided. Check your environment variables.";
  }
  if (!process.env.UNIFORM_PROJECT_ID) {
    throw "Uniform Project ID is not provided. Check your environment variables.";
  }
  const projectMapClient = new ProjectMapClient({
    apiKey: process.env.UNIFORM_API_KEY,
    projectId: process.env.UNIFORM_PROJECT_ID,
    apiHost: process.env.UNIFORM_API_HOST ?? process.env.UNIFORM_CLI_BASE_URL,
  });

  const response = await projectMapClient.getNodes({
    state: getState(preview),
    ...nodeQuery,
  });
  return response.nodes
    .filter(
      // excluding nodes that are placeholders
      (node) => node.path && node.type === "composition" && node.compositionId
    )
    .map((node) => {
      return {
        title: node.name,
        url: node.path,
      };
    });
}
