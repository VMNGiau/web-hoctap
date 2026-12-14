import { useEffect, useRef, useState } from 'react'
import type {
  EnglishDrillItem,
  EnglishListeningSection,
  EnglishReadingPassage,
  EnglishReviewData,
  EnglishUnitData,
} from '../types/course'
import { soundFX } from '../lib/sound'
import { deleteAudioTrack, loadAudioTrack, saveAudioTrack } from '../lib/audioStore'
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  FileAudio,
  FileText,
  Headphones,
  MessageSquare,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Trash2,
  Upload,
  Volume2,
  XCircle,
} from 'lucide-react'

function speakEn(text: string, onEnd?: () => void) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = 'en-US'
    utter.rate = 0.94
    if (onEnd) {
      utter.onend = onEnd
      utter.onerror = onEnd
    }
    window.speechSynthesis.speak(utter)
  } catch {
    onEnd?.()
  }
}

function stopSpeak() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    window.speechSynthesis.cancel()
  } catch {
    // ignore
  }
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function WaveformVisualizer({ active }: { active: boolean }) {
  const heights = [35, 65, 90, 50, 80, 100, 60, 85, 45, 75, 95, 55, 70, 40]
  return (
    <div className="flex items-end gap-1 h-7 px-1" aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          className={`w-1 rounded-full transition-colors ${
            active ? 'bg-blue-600 hf-wave-bar' : 'bg-slate-300'
          }`}
          style={{
            height: `${h}%`,
            animationDelay: active ? `${(i % 6) * 110}ms` : undefined,
            transform: active ? undefined : 'scaleY(0.35)',
          }}
        />
      ))}
    </div>
  )
}

