import {
  buildContext,
  buildProductRecommendationEngine,
  ProductRecommendationEngine,
} from "@coveo/headless/product-recommendation";
import { getOrganizationEndpoints } from "@coveo/headless";
import { createContext } from "react";

const applicationId = process.env.COVEO_ORGANIZATION_ID!;
const coveoApiKey = process.env.COVEO_API_KEY!;

const productRecommendationsEngine = buildProductRecommendationEngine({
  configuration: {
    organizationId: applicationId,
    accessToken: coveoApiKey,
    organizationEndpoints: getOrganizationEndpoints(applicationId),
    searchHub: "new search page 2",
  },
});

buildContext(productRecommendationsEngine).set({ products: "catalog" });

export const ProductRecommendationEngineContext =
  createContext<ProductRecommendationEngine>(productRecommendationsEngine);
