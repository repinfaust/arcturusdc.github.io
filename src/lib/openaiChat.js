// The OpenAI model for the site's own analysis routes (D-SITE-116). The model and its request
// settings change together: gpt-6-luna rejects a temperature unless reasoning is off, and older
// models reject reasoning_effort. So the model isn't read from an environment variable.
export const OPENAI_CHAT = { model: 'gpt-6-luna', reasoning_effort: 'none', temperature: 0.2 };
