import type { DesignConfig, Resume, TemplateDefinition } from '@/types'
import { TEMPLATE_LIST } from '@/templates/registry'
import { ACCENT_PALETTES } from '@/data/accentPalettes'
import { FONT_PAIRINGS } from '@/data/fontPairings'
import { TemplateThumbnail } from '@/components/gallery/TemplateThumbnail'
import { SegmentedControl } from '@/components/ui/SegmentedControl'

interface DesignPanelProps {
  resume: Resume
  template: TemplateDefinition
  onChange: (design: DesignConfig) => void
  onPreviewDesign?: (design: DesignConfig | null) => void
}

const CREATIVE_LEVELS: DesignConfig['creativeLevel'][] = ['conservative', 'balanced', 'bold']
const DENSITIES: DesignConfig['density'][] = ['compact', 'normal', 'roomy']
const DATE_FORMATS: DesignConfig['dateFormat'][] = ['MMM YYYY', 'MM/YYYY', 'YYYY']

export function DesignPanel({ resume, template, onChange, onPreviewDesign }: DesignPanelProps) {
  const { design } = resume

  function patch(partial: Partial<DesignConfig>) {
    onChange({ ...design, ...partial })
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="text-sm font-medium text-app-ink">Template</h3>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {TEMPLATE_LIST.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-label={`Use ${t.name} template`}
              title={t.name}
              onMouseEnter={() => onPreviewDesign?.({ ...design, templateId: t.id, accentId: t.defaultAccentId })}
              onFocus={() => onPreviewDesign?.({ ...design, templateId: t.id, accentId: t.defaultAccentId })}
              onMouseLeave={() => onPreviewDesign?.(null)}
              onBlur={() => onPreviewDesign?.(null)}
              onClick={() => patch({ templateId: t.id, accentId: t.defaultAccentId })}
              className={`flex flex-col items-center gap-1 rounded-lg border p-2 ${
                design.templateId === t.id
                  ? 'border-app-accent bg-app-accent-soft'
                  : 'border-app-border hover:bg-app-surface-subtle'
              }`}
            >
              <TemplateThumbnail resume={resume} template={t} scale={0.12} />
              <span className="text-[10px] font-medium text-app-ink">{t.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium text-app-ink">Accent color</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {ACCENT_PALETTES.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => patch({ accentId: a.id })}
              aria-label={a.name}
              title={a.name}
              className={`h-7 w-7 rounded-full border-2 ${
                design.accentId === a.id ? 'border-app-ink' : 'border-transparent'
              }`}
              style={{ backgroundColor: a.accent }}
            />
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium text-app-ink">Font pairing</h3>
        <select
          value={design.fontPairingId ?? ''}
          onChange={(e) => patch({ fontPairingId: e.target.value === '' ? null : e.target.value })}
          className="mt-2 w-full rounded-lg border border-app-border px-3 py-2 text-sm text-app-ink"
        >
          <option value="">Template default</option>
          {[template.fontPairing.id, ...template.altFontPairings].map((id) => (
            <option key={id} value={id}>
              {FONT_PAIRINGS[id]?.id ?? id}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h3 className="text-sm font-medium text-app-ink">Creative level</h3>
        <SegmentedControl
          value={design.creativeLevel}
          options={CREATIVE_LEVELS}
          onChange={(creativeLevel) => patch({ creativeLevel })}
        />
      </div>

      <div>
        <h3 className="text-sm font-medium text-app-ink">Density</h3>
        <SegmentedControl
          value={design.density}
          options={DENSITIES}
          onChange={(density) => patch({ density })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="text-sm font-medium text-app-ink">Date format</h3>
          <select
            value={design.dateFormat}
            onChange={(e) => patch({ dateFormat: e.target.value as DesignConfig['dateFormat'] })}
            className="mt-2 w-full rounded-lg border border-app-border px-3 py-2 text-sm text-app-ink"
          >
            {DATE_FORMATS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>
        <div>
          <h3 className="text-sm font-medium text-app-ink">Page limit</h3>
          <select
            value={design.pageLimit ?? ''}
            onChange={(e) =>
              patch({
                pageLimit: e.target.value === '' ? null : (Number(e.target.value) as 1 | 2),
              })
            }
            className="mt-2 w-full rounded-lg border border-app-border px-3 py-2 text-sm text-app-ink"
          >
            <option value="">No limit</option>
            <option value={1}>1 page</option>
            <option value={2}>2 pages</option>
          </select>
        </div>
      </div>
    </div>
  )
}
