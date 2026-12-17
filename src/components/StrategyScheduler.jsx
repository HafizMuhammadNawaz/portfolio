import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  Mail,
  MessageCircle,
  ShieldCheck,
  User,
  Video,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { profile, services } from '../data/portfolioData'

const NOW = new Date()
const TODAY_START = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate())
const TOMORROW = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate() + 1)

const WEEKDAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
const TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '07:00 PM',
  '08:30 PM',
]

const PLATFORMS = [
  { id: 'Google Meet', label: 'Google Meet', icon: Video, color: 'text-emerald-600' },
  { id: 'Zoom Meeting', label: 'Zoom Meeting', icon: Video, color: 'text-blue-600' },
  { id: 'WhatsApp Call', label: 'WhatsApp Call', icon: MessageCircle, color: 'text-emerald-600' },
]

const DURATIONS = ['15 Min Discovery', '30 Min Technical Scoping']

const BOOKING_TOPICS = [
  ...services.map((s) => ({ title: s.title, timeline: s.timeline })),
  { title: 'General Discovery Call', timeline: '15 - 30 Mins Free' },
]

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function buildCalendarDays(viewYear, viewMonth) {
  const firstOfMonth = new Date(viewYear, viewMonth, 1)
  // Convert Sun=0..Sat=6 to Mon=0..Sun=6
  const startOffset = (firstOfMonth.getDay() + 6) % 7
  const gridStart = new Date(viewYear, viewMonth, 1 - startOffset)
  const cells = []
  for (let i = 0; i < 35; i += 1) {
    const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i)
    cells.push({
      date,
      inCurrentMonth: date.getMonth() === viewMonth,
      isPast: date < TODAY_START,
      isToday: isSameDay(date, TODAY_START),
    })
  }
  return cells
}

/**
 * Interactive 4-step Strategy Meeting booking widget matching the reference calendar UI.
 */
