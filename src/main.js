import "./style.css";

// Import reveal.js and its styles
import Reveal from "reveal.js";
import "reveal.js/dist/reveal.css";
import "reveal.js/dist/theme/white.css";

// Import reveal.js plugins
import Markdown from "reveal.js/plugin/markdown/markdown.esm.js";
import Highlight from "reveal.js/plugin/highlight/highlight.esm.js";
import Notes from "reveal.js/plugin/notes/notes.esm.js";

// Import highlight.js theme for code blocks
// Use Atom One Dark theme via index.html link to avoid bundling conflicts

// Initialize reveal.js
Reveal.initialize({
  // Presentation settings
  hash: true,
  slideNumber: true,
  progress: true,
  center: true,

  // Transition settings
  transition: "slide", // none/fade/slide/convex/concave/zoom
  transitionSpeed: "default",

  // Display settings
  width: 1920,
  height: 1080,
  margin: 0.1,

  // Plugins
  plugins: [Markdown, Highlight, Notes],
});
