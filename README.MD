# Uniform Examples

This repo contains various examples to facilitate your getting-started experience with Uniform capabilities, such as Uniform Context, Uniform Canvas, and Uniform Mesh.

> ‼️ For a more complete starter kit, consider looking at the [Component Starter Kit](https://github.com/uniformdev/component-starter-kit-next-approuter) instead. It contains essential set of components you need to start building personalized web experiences with Uniform. Built with TailwindCSS, React, and Next.js 16 App Router.

## Basic app starters

These starters don't have a lot of functionality, they are single page, single component sort of "hello world" starters typically used to learn the essentials of Uniform SDK and be used as a starting point for the greenfield projects. Preview, personalization and A/B testing is enabled on all of these starters.

- Recommended start -> [Hello world starter for Next.js 16 App Router](./examples/nextjs-app-router) - the latest Next.js App Router Starter.
- [Hello world starter for Next.js Page Router](./examples/nextjs-starter) - essential 1 page, 1 component starter.
- [React Vite SSR starter](./examples/react-vite-ssr) - basic React Vite starter with Uniform SDK pre-configured using server-side rendering.
- [Hello world starter for Angular](./examples/angular-starter) - essential 1 page, 1 component starter for Angular with full featured support for personalization and A/B testing as well as Uniform Canvas and CMS.
- [Svelte / Sveltekit Starter](./examples/sveltekit-starter/) - a SvelteKit application integrated with Uniform's visual composition and personalization platform. This starter demonstrates how to build component-driven pages with visual editing capabilities and edge-side personalization.
- [Nuxt hello world starter](./examples/nuxtjs-starter) - essential 1 page, 1 component starter, recommended baseline for new projects using Nuxt. The starter is available to be installed via `npx @uniformdev/cli@latest new`.
- [iOS Swift example without personalization](./mobile/swift-ios-canvas-only/) - simple 1 page app with 3 slides carousel, with parameters mappings to Uniform composition

## Mesh examples

These starters are created to accelerate your learning and development of a new extension to Uniform: 

- [Generic new integration starter](./mesh/mesh-integration/) is provided to streamline your first mesh integration development experience. See [the docs here](https://docs.uniform.app/docs/integrations/mesh-integrations/custom-integrations) for info on how to extend Uniform Mesh.
- 🆕 [New CMS integration starter](./mesh/cms-integration-starter/) implements an essential external CMS integration using a mocked CMS API. If you are building a content integration (for CMS or any content repository), this is a great starting point.
- [Custom parameters/fields example](./mesh/custom-parameters/) shows how to extend the standard set of parameter or field types. This may not be a full-fledge integration but if you need a custom UX on top of a parameter or a field, it's a great starting point with plenty of examples.
- 🆕  [Editor tools example](./mesh/editortools) shows how to extend Canvas editor's siderail with custom functionality using an example of a composition copy functionality.

## Feature starters

These starters focus on specific Uniform feature and capabilities:

- [Localization-specific Next.js starter for App Router](./examples/nextjs-app-router-localization-starter) - essential localization enabled starter for Next.js with app router and React Server Components.
- [Localization-specific Next.js starter for Page Router](./examples/nextjs-page-router-localization-starter) - essential localization enabled starter for Next.js.
- 🆕 [Automations starter](./examples/uniform-automations-starter) - Next.js hello-world site plus worked examples of authoring and deploying Uniform Automations (event, schedule, webhook, AI tool, and Scout workflow). See the related docs [here](https://docs.uniform.app/docs/guides/automations).

## Starters pre-wired with search integrations

- [Next.js starter for Algolia](./examples/algolia-starter) - Next.js starter that contains Algolia instant search components pre-wired to be managed in Uniform, see more docs [here](https://docs.uniform.app/docs/integrations/search/algolia/algolia-components).

- [Next.js starter for Uniform Search](./examples/uniform-search-starter) - Next.js starter that contains Uniform search components pre-wired to be managed in Uniform, see more docs [here](https://docs.uniform.app/docs/get-started/capabilities/search).

## Uniform Context examples

These starters are enabled with edge-side personalization SDK using only Uniform Context, without visual experience capability (Canvas):

- [For Akamai using Edge Workers](./examples/context-edge-akamai/)
- [For Cloudflare using Workers](./examples/context-edge-cloudflare-worker/)
- [For Netlify using Edge Functions](./examples/context-edge-netlify/)
- [For Vercel using Edge Middleware](./examples/context-edge-vercel/)

