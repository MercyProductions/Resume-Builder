import type { DesignConfig, Id } from './resume'

export interface AppSettings {
  paperSize: 'letter' | 'a4'
  defaultDateFormat: DesignConfig['dateFormat']
  defaultTemplateId: string
  lastOpenedResumeId: Id | null
}
