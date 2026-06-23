import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './studio/schemas';

// Avoid using process.env in client-side code to prevent ReferenceError: process is not defined
const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID || 'bo4u2sgn';
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';

export default defineConfig({
  name: 'default',
  title: 'Portfolio Studio',
  projectId,
  dataset,
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
});
