import {
  buildSearchEngine,
  getOrganizationEndpoints,
  SearchEngine,
  buildContext,
} from "@coveo/headless";
import { createContext } from "react";

const applicationId = process.env.COVEO_ORGANIZATION_ID!;
const coveoApiKey = process.env.COVEO_API_KEY!;

export const headlessEngine = buildSearchEngine({
  configuration: {
    organizationId: applicationId,
    accessToken: coveoApiKey,
    organizationEndpoints: getOrganizationEndpoints(applicationId),
  },
});

buildContext(headlessEngine).add("products", "catalog");

export const HeadlessEngineContext =
  createContext<SearchEngine>(headlessEngine);
