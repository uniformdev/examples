import PageComposition from "@/components/PageComposition";
import { withUniformGetServerSideProps } from "@uniformdev/canvas-next/route";
import { CANVAS_DRAFT_STATE, CANVAS_PUBLISHED_STATE } from "@uniformdev/canvas";
import {
  getCompositionsForNavigation,
  getNewsLinks,
} from "@/lib/uniform/canvasClient";

// IMPORTANT: this starter is using SSR mode by default for simplicity. SSG mode can be enabled, please check Uniform docs here: https://docs.uniform.app/docs/guides/composition/routing#project-map-with-uniform-get-server-side-props-and-with-uniform-get-static-props
export const getServerSideProps = withUniformGetServerSideProps({
  // fetching draft composition in dev mode for convenience
  requestOptions: {
    state:
      process.env.NODE_ENV === "development"
        ? CANVAS_DRAFT_STATE
        : CANVAS_PUBLISHED_STATE,
  },
  handleComposition: async ({ compositionApiResponse }, { preview }, _defaultHandler) => {
    const { composition } = compositionApiResponse || {};
    const navLinks = await getCompositionsForNavigation(preview);
    const newsLinks =
      composition?.type === "newsLandingPage" ? await getNewsLinks(preview) : [];
    return {
      props: {
        data: composition,
        navLinks,
        newsLinks,
      },
    };
  },
});

export default PageComposition;
