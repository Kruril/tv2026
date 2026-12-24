/** Vite : `?inline` renvoie le fichier en data URI base64. */
declare module '*.woff2?inline' {
  const dataUri: string
  export default dataUri
}
