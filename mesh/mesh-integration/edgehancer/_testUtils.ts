import {
  DataResourceFetchContext,
  EdgehancerMergedDataType,
  MergedDataType,
  PreRequestEdgehancerContext,
  PreRequestEdgehancerDataResourceContext,
  RequestEdgehancerContext,
} from '@uniformdev/mesh-edgehancer-sdk';
import { vi } from 'vitest';

/** Mocks out a pre-request hook input context */
export function setupTestPreRequestHookContext(
  context: Partial<PreRequestEdgehancerContext>
): PreRequestEdgehancerContext {
  return {
    dataResources: [],
    fetchContext: 'normal',
    ...context,
  };
}

/** Mocks out a pre-request hook batch item */
export function setupTestPreRequestDataResourceContext(
  partial?: Partial<EdgehancerMergedDataType>
): PreRequestEdgehancerDataResourceContext {
  return {
    dataResource: setupTestDataResourceDefinition(partial),
  };
}

/** Mocks out a request hook input context */
export function setupTestRequestHookContext({
  batchPartials,
  fetchContext,
}: {
  batchPartials: Array<Partial<MergedDataType>>;
  fetchContext?: DataResourceFetchContext;
}): RequestEdgehancerContext {
  return {
    dataResources: batchPartials.map((partial) => ({
      dataResource: { ...setupTestDataResourceDefinition(), ...partial },
    })),
    fetchContext: fetchContext ?? 'normal',
  };
}

/** Mocks out a test data resource definition */
export function setupTestDataResourceDefinition(partial?: Partial<MergedDataType>): MergedDataType {
  return {
    connectorType: 'test',
    method: 'GET',
    archetype: 'default',
    url: 'https://httpbin.org/anything',
    displayName: 'Test Data Resource',
    id: 'test-data-resource',
    ...partial,
  };
}

/** Sets up a fetch interceptor on a specific origin and path to return a provided JSON response */
export function setupFetchInterceptor(origin: string, path: string, responseJson: unknown) {
  // Replaces the global `fetch` so only the expected origin and path resolve; any other request throws.
  const expected = new URL(origin + path);
  const sortedQuery = (u: URL) => [...u.searchParams.entries()].sort().toString();

  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: RequestInfo | URL) => {
      const url = new URL(
        typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url
      );
      const matches =
        url.origin === expected.origin &&
        url.pathname === expected.pathname &&
        sortedQuery(url) === sortedQuery(expected);
      if (!matches) {
        throw new Error(`net connect disabled — unexpected fetch to ${url.href}`);
      }
      return new Response(JSON.stringify(responseJson), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    })
  );
}