function DrillList({
  items,
  resetKey,
}: {
  items: EnglishDrillItem[]
  resetKey?: string | number
}) {
  const [selected, setSelected] = useState<Record<number, number>>({})

  useEffect(() => {
    setSelected({})
  }, [resetKey])

  const answeredCount = Object.keys(selected).length
  const correctCount = items.reduce(
    (acc, item, idx) => (selected[idx] === item.answer ? acc + 1 : acc),
    0
  )

  const choose = (qIdx: number, optIdx: number) => {
    if (selected[qIdx] !== undefined) return
    setSelected((prev) => ({ ...prev, [qIdx]: optIdx }))
    if (optIdx === items[qIdx].answer) soundFX.correct()
    else soundFX.wrong()
  }

  return (
    <div className="space-y-3">
      {answeredCount > 0 && (
        <div className="flex items-center justify-between gap-2 bg-blue-50 border border-blue-200 rounded-xl px-3.5 py-2 text-xs">
          <span className="font-semibold text-blue-950">
            Kết quả:{' '}
            <span className="font-mono font-bold tabular-nums">
              {correctCount}/{items.length}
            </span>{' '}
            câu đúng
          </span>
          <button
            type="button"
            onClick={() => {
              soundFX.click()
              setSelected({})
            }}
            className="hf-btn inline-flex items-center gap-1 text-blue-700 hover:text-blue-900 font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Làm lại
          </button>
        </div>
      )}

      {items.map((item, qIdx) => {
        const picked = selected[qIdx]
        const isAnswered = picked !== undefined
        return (
          <div
            key={qIdx}
            className="bg-white border border-slate-200 rounded-2xl p-3.5 sm:p-4 space-y-2.5"
          >
            <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed">
              <span className="inline-block mr-1.5 text-blue-700 font-mono tabular-nums">
                {qIdx + 1}.
              </span>
              {item.prompt}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {item.options.map((opt, optIdx) => {
                const isCorrect = optIdx === item.answer
                const isPicked = picked === optIdx
                let cls =
                  'border-slate-200 bg-slate-50/70 hover:bg-blue-50/70 hover:border-blue-300 text-slate-800'
                if (isAnswered) {
                  if (isCorrect) {
                    cls = 'border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold'
                  } else if (isPicked) {
                    cls = 'border-rose-400 bg-rose-50 text-rose-900'
                  } else {
                    cls = 'border-slate-200 bg-white text-slate-400'
                  }
                }
                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => choose(qIdx, optIdx)}
                    className={`hf-btn flex items-center justify-between gap-2 text-left text-xs sm:text-[13px] px-3 py-2 rounded-xl border cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span>{opt}</span>
                    {isAnswered && isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    {isAnswered && isPicked && !isCorrect && (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    )}
                  </button>
                )
              })}
            </div>
            {isAnswered && (
              <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200/70 rounded-xl px-3 py-2 leading-relaxed">
                <strong className="text-slate-800">Giải thích: </strong>
                {item.explain}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}

function ListeningStudio({
  unitNumber,
  listening,
}: {
  unitNumber: number
  listening?: EnglishListeningSection
}) {
  const trackKey = `eng-unit-${unitNumber}-listening`
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [fileSize, setFileSize] = useState<number>(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isSpeakingAI, setIsSpeakingAI] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [rate, setRate] = useState<number>(1)
  const [showTranscript, setShowTranscript] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    let objectUrl: string | null = null

    setIsPlaying(false)
    setIsSpeakingAI(false)
    setCurrentTime(0)
    setDuration(0)
    setShowTranscript(false)
    setUploadError(null)
    stopSpeak()

    loadAudioTrack(trackKey).then((stored) => {
      if (!active) return
      if (stored) {
        objectUrl = URL.createObjectURL(stored.blob)
        setAudioUrl(objectUrl)
        setFileName(stored.name)
        setFileSize(stored.size)
      } else {
        setAudioUrl(null)
        setFileName(null)
        setFileSize(0)
      }
    })

    return () => {
      active = false
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [trackKey])

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl)
    }
  }, [audioUrl])

  const handleUpload = async (file?: File) => {
    if (!file) return
    if (!file.type.startsWith('audio/') && !/\.(mp3|wav|m4a|ogg|aac|flac)$/i.test(file.name)) {
      setUploadError('Vui lòng chọn tệp âm thanh hợp lệ (.mp3, .wav, .m4a, .ogg).')
      return
    }
    setUploadError(null)
    try {
      const saved = await saveAudioTrack(trackKey, file)
      if (audioUrl) URL.revokeObjectURL(audioUrl)
      const nextUrl = URL.createObjectURL(saved.blob)
      setAudioUrl(nextUrl)
      setFileName(saved.name)
      setFileSize(saved.size)
      setCurrentTime(0)
      setIsPlaying(false)
      soundFX.complete()
    } catch {
      setUploadError('Không thể lưu tệp âm thanh trên trình duyệt này.')
    }
  }

  const handleDelete = async () => {
    soundFX.click()
    audioRef.current?.pause()
    setIsPlaying(false)
    if (audioUrl) URL.revokeObjectURL(audioUrl)
    setAudioUrl(null)
    setFileName(null)
    setFileSize(0)
    setCurrentTime(0)
    setDuration(0)
    await deleteAudioTrack(trackKey)
  }

  const togglePlay = () => {
    const el = audioRef.current
    if (!el) return
    if (el.paused) {
      stopSpeak()
      setIsSpeakingAI(false)
      el.playbackRate = rate
      el.play().catch(() => {})
      setIsPlaying(true)
    } else {
      el.pause()
      setIsPlaying(false)
    }
  }

  const cycleRate = () => {
    const next = rate === 1 ? 1.2 : rate === 1.2 ? 0.8 : 1
    setRate(next)
    if (audioRef.current) audioRef.current.playbackRate = next
    soundFX.click()
  }

  const toggleAI = () => {
    if (isSpeakingAI) {
      stopSpeak()
      setIsSpeakingAI(false)
      return
    }
    if (!listening?.transcript.length) return
    audioRef.current?.pause()
    setIsPlaying(false)
    setIsSpeakingAI(true)
    speakEn(listening.transcript.join(' '), () => setIsSpeakingAI(false))
  }

  const transcriptText = listening?.transcript ?? []

  return (
    <section id={`u${unitNumber}-listening`} className="scroll-mt-20 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-sky-100 text-sky-700">
            <Headphones className="w-4 h-4" />
          </div>
          <h3 className="text-base font-bold text-slate-900">
            3. Listening Studio — Nghe & Tải file âm thanh
          </h3>
        </div>
        <span className="text-[11px] font-medium text-slate-500">
          File âm thanh tự động lưu trên thiết bị của bạn
        </span>
      </div>

      {/* Audio Upload & Player Card */}
      <div className="hf-aurora-stage rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4 shadow-xs">
        <div className="hf-aurora-blob -top-12 -right-10 w-44 h-44 bg-sky-200/70" />
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="text-sm font-bold text-slate-900">
                {listening?.title || `Bài nghe Unit ${unitNumber}`}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {listening?.instruction ||
                  'Tải lên file MP3/WAV từ giáo trình hoặc dùng giọng đọc AI tích hợp để luyện nghe.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*,.mp3,.wav,.m4a,.ogg"
                onChange={(e) => handleUpload(e.target.files?.[0])}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="hf-btn inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer shadow-xs"
              >
                <Upload className="w-3.5 h-3.5" />
                {fileName ? 'Đổi file âm thanh' : 'Tải file âm thanh (.mp3/.wav)'}
              </button>

              {transcriptText.length > 0 && (
                <button
                  type="button"
                  onClick={toggleAI}
                  className={`hf-btn inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                    isSpeakingAI
                      ? 'bg-rose-50 border-rose-300 text-rose-700'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {isSpeakingAI ? (
                    <>
                      <Square className="w-3.5 h-3.5" /> Dừng giọng AI
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-blue-600" /> Nghe giọng đọc AI
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {uploadError && (
            <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
              {uploadError}
            </div>
          )}

          {/* Player Bar */}
          {audioUrl ? (
            <div className="rounded-xl bg-slate-50 border border-slate-200/90 p-3 sm:p-3.5 space-y-2.5">
              <audio
                ref={audioRef}
                src={audioUrl}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onEnded={() => setIsPlaying(false)}
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <FileAudio className="w-4 h-4 text-blue-600 shrink-0" />
                  <span className="text-xs font-bold text-slate-800 truncate">{fileName}</span>
                  <span className="text-[11px] font-mono text-slate-400 shrink-0">
                    ({(fileSize / 1024 / 1024).toFixed(2)} MB)
                  </span>
                </div>
                <WaveformVisualizer active={isPlaying || isSpeakingAI} />
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Tạm dừng' : 'Phát'}
                  className="hf-btn w-9 h-9 rounded-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shrink-0 cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>

                <span className="text-[11px] font-mono text-slate-600 tabular-nums shrink-0">
                  {formatTime(currentTime)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={currentTime}
                  onChange={(e) => {
                    const t = Number(e.target.value)
                    setCurrentTime(t)
                    if (audioRef.current) audioRef.current.currentTime = t
                  }}
                  className="flex-1 accent-blue-600 cursor-pointer"
                />
                <span className="text-[11px] font-mono text-slate-500 tabular-nums shrink-0">
                  {formatTime(duration)}
                </span>

                <button
                  type="button"
                  onClick={cycleRate}
                  title="Tốc độ phát"
                  className="hf-btn px-2 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-mono font-bold text-slate-700 hover:bg-slate-100 cursor-pointer shrink-0"
                >
                  {rate}x
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  title="Xóa file âm thanh"
                  className="hf-btn p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs text-slate-600">
                <FileAudio className="w-4 h-4 text-slate-400 shrink-0" />
                <span>
                  Chưa có file âm thanh cho Unit {unitNumber}. Nhấn{' '}
                  <strong>Tải file âm thanh</strong> để lưu file nghe MP3/WAV của lớp.
                </span>
              </div>
              <WaveformVisualizer active={isSpeakingAI} />
            </div>
          )}

          {/* Transcript Toggle */}
          {transcriptText.length > 0 && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  soundFX.click()
                  setShowTranscript(!showTranscript)
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
              >
                {showTranscript ? (
                  <>
                    Ẩn lời thoại tham khảo (Transcript) <ChevronUp className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    Xem lời thoại tham khảo (Transcript) <ChevronDown className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
              {showTranscript && (
                <div className="mt-2.5 space-y-1.5 rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                  {transcriptText.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Listening Exercises */}
      {listening?.exercises &&
        listening.exercises.map((ex, idx) => (
          <div key={idx} className="space-y-2.5">
            <h4 className="text-xs sm:text-sm font-bold text-slate-800">{ex.title}</h4>
            <DrillList items={ex.items} resetKey={`listen-${unitNumber}-${idx}`} />
          </div>
        ))}
    </section>
  )
}

function ReadingBlock({
  passage,
  unitNumber,
  suffix,
}: {
  passage: EnglishReadingPassage
  unitNumber: number
  suffix: string
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm sm:text-base font-bold text-slate-900">{passage.title}</h4>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => speakEn(passage.paragraphs.join(' '))}
            className="hf-btn inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-blue-50 text-blue-700 text-xs font-bold hover:bg-blue-100 cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            Nghe bài đọc
          </button>
          <button
            type="button"
            onClick={stopSpeak}
            title="Dừng đọc"
            className="hf-btn p-1.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
          >
            <Square className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50/80 border border-slate-200/70 rounded-xl p-3.5 sm:p-4">
        {passage.paragraphs.map((p, pIdx) => (
          <p key={pIdx}>{p}</p>
        ))}
      </div>

      <DrillList items={passage.questions} resetKey={`read-${unitNumber}-${suffix}`} />
    </div>
  )
}

export function EnglishUnitView({ data }: { data: EnglishUnitData }) {
  const [hideMeaning, setHideMeaning] = useState(false)
  const [peeked, setPeeked] = useState<Record<string, boolean>>({})
  const [showSample, setShowSample] = useState(false)

  useEffect(() => {
    setHideMeaning(false)
    setPeeked({})
    setShowSample(false)
    stopSpeak()
  }, [data.unitNumber])

  const jumpTo = (id: string) => {
    soundFX.click()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="space-y-8">
      {/* Unit Hero Banner with HyperFrames Aurora */}
      <div className="hf-aurora-stage rounded-2xl bg-gradient-to-br from-blue-50/90 via-white to-sky-50/80 border border-blue-200/80 p-4 sm:p-5 space-y-3 shadow-xs">
        <div className="hf-aurora-blob -top-10 -left-8 w-40 h-40 bg-blue-200/60" />
        <div className="hf-aurora-blob -bottom-10 right-4 w-36 h-36 bg-sky-200/60" />
        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-2.5 py-0.5 rounded-lg bg-blue-600 text-white text-xs font-bold">
              Unit {data.unitNumber} · {data.pages}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: `u${data.unitNumber}-vocab`, label: '1. Từ vựng' },
                { id: `u${data.unitNumber}-grammar`, label: '2. Ngữ pháp' },
                { id: `u${data.unitNumber}-listening`, label: '3. Listening' },
                { id: `u${data.unitNumber}-reading`, label: '4. Đọc & Viết' },
                { id: `u${data.unitNumber}-practice`, label: '5. Bài tập' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(item.id)}
                  className="hf-btn px-2.5 py-1 rounded-lg bg-white/95 border border-blue-200/80 text-[11px] font-semibold text-blue-800 hover:bg-blue-50 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{data.warmUp}</p>
        </div>
      </div>

      {/* 1. VOCABULARY */}
      <section id={`u${data.unitNumber}-vocab`} className="scroll-mt-20 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-blue-100 text-blue-700">
              <BookOpen className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900">1. Từ vựng trọng tâm</h3>
          </div>
          <button
            type="button"
            onClick={() => {
              soundFX.click()
              setHideMeaning(!hideMeaning)
              setPeeked({})
            }}
            className={`hf-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer ${
              hideMeaning
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {hideMeaning ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {hideMeaning ? 'Hiện tất cả nghĩa' : 'Che nghĩa để tự nhớ'}
          </button>
        </div>

        {data.vocabSections.map((sec, sIdx) => (
          <div key={sIdx} className="space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
              {sec.title}
            </div>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {sec.items.map((item, wIdx) => {
                const key = `${sIdx}-${wIdx}`
                const showMean = !hideMeaning || !!peeked[key]
                return (
                  <div
                    key={key}
                    onClick={() => {
                      if (hideMeaning) {
                        soundFX.click()
                        setPeeked((prev) => ({ ...prev, [key]: !prev[key] }))
                      }
                    }}
                    className={`hf-card-lift bg-white border border-slate-200 rounded-2xl p-3.5 flex items-start justify-between gap-3 ${
                      hideMeaning ? 'cursor-pointer hover:border-blue-300' : ''
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {item.emoji && <span className="text-base">{item.emoji}</span>}
                        <span className="text-sm font-bold text-slate-900">{item.word}</span>
                        {item.pos && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                            {item.pos}
                          </span>
                        )}
                      </div>
                      {showMean ? (
                        <div className="text-xs font-medium text-blue-800">{item.meaning}</div>
                      ) : (
                        <div className="text-[11px] text-slate-400 italic">
                          Chạm thẻ để xem nghĩa...
                        </div>
                      )}
                      {item.example && (
                        <div className="text-[11px] text-slate-500 italic leading-snug">
                          {item.example}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        speakEn(item.word)
                      }}
                      title={`Nghe phát âm ${item.word}`}
                      className="hf-btn p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </section>

      {/* 2. GRAMMAR */}
      <section id={`u${data.unitNumber}-grammar`} className="scroll-mt-20 space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-100 text-indigo-700">
            <Sparkles className="w-4 h-4" />
          </div>
          <h3 className="text-base font-bold text-slate-900">2. Ngữ pháp cốt lõi</h3>
        </div>

        <div className="space-y-4">
          {data.grammarSections.map((g, gIdx) => (
            <div
              key={gIdx}
              className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs"
            >
              <h4 className="text-sm sm:text-base font-bold text-slate-900">{g.title}</h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{g.summary}</p>

              {g.table && (
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs sm:text-[13px] border-collapse">
                    <thead className="bg-slate-50 text-slate-900">
                      <tr>
                        {g.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="px-3 py-2 font-bold border-b border-slate-200">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {g.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50/60">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-3 py-2 text-slate-700 align-top">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {g.notes && g.notes.length > 0 && (
                <ul className="space-y-1.5 pt-1">
                  {g.notes.map((n, nIdx) => (
                    <li
                      key={nIdx}
                      className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 3. LISTENING STUDIO */}
      <ListeningStudio unitNumber={data.unitNumber} listening={data.listening} />

      {/* 4. READING, SPEAKING & WRITING */}
      <section id={`u${data.unitNumber}-reading`} className="scroll-mt-20 space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700">
            <FileText className="w-4 h-4" />
          </div>
          <h3 className="text-base font-bold text-slate-900">4. Đọc hiểu, Giao tiếp & Viết</h3>
        </div>

        <ReadingBlock passage={data.reading} unitNumber={data.unitNumber} suffix="main" />
        {data.secondReading && (
          <ReadingBlock passage={data.secondReading} unitNumber={data.unitNumber} suffix="sec" />
        )}

        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <MessageSquare className="w-4 h-4 text-blue-600" />
            <span>{data.speakingAndWriting.speakingTitle}</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-2">
            {data.speakingAndWriting.phrases.map((ph, idx) => (
              <div
                key={idx}
                className="flex items-start justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200/70"
              >
                <div className="space-y-0.5">
                  <div className="text-xs sm:text-[13px] font-semibold text-slate-900">
                    {ph.en}
                  </div>
                  <div className="text-[11px] text-slate-500">{ph.vi}</div>
                </div>
                <button
                  type="button"
                  onClick={() => speakEn(ph.en)}
                  className="hf-btn p-1.5 rounded-lg bg-white border border-slate-200 text-blue-700 hover:bg-blue-50 shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-800">
                Viết mẫu: {data.speakingAndWriting.writingPrompt}
              </span>
              <button
                type="button"
                onClick={() => {
                  soundFX.click()
                  setShowSample(!showSample)
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline shrink-0 cursor-pointer"
              >
                {showSample ? (
                  <>
                    Ẩn bài mẫu <ChevronUp className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    Xem bài mẫu <ChevronDown className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
            {showSample && (
              <p className="text-xs text-slate-700 bg-blue-50/70 border border-blue-200/80 rounded-xl p-3 leading-relaxed">
                {data.speakingAndWriting.sample}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 5. UNIT PRACTICE */}
      <section id={`u${data.unitNumber}-practice`} className="scroll-mt-20 space-y-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-100 text-amber-700">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <h3 className="text-base font-bold text-slate-900">
            5. Bài tập tổng hợp Unit {data.unitNumber} ({data.drills.length} câu)
          </h3>
        </div>
        <DrillList items={data.drills} resetKey={`drill-${data.unitNumber}`} />
      </section>
    </div>
  )
}

export function EnglishReviewView({ data }: { data: EnglishReviewData }) {
  return (
    <div className="space-y-6">
      <div className="hf-aurora-stage rounded-2xl bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70 border border-amber-200/80 p-4 sm:p-5 space-y-1.5">
        <div className="hf-aurora-blob -top-10 -right-8 w-36 h-36 bg-amber-200/60" />
        <div className="relative z-10 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-2.5 py-0.5 rounded-lg bg-amber-600 text-white text-xs font-bold">
              Review & Expansion · {data.pages}
            </span>
          </div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900">{data.title}</h3>
          <p className="text-xs sm:text-sm text-slate-600">{data.covers}</p>
        </div>
      </div>

      {data.drills.map((sec, idx) => (
        <section key={idx} className="space-y-2.5">
          <div>
            <h4 className="text-sm font-bold text-slate-900">{sec.section}</h4>
            <p className="text-xs text-slate-500">{sec.instruction}</p>
          </div>
          <DrillList items={sec.items} resetKey={`${data.title}-${idx}`} />
        </section>
      ))}
    </div>
  )
}
