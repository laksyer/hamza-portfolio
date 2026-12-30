import { Check, ClipboardList, Mail, Printer, QrCode, ScanLine } from 'lucide-react'
import type { Language } from '../../data/projects'
import { strings } from '../../i18n/projects'
import { caseStrings } from '../../i18n/projectCaseStudies'
import { DemoShell } from './DemoShell'

const icons = [ClipboardList, Mail, QrCode, ScanLine, Printer]

export function BadgeJourney({ lang }: { lang: Language }) {
  const t = caseStrings[lang]
  return <DemoShell lang={lang} title={t.passTitle} labels={t.passSteps} icons={icons}
    descriptions={strings[lang].flowText} actionLabels={t.passActions}>
    {({ step }) => <div className="case-pass-screen">
      <div className="case-screen-bar"><span aria-hidden="true">● ● ●</span><bdi>PassEvent · DEMO</bdi></div>
      <div className="case-pass-content">
        {step === 0 && <>
          <ClipboardList className="case-screen-icon" size={28} aria-hidden/>
          <h6>{t.form}</h6>
          <div className="case-fake-field"><span>{t.name}</span><strong>{t.attendee}</strong></div>
          <div className="case-fake-field"><span>{t.email}</span><strong>{t.sampleValue}</strong></div>
          <p className="case-success"><Check size={16} aria-hidden/>{t.formReady}</p>
        </>}
        {step === 1 && <>
          <Mail className="case-screen-icon" size={32} aria-hidden/>
          <p className="case-eyebrow">{t.inbox}</p><h6>{t.mailSubject}</h6>
          <p>{t.mailBody}</p><div className="case-mail-attachment"><QrCode size={32} aria-hidden/>{t.ticket}</div>
        </>}
        {step === 2 && <>
          <h6>{t.ticket}</h6><div className="case-ticket"><QrCode size={100} strokeWidth={1.5} aria-hidden/>
            <strong>{t.attendee}</strong></div><p className="case-demo-note">{t.qrNote}</p>
        </>}
        {step === 3 && <>
          <h6>{t.scanner}</h6>
          <div className="case-scan-frame">
            <QrCode size={96} strokeWidth={1.5} aria-hidden/>
            <svg viewBox="0 0 140 140" className="case-scan-overlay" aria-hidden="true">
              <path d="M4 28V4H28 M112 4H136V28 M136 112V136H112 M28 136H4V112" fill="none"/>
              <path className="case-scan-line" d="M12 70H128" fill="none"/>
            </svg>
          </div><p>{t.scanNote}</p><p className="case-demo-note">{t.qrNote}</p>
        </>}
        {step === 4 && <>
          <Printer className="case-screen-icon" size={30} aria-hidden/><h6>{t.printer}</h6>
          <div className="case-printed-badge"><span>{t.badge}</span><strong>{t.attendee}</strong>
            <QrCode size={36} aria-hidden/><small>DEMO</small></div>
          <p className="case-success"><Check size={16} aria-hidden/>{t.badgeReady}</p>
        </>}
      </div>
    </div>}
  </DemoShell>
}
