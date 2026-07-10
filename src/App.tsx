import { Routes, Route } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { Dashboard } from '@/pages/Dashboard/Dashboard'
import { ProfileEditor } from '@/pages/ProfileEditor/ProfileEditor'
import { SavedResumes } from '@/pages/SavedResumes/SavedResumes'
import { NewResumeWizard } from '@/pages/NewResumeWizard/NewResumeWizard'
import { Builder } from '@/pages/Builder/Builder'
import { TemplateGallery } from '@/pages/TemplateGallery/TemplateGallery'
import { Settings } from '@/pages/Settings/Settings'
import { PrintView } from '@/pages/PrintView/PrintView'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/profile" element={<ProfileEditor />} />
        <Route path="/resumes" element={<SavedResumes />} />
        <Route path="/resumes/new" element={<NewResumeWizard />} />
        <Route path="/builder/:resumeId" element={<Builder />} />
        <Route path="/templates" element={<TemplateGallery />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="/print/:resumeId" element={<PrintView />} />
    </Routes>
  )
}