export default function StrategyScheduler({ selectedTopic, onSelectTopic }) {
  const [platform, setPlatform] = useState('Google Meet')
  const [duration, setDuration] = useState('30 Min Technical Scoping')
  const [viewMonthDate, setViewMonthDate] = useState(
    () => new Date(TOMORROW.getFullYear(), TOMORROW.getMonth(), 1),
  )
  const [selectedDate, setSelectedDate] = useState(TOMORROW)
  const [selectedSlot, setSelectedSlot] = useState('03:30 PM')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [agenda, setAgenda] = useState('')
  const [error, setError] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  const viewYear = viewMonthDate.getFullYear()
  const viewMonth = viewMonthDate.getMonth()

  const calendarCells = useMemo(
    () => buildCalendarDays(viewYear, viewMonth),
    [viewYear, viewMonth],
  )

  const monthHeading = viewMonthDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })

  const formattedSelectedDate = selectedDate.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  const handlePrevMonth = () => {
    setViewMonthDate(new Date(viewYear, viewMonth - 1, 1))
  }

  const handleNextMonth = () => {
    setViewMonthDate(new Date(viewYear, viewMonth + 1, 1))
  }

  const handleToday = () => {
    setViewMonthDate(new Date(TODAY_START.getFullYear(), TODAY_START.getMonth(), 1))
    setSelectedDate(TODAY_START)
  }

  const handleConfirm = (event) => {
    event.preventDefault()
    if (!name.trim()) {
      setError('Please enter your full name.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work or personal email address.')
      return
    }
    setError('')
    setConfirmed(true)
  }

  return (
    <section id="schedule-session" className="border-t border-slate-200 bg-sky-50/30 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">
            REAL-TIME BOOKING
          </p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
            Schedule a Strategy Session
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-black sm:text-base">
            Lock in a calendar slot directly with {profile.fullName} to discuss ML pipelines,
            AI workflows, or technical challenges.
          </p>
        </div>

        <div
          id="calendar-widget"
          className="relative mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-100/50 blur-3xl"
          />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-3.5 py-1.5 font-mono text-xs font-semibold text-cyan-700">
              <Calendar className="h-3.5 w-3.5" />
              DIRECT 1-ON-1 CONSULTATION
            </span>

            <h3 className="mt-4 text-2xl font-extrabold text-black sm:text-3xl">
              Schedule a Strategy Meeting
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">
              Pick a date from the calendar, choose your preferred meeting platform, and discuss
              your ML model, Generative AI workflow, or FastAPI deployment directly with{' '}
              {profile.fullName}.
            </p>

            <form onSubmit={handleConfirm} noValidate className="mt-8 space-y-8">
              {/* Step 1: Select Service or Topic */}
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-black">
                  1. SELECT SERVICE OR TOPIC
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {BOOKING_TOPICS.map((topic) => {
                    const active = selectedTopic === topic.title
                    return (
                      <button
                        key={topic.title}
                        type="button"
                        onClick={() => {
                          onSelectTopic(topic.title)
                          setConfirmed(false)
                        }}
                        className={`rounded-2xl border px-4 py-3.5 text-left transition ${
                          active
                            ? 'border-cyan-500 bg-cyan-50/40 ring-1 ring-cyan-500/30'
                            : 'border-slate-200 bg-white hover:border-blue-300'
                        }`}
                      >
                        <p className="text-sm font-bold text-black">{topic.title}</p>
                        <p className="mt-1 font-mono text-xs text-slate-600">{topic.timeline}</p>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Step 2: Meeting Platform & Duration */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-black">
                    2. MEETING PLATFORM
                  </p>
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    {PLATFORMS.map((item) => {
                      const Icon = item.icon
                      const active = platform === item.id
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setPlatform(item.id)
                            setConfirmed(false)
                          }}
                          className={`flex flex-col items-center justify-center gap-1.5 rounded-2xl border px-3 py-4 text-center transition ${
                            active
                              ? 'border-cyan-500 bg-cyan-50/40 ring-1 ring-cyan-500/30'
                              : 'border-slate-200 bg-white hover:border-blue-300'
                          }`}
                        >
                          <Icon className={`h-5 w-5 ${item.color}`} />
                          <span className="text-xs font-bold text-black sm:text-sm">
                            {item.label}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-black">
                    DURATION
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {DURATIONS.map((item) => {
                      const active = duration === item
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => {
                            setDuration(item)
                            setConfirmed(false)
                          }}
                          className={`rounded-2xl border px-4 py-4 text-center text-xs font-bold transition sm:text-sm ${
                            active
                              ? 'border-cyan-500 bg-cyan-50/40 text-black ring-1 ring-cyan-500/30'
                              : 'border-slate-200 bg-white text-black hover:border-blue-300'
                          }`}
                        >
                          {item}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Step 3: Select Date & Time Slot (Full Calendar) */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-black">
                    3. SELECT DATE &amp; TIME SLOT (FULL CALENDAR)
                  </p>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cyan-700">
                    <Globe className="h-3.5 w-3.5" />
                    Timezone: {profile.timezone}
                  </span>
                </div>

                <div className="mt-3 grid gap-6 rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 lg:grid-cols-12">
                  {/* Calendar Left */}
                  <div className="lg:col-span-7 lg:border-r lg:border-slate-200 lg:pr-6">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h4 className="text-lg font-extrabold text-black">{monthHeading}</h4>
                        <p className="font-mono text-xs text-slate-500">
                          Choose any open date on the calendar
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handlePrevMonth}
                          aria-label="Previous month"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-black transition hover:bg-slate-50"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={handleToday}
                          className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-black transition hover:bg-slate-50"
                        >
                          Today
                        </button>
                        <button
                          type="button"
                          onClick={handleNextMonth}
                          aria-label="Next month"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-black transition hover:bg-slate-50"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-7 gap-2 text-center">
                      {WEEKDAYS.map((day) => (
                        <span
                          key={day}
                          className="font-mono text-[11px] font-semibold text-slate-500"
                        >
                          {day}
                        </span>
                      ))}

                      {calendarCells.map((cell) => {
                        const isSelected = isSameDay(cell.date, selectedDate)
                        const disabled = !cell.inCurrentMonth || cell.isPast
                        return (
                          <button
                            key={cell.date.toISOString()}
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                              setSelectedDate(cell.date)
                              setConfirmed(false)
                            }}
                            className={`flex h-12 flex-col items-center justify-center rounded-xl text-xs font-bold transition ${
                              isSelected
                                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-blue-500/25'
                                : disabled
                                  ? 'cursor-not-allowed text-slate-300'
                                  : cell.isToday
                                    ? 'border-2 border-cyan-500 bg-white text-cyan-700 hover:bg-cyan-50'
                                    : 'bg-white text-black hover:bg-sky-50'
                            }`}
                          >
                            <span>{cell.date.getDate()}</span>
                            {cell.isToday && !isSelected && (
                              <span className="font-mono text-[9px] font-bold leading-none text-cyan-600">
                                TODAY
                              </span>
                            )}
                          </button>
                        )
                      })}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                        Selected Date
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full border-2 border-cyan-500" />
                        Today
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                        Available
                      </span>
                    </div>
                  </div>

                  {/* Time Slots & Summary Right */}
                  <div className="flex flex-col justify-between lg:col-span-5">
                    <div>
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-700">
                        SELECTED APPOINTMENT DAY
                      </p>
                      <p className="mt-1.5 flex items-center gap-2 text-lg font-extrabold text-black">
                        <Calendar className="h-4 w-4 text-cyan-600" />
                        <span>{formattedSelectedDate}</span>
                      </p>

                      <div className="mt-5 flex items-center justify-between">
                        <span className="font-mono text-xs font-bold uppercase tracking-wider text-black">
                          AVAILABLE TIME SLOTS
                        </span>
                        <span className="font-mono text-xs text-slate-500">{profile.timezone}</span>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-2.5">
                        {TIME_SLOTS.map((slot) => {
                          const active = selectedSlot === slot
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => {
                                setSelectedSlot(slot)
                                setConfirmed(false)
                              }}
                              className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 font-mono text-xs font-semibold transition ${
                                active
                                  ? 'border-cyan-500 bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm'
                                  : 'border-slate-200 bg-white text-black hover:border-blue-300'
                              }`}
                            >
                              <span>{slot}</span>
                              <Clock className="h-3.5 w-3.5 opacity-80" />
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-xs">
                      <div className="flex items-center justify-between py-1">
                        <span className="text-slate-600">Meeting Session:</span>
                        <span className="font-bold text-black">{duration}</span>
                      </div>
                      <div className="flex items-center justify-between py-1">
                        <span className="text-slate-600">Platform:</span>
                        <span className="font-bold text-cyan-700">{platform}</span>
                      </div>
                      <div className="flex items-center justify-between py-1">
                        <span className="text-slate-600">Timezone:</span>
                        <span className="font-bold text-black">{profile.timezone}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 4: Your Details & Meeting Agenda */}
              <div className="border-t border-slate-200 pt-7">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-black">
                  4. YOUR DETAILS &amp; MEETING AGENDA
                </p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="booking-name" className="block text-xs font-semibold text-black">
                      Full Name <span className="text-cyan-600">*</span>
                    </label>
                    <div className="relative mt-2">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="booking-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value)
                          setError('')
                        }}
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-3 pl-10 pr-4 text-sm text-black placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-semibold text-black"
                    >
                      Work / Personal Email <span className="text-cyan-600">*</span>
                    </label>
                    <div className="relative mt-2">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="booking-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          setError('')
                        }}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-3 pl-10 pr-4 text-sm text-black placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="booking-agenda" className="block text-xs font-semibold text-black">
                    Meeting Agenda / Project Overview (Optional)
                  </label>
                  <textarea
                    id="booking-agenda"
                    rows={3}
                    value={agenda}
                    onChange={(e) => setAgenda(e.target.value)}
                    placeholder="Briefly describe what you'd like to discuss (e.g. ML modeling, LangChain/RAG chatbot, n8n automation, or AI/ML Engineer role)..."
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/60 p-4 text-sm text-black placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:outline-none"
                  />
                </div>

                {error && <p className="mt-3 text-xs font-semibold text-rose-600">{error}</p>}

                {confirmed && (
                  <div
                    role="status"
                    className="mt-4 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div>
                      <p className="font-bold">
                        Strategy session requested for {formattedSelectedDate} at {selectedSlot} (
                        {profile.timezone})
                      </p>
                      <p className="mt-1 text-xs">
                        Topic: <strong>{selectedTopic}</strong> · Platform:{' '}
                        <strong>{platform}</strong> ({duration}). To finalize directly, you can also
                        email {profile.email}.
                      </p>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <p className="inline-flex items-center gap-2 text-xs font-medium text-slate-600">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    100% Free consultation • No obligation • Instant confirmation
                  </p>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition hover:from-cyan-600 hover:to-blue-700 sm:w-auto"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Confirm &amp; Schedule Meeting</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
