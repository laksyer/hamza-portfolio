import { useId, useState } from 'react'
import { CalendarDays, Check, Database, Filter, ListFilter, RotateCcw } from 'lucide-react'
import type { Language } from '../../data/projects'
import { demoEvents, demoReferenceDate } from '../../data/projectCaseStudies'
import { caseStrings } from '../../i18n/projectCaseStudies'
import { DemoShell } from './DemoShell'

const icons = [Database, CalendarDays, Filter, ListFilter]

export function EventJourney({ lang }: { lang: Language }) {
  const t = caseStrings[lang]
  const uid = useId()
  const [date, setDate] = useState(demoReferenceDate)
  const [category, setCategory] = useState('all')
  const [period, setPeriod] = useState('upcoming')
  // ISO dates compare consistently, independently of the visitor's timezone.
  const validDate = date >= '2026-01-01' && date <= '2027-12-31'
  const dated = demoEvents.filter(event => validDate && (period === 'upcoming' ? event.date >= date : event.date < date))
  const selected = dated.filter(event => category === 'all' || event.category === category)
  const displayDate = (value: string) => new Intl.DateTimeFormat(lang, {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
  }).format(new Date(value + 'T12:00:00Z'))

  return <DemoShell lang={lang} title={t.eventTitle} labels={t.eventSteps} descriptions={t.eventText} icons={icons}>
    {({ step, pause }) => <div className="case-event-screen">
      <div className="case-screen-bar"><span aria-hidden="true">● ● ●</span><bdi>TekAfrika · DEMO</bdi></div>
      <div className="case-event-controls">
        <label htmlFor={uid + '-date'}>{t.referenceDate}</label>
        <input id={uid + '-date'} type="date" value={date} min="2026-01-01" max="2027-12-31" required
          aria-invalid={!validDate} aria-describedby={!validDate ? uid + '-error' : undefined}
          onChange={event => { pause(); setDate(event.target.value) }}/>
        <label htmlFor={uid + '-period'}>{t.period}</label>
        <select id={uid + '-period'} value={period} onChange={event => { pause(); setPeriod(event.target.value) }}>
          <option value="upcoming">{t.upcoming}</option><option value="past">{t.past}</option>
        </select>
        <label htmlFor={uid + '-category'}>{t.category}</label>
        <select id={uid + '-category'} value={category} onChange={event => { pause(); setCategory(event.target.value) }}>
          <option value="all">{t.all}</option><option value="media">{t.media}</option><option value="coverage">{t.coverage}</option>
        </select>
      </div>
      <div className="case-event-result">
        {!validDate && <p id={uid + '-error'} role="alert" className="case-empty">{t.dateError}</p>}
        <div className="case-rule"><Filter size={16} aria-hidden/><span>{t.rule}: {period === 'upcoming' ? t.dateRule : t.pastRule}</span></div>
        <h6>{step === 0 ? t.source : step === 3 ? t.agenda : t.eventSteps[step]}</h6>
        <ul className="case-event-list">
          {(step === 0 ? demoEvents : step === 1 ? dated : selected).map(event => <li key={event.id}>
            <CalendarDays size={19} aria-hidden/>
            <div><strong>{t.example} <bdi>{event.id}</bdi></strong><time dateTime={event.date}>{displayDate(event.date)}</time></div>
            <span>{t[event.category]}</span>{step === 3 && <Check size={16} aria-hidden/>}
          </li>)}
        </ul>
        {(step === 1 ? dated : step >= 2 ? selected : demoEvents).length === 0 && <p className="case-empty">{t.empty}</p>}
        <p className="case-result-count" role="status" aria-atomic="true">
          {t.results}: {step === 0 ? demoEvents.length : step === 1 ? dated.length : selected.length} / {demoEvents.length}
        </p>
        <button className="case-reset" type="button" onClick={() => {
          pause(); setDate(demoReferenceDate); setCategory('all'); setPeriod('upcoming')
        }}><RotateCcw size={15} aria-hidden/>{t.reset}</button>
        <p className="case-demo-note">{t.liveNote}</p>
      </div>
    </div>}
  </DemoShell>
}
