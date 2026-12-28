import React from "react";
import ReactDOMServer from "react-dom/server";
import App from "./App";

export async function render({ composition }) {
  const html = ReactDOMServer.renderToString(
    <React.StrictMode>
      <App composition={composition} />
    </React.StrictMode>
  );
  const data = JSON.stringify(composition).replace(/</g, "\\u003c");
  const dataScript = `<script>window._uniformPreloadedComposition = ${data};</script>`;
  return { html, dataScript };
}
