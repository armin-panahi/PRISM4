const DEFAULT_FORMSPREE_ENDPOINT =
  'https://formspree.io/f/mgayvndb'

const configuredEndpoint =
  import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim()

export const FORMSPREE_ENDPOINT =
  configuredEndpoint || DEFAULT_FORMSPREE_ENDPOINT
