import type { TemplateDefinition } from '@/types'
import { meridian } from './definitions/meridian'
import { atlas } from './definitions/atlas'
import { slate } from './definitions/slate'
import { circuit } from './definitions/circuit'
import { sprout } from './definitions/sprout'
import { metro } from './definitions/metro'
import { summit } from './definitions/summit'
import { pulse } from './definitions/pulse'
import { chronicle } from './definitions/chronicle'
import { duotone } from './definitions/duotone'
import { forge } from './definitions/forge'
import { canvas } from './definitions/canvas'

export const TEMPLATE_REGISTRY: Record<string, TemplateDefinition> = {
  meridian,
  atlas,
  slate,
  circuit,
  sprout,
  metro,
  summit,
  pulse,
  chronicle,
  duotone,
  forge,
  canvas,
}

export const TEMPLATE_LIST: TemplateDefinition[] = Object.values(TEMPLATE_REGISTRY)

export function getTemplate(id: string): TemplateDefinition {
  return TEMPLATE_REGISTRY[id] ?? meridian
}
