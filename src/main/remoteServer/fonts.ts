/** Polices de l'app téléphone (sous-ensemble latin), partagées avec l'app PC et servies sous /fonts/. */
import display from '../../renderer/src/assets/fonts/bricolage-grotesque-latin-wght-normal.woff2?inline'
import text from '../../renderer/src/assets/fonts/inter-latin-wght-normal.woff2?inline'

const decode = (dataUri: string): Buffer =>
  Buffer.from(dataUri.slice(dataUri.indexOf(',') + 1), 'base64')

export const FONT_FILES: ReadonlyMap<string, Buffer> = new Map([
  ['/fonts/display.woff2', decode(display)],
  ['/fonts/text.woff2', decode(text)]
])
