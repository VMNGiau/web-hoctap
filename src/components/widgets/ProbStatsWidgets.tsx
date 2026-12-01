import { useMemo, useState } from 'react'
import { MathText } from '../MathText'
import { RotateCcw, Play, Sparkles } from 'lucide-react'
import { soundFX } from '../../lib/sound'

/* -------------------------------------------------------------------------- */
/* 1. Venn Diagram & Event Operations (Chương 1)                              */
/* -------------------------------------------------------------------------- */
type VennOp = 'union' | 'intersect' | 'diff' | 'compA' | 'mutually-exclusive'

const VENN_OPS: { id: VennOp; label: string; latex: string; desc: string; dice: string }[] = [
  {
    id: 'union',
    label: 'Hợp (Tổng)',
    latex: 'A \\cup B',
    desc: 'Xảy ra khi có ít nhất một trong hai biến cố A hoặc B xảy ra.',
    dice: 'A = {1, 3, 6}, B = {3, 5, 6} ⇒ A ∪ B = {1, 3, 5, 6}',
  },
  {
    id: 'intersect',
    label: 'Giao (Tích)',
    latex: 'A \\cap B',
    desc: 'Xảy ra khi cả hai biến cố A và B đồng thời xảy ra.',
    dice: 'A = {1, 3, 6}, B = {3, 5, 6} ⇒ A ∩ B = {3, 6}',
  },
  {
    id: 'diff',
    label: 'Hiệu',
    latex: 'A \\setminus B',
    desc: 'Các kết quả thuộc A nhưng không thuộc B.',
    dice: 'A = {1, 3, 6}, B = {3, 5, 6} ⇒ A \\ B = {1}',
  },
  {
    id: 'compA',
    label: 'Biến cố đối',
    latex: '\\overline{A}',
    desc: 'Xảy ra khi và chỉ khi A không xảy ra (A + Ā = Ω).',
    dice: 'A = {1, 3, 6} ⇒ Ā = {2, 4, 5}',
  },
  {
    id: 'mutually-exclusive',
    label: 'Xung khắc',
    latex: 'AB = \\varnothing',
    desc: 'Hai biến cố không bao giờ cùng xảy ra trong một phép thử.',
    dice: 'A = {2, 4, 6} (chẵn), B = {1, 3, 5} (lẻ) ⇒ AB = ∅',
  },
]

export function VennOpsWidget() {
  const [op, setOp] = useState<VennOp>('union')
  const active = VENN_OPS.find((o) => o.id === op)!

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {VENN_OPS.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              soundFX.click()
              setOp(item.id)
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
              op === item.id
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50'
            }`}
          >
            {item.label} (<MathText text={`$${item.latex}$`} />)
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-[280px_1fr] gap-4 items-center bg-slate-50/80 rounded-xl p-4 border border-slate-200/80">
        <svg viewBox="0 0 280 170" className="w-full max-w-[280px] mx-auto">
          <defs>
            <clipPath id="clipA">
              <circle cx="105" cy="85" r="52" />
            </clipPath>
            <clipPath id="clipB">
              <circle cx="175" cy="85" r="52" />
            </clipPath>
          </defs>

          {/* Sample space Ω */}
          <rect
            x="6"
            y="6"
            width="268"
            height="158"
            rx="14"
            fill={op === 'compA' ? '#E0E7FF' : '#FFFFFF'}
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          <text x="16" y="24" className="fill-slate-400 text-[11px] font-mono font-semibold">
            Ω (Không gian mẫu)
          </text>

          {op === 'mutually-exclusive' ? (
            <>
              <circle cx="84" cy="88" r="44" fill="#C7D2FE" stroke="#4F46E5" strokeWidth="2" />
              <circle cx="196" cy="88" r="44" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
              <text x="79" y="92" className="fill-indigo-900 text-sm font-bold">
                A
              </text>
              <text x="191" y="92" className="fill-amber-900 text-sm font-bold">
                B
              </text>
            </>
          ) : (
            <>
              {/* Base circles */}
              <circle
                cx="105"
                cy="85"
                r="52"
                fill={op === 'union' || op === 'diff' ? '#818CF8' : op === 'compA' ? '#FFFFFF' : '#F8FAFC'}
                fillOpacity={op === 'union' || op === 'diff' ? 0.45 : 1}
                stroke="#4F46E5"
                strokeWidth="2"
              />
              <circle
                cx="175"
                cy="85"
                r="52"
                fill={op === 'union' ? '#818CF8' : op === 'compA' ? '#E0E7FF' : '#F8FAFC'}
                fillOpacity={op === 'union' ? 0.45 : op === 'compA' ? 0.7 : 0.7}
                stroke="#0EA5E9"
                strokeWidth="2"
              />

              {/* Re-mask A for compA so A stays unshaded */}
              {op === 'compA' && (
                <circle cx="105" cy="85" r="52" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
              )}

              {/* Intersection highlight */}
              {op === 'intersect' && (
                <circle cx="175" cy="85" r="52" clipPath="url(#clipA)" fill="#4F46E5" fillOpacity="0.65" />
              )}

              {/* Mask B out for A \ B */}
              {op === 'diff' && (
                <circle cx="175" cy="85" r="52" fill="#F8FAFC" stroke="#0EA5E9" strokeWidth="2" />
              )}

              <text x="76" y="89" className="fill-slate-900 text-sm font-bold pointer-events-none">
                A
              </text>
              <text x="196" y="89" className="fill-slate-900 text-sm font-bold pointer-events-none">
                B
              </text>
            </>
          )}
        </svg>

        <div className="space-y-2.5">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-indigo-100/80 text-indigo-800 text-xs font-semibold">
            <MathText text={`$${active.latex}$`} /> — {active.label}
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">{active.desc}</p>
          <div className="text-xs font-mono bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-700">
            {active.dice}
          </div>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 2. Law of Large Numbers: Buffon-Pearson Coin Toss (Chương 1)               */
/* -------------------------------------------------------------------------- */
export function LlnCoinWidget() {
  const [history, setHistory] = useState<{ n: number; freq: number }[]>([
    { n: 10, freq: 0.6 },
    { n: 20, freq: 0.45 },
    { n: 50, freq: 0.54 },
  ])
  const [total, setTotal] = useState(50)
  const [heads, setHeads] = useState(27)

  const toss = (count: number) => {
    soundFX.coin()
    let newHeads = heads
    let newTotal = total
    const nextPoints = [...history]
    const step = Math.max(1, Math.floor(count / 8))

    for (let i = 1; i <= count; i++) {
      newTotal += 1
      if (Math.random() < 0.5) newHeads += 1
      if (i % step === 0 || i === count) {
        nextPoints.push({ n: newTotal, freq: newHeads / newTotal })
      }
    }
    setTotal(newTotal)
    setHeads(newHeads)
    setHistory(nextPoints.slice(-40))
  }

  const reset = () => {
    setTotal(0)
    setHeads(0)
    setHistory([])
  }

  const currentFreq = total > 0 ? (heads / total).toFixed(4) : '0.0000'

  // Build SVG polyline
  const polyline = useMemo(() => {
    if (history.length === 0) return ''
    const w = 360
    const h = 120
    return history
      .map((pt, idx) => {
        const x = history.length === 1 ? w / 2 : (idx / (history.length - 1)) * (w - 20) + 10
        const y = h - pt.freq * h
        return `${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ')
  }, [history])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[10, 100, 1000].map((n) => (
            <button
              key={n}
              onClick={() => toss(n)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 active:scale-[0.98] transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" /> Gieo +{n} lần
            </button>
          ))}
          <button
            onClick={reset}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs font-medium hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Đặt lại
          </button>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <span className="text-slate-500">
            n = <strong className="text-slate-900">{total}</strong>
          </span>
          <span className="text-slate-500">
            Sấp (m) = <strong className="text-slate-900">{heads}</strong>
          </span>
          <span className="px-2 py-1 rounded bg-indigo-50 text-indigo-700 font-semibold">
            f_n = {currentFreq}
          </span>
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
        <svg viewBox="0 0 380 135" className="w-full h-36">
          {/* Reference line p = 0.5 */}
          <line x1="10" y1="60" x2="370" y2="60" stroke="#F59E0B" strokeDasharray="4 4" strokeWidth="1.5" />
          <text x="315" y="54" className="fill-amber-700 text-[10px] font-mono font-semibold">
            p = 0.500
          </text>
          <text x="10" y="14" className="fill-slate-400 text-[10px] font-mono">
            1.0
          </text>
          <text x="10" y="128" className="fill-slate-400 text-[10px] font-mono">
            0.0
          </text>

          {polyline && (
            <polyline
              fill="none"
              stroke="#4F46E5"
              strokeWidth="2.2"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={polyline}
            />
          )}
        </svg>
        <p className="text-xs text-slate-500 mt-1">
          Thử bấm <strong>Gieo +1000 lần</strong> vài lần để thấy tần suất <MathText text="$f_n = m/n$" /> dao động quanh và hội tụ về xác suất lý thuyết <MathText text="$p = 0{,}5$" /> (giống thí nghiệm của Buffon & Pearson).
        </p>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 3. Distribution Explorer: Binomial, Poisson, Normal (Chương 2)             */
/* -------------------------------------------------------------------------- */
function comb(n: number, k: number): number {
  if (k < 0 || k > n) return 0
  let res = 1
  for (let i = 1; i <= k; i++) {
    res = (res * (n - i + 1)) / i
  }
  return res
}

function factorial(n: number): number {
  let res = 1
  for (let i = 2; i <= n; i++) res *= i
  return res
}

// Error function approximation for Normal CDF
function erf(x: number): number {
  const sign = x >= 0 ? 1 : -1
  const ax = Math.abs(x)
  const t = 1 / (1 + 0.3275911 * ax)
  const y =
    1 -
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
      t *
      Math.exp(-ax * ax)
  return sign * y
}

function normalCdf(x: number, mu: number, sigma: number): number {
  return 0.5 * (1 + erf((x - mu) / (sigma * Math.SQRT2)))
}

export function DistExplorerWidget() {
  const [dist, setDist] = useState<'binomial' | 'poisson' | 'normal'>('binomial')
  const [n, setN] = useState(10)
  const [p, setP] = useState(0.4)
  const [lambda, setLambda] = useState(4)
  const [mu, setMu] = useState(0)
  const [sigma, setSigma] = useState(1)
  const [rangeA, setRangeA] = useState(-1)
  const [rangeB, setRangeB] = useState(1.5)
  const [selectedK, setSelectedK] = useState<number | null>(null)

  const bars = useMemo(() => {
    if (dist === 'binomial') {
      return Array.from({ length: n + 1 }, (_, k) => ({
        k,
        prob: comb(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k),
      }))
    }
    if (dist === 'poisson') {
      const maxK = Math.max(15, Math.ceil(lambda + 4 * Math.sqrt(lambda)))
      return Array.from({ length: maxK + 1 }, (_, k) => ({
        k,
        prob: (Math.exp(-lambda) * Math.pow(lambda, k)) / factorial(k),
      }))
    }
    return []
  }, [dist, n, p, lambda])

  const maxProb = Math.max(...bars.map((b) => b.prob), 0.01)

  const normalProb = useMemo(() => {
    const a = Math.min(rangeA, rangeB)
    const b = Math.max(rangeA, rangeB)
    return normalCdf(b, mu, sigma) - normalCdf(a, mu, sigma)
  }, [rangeA, rangeB, mu, sigma])

  // Normal SVG curve path
  const normalPath = useMemo(() => {
    const xMin = -5
    const xMax = 5
    const w = 360
    const h = 130
    const pts: string[] = []
    const areaPts: string[] = []
    const a = Math.min(rangeA, rangeB)
    const b = Math.max(rangeA, rangeB)
    const peak = 1 / (sigma * Math.sqrt(2 * Math.PI))
    const scaleY = (h - 20) / Math.max(peak, 0.45)

    for (let i = 0; i <= 100; i++) {
      const xVal = xMin + (i / 100) * (xMax - xMin)
      const pdf = (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((xVal - mu) / sigma, 2))
      const px = 10 + (i / 100) * (w - 20)
      const py = h - 10 - pdf * scaleY
      pts.push(`${px.toFixed(1)},${py.toFixed(1)}`)
      if (xVal >= a && xVal <= b) {
        areaPts.push(`${px.toFixed(1)},${py.toFixed(1)}`)
      }
    }

    const ax = 10 + ((Math.max(xMin, a) - xMin) / (xMax - xMin)) * (w - 20)
    const bx = 10 + ((Math.min(xMax, b) - xMin) / (xMax - xMin)) * (w - 20)
    const areaPolygon =
      areaPts.length > 1 ? `${ax.toFixed(1)},${h - 10} ${areaPts.join(' ')} ${bx.toFixed(1)},${h - 10}` : ''

    return { line: pts.join(' '), area: areaPolygon }
  }, [mu, sigma, rangeA, rangeB])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'binomial' as const, label: 'Nhị thức B(n, p)' },
          { id: 'poisson' as const, label: 'Poisson P(λ)' },
          { id: 'normal' as const, label: 'Chuẩn N(μ, σ²)' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setDist(tab.id)
              setSelectedK(null)
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer border ${
              dist === tab.id
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
        {dist === 'binomial' && (
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block text-xs font-medium text-slate-700">
              Số phép thử <span className="font-mono font-bold text-indigo-600">n = {n}</span>
              <input
                type="range"
                min={2}
                max={20}
                value={n}
                onChange={(e) => setN(Number(e.target.value))}
                className="w-full accent-indigo-600 mt-1"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Xác suất thành công <span className="font-mono font-bold text-indigo-600">p = {p.toFixed(2)}</span>
              <input
                type="range"
                min={0.05}
                max={0.95}
                step={0.05}
                value={p}
                onChange={(e) => setP(Number(e.target.value))}
                className="w-full accent-indigo-600 mt-1"
              />
            </label>
          </div>
        )}

        {dist === 'poisson' && (
          <label className="block text-xs font-medium text-slate-700 max-w-sm">
            Trung bình số lần xuất hiện <span className="font-mono font-bold text-indigo-600">λ = {lambda.toFixed(1)}</span>
            <input
              type="range"
              min={0.5}
              max={12}
              step={0.5}
              value={lambda}
              onChange={(e) => setLambda(Number(e.target.value))}
              className="w-full accent-indigo-600 mt-1"
            />
          </label>
        )}

        {dist === 'normal' && (
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block text-xs font-medium text-slate-700">
              Kỳ vọng <span className="font-mono font-bold text-indigo-600">μ = {mu.toFixed(1)}</span>
              <input
                type="range"
                min={-2.5}
                max={2.5}
                step={0.5}
                value={mu}
                onChange={(e) => setMu(Number(e.target.value))}
                className="w-full accent-indigo-600 mt-1"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Độ lệch chuẩn <span className="font-mono font-bold text-indigo-600">σ = {sigma.toFixed(1)}</span>
              <input
                type="range"
                min={0.5}
                max={2.2}
                step={0.1}
                value={sigma}
                onChange={(e) => setSigma(Number(e.target.value))}
                className="w-full accent-indigo-600 mt-1"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Cận dưới <span className="font-mono font-bold text-emerald-700">a = {rangeA.toFixed(1)}</span>
              <input
                type="range"
                min={-4.5}
                max={4.5}
                step={0.25}
                value={rangeA}
                onChange={(e) => setRangeA(Number(e.target.value))}
                className="w-full accent-emerald-600 mt-1"
              />
            </label>
            <label className="block text-xs font-medium text-slate-700">
              Cận trên <span className="font-mono font-bold text-emerald-700">b = {rangeB.toFixed(1)}</span>
              <input
                type="range"
                min={-4.5}
                max={4.5}
                step={0.25}
                value={rangeB}
                onChange={(e) => setRangeB(Number(e.target.value))}
                className="w-full accent-emerald-600 mt-1"
              />
            </label>
          </div>
        )}

        {/* Chart area */}
        {dist !== 'normal' ? (
          <div>
            <div className="flex items-end gap-1 h-36 pt-4 pb-1 px-1 bg-white rounded-lg border border-slate-200">
              {bars.map((b) => {
                const pct = (b.prob / maxProb) * 100
                const isSelected = selectedK === b.k
                return (
                  <button
                    key={b.k}
                    onClick={() => setSelectedK(b.k)}
                    title={`k = ${b.k}: P = ${b.prob.toFixed(4)}`}
                    className="flex-1 flex flex-col items-center justify-end h-full group cursor-pointer"
                  >
                    <div
                      className={`w-full max-w-[22px] rounded-t transition-all ${
                        isSelected ? 'bg-amber-500' : 'bg-indigo-500 group-hover:bg-indigo-600'
                      }`}
                      style={{ height: `${Math.max(pct, 2)}%` }}
                    />
                    <span className="text-[10px] font-mono text-slate-500 mt-1">{b.k}</span>
                  </button>
                )
              })}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 mt-2.5 text-xs">
              <div className="font-mono text-slate-600">
                {dist === 'binomial' ? (
                  <>
                    E(X) = <strong>{(n * p).toFixed(2)}</strong> · Var(X) ={' '}
                    <strong>{(n * p * (1 - p)).toFixed(2)}</strong>
                  </>
                ) : (
                  <>
                    E(X) = Var(X) = <strong>{lambda.toFixed(2)}</strong>
                  </>
                )}
              </div>
              <div className="text-indigo-700 font-mono font-semibold">
                {selectedK !== null && bars[selectedK]
                  ? `P(X = ${selectedK}) = ${bars[selectedK].prob.toFixed(4)}`
                  : 'Nhấp vào một cột để xem P(X = k)'}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <svg viewBox="0 0 360 135" className="w-full h-36 bg-white rounded-lg border border-slate-200">
              <line x1="10" y1="120" x2="350" y2="120" stroke="#CBD5E1" strokeWidth="1" />
              {normalPath.area && <polygon points={normalPath.area} fill="#4F46E5" fillOpacity="0.25" />}
              <polyline fill="none" stroke="#4F46E5" strokeWidth="2.2" points={normalPath.line} />
            </svg>
            <div className="flex flex-wrap items-center justify-between gap-2 mt-2 text-xs font-mono">
              <span className="text-slate-600">
                N({mu.toFixed(1)}, {(sigma * sigma).toFixed(2)})
              </span>
              <span className="px-2.5 py-1 rounded bg-indigo-50 text-indigo-800 font-semibold">
                P({Math.min(rangeA, rangeB).toFixed(1)} ≤ X ≤ {Math.max(rangeA, rangeB).toFixed(1)}) ≈{' '}
                {(normalProb * 100).toFixed(2)}%
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 4. Two-Tailed Hypothesis Test Visualizer (Chương 3)                        */
/* -------------------------------------------------------------------------- */
const ALPHA_CRIT: Record<string, number> = {
  '0.10': 1.645,
  '0.05': 1.96,
  '0.04': 2.05,
  '0.01': 2.576,
}

export function HypothesisTestWidget() {
  const [alpha, setAlpha] = useState<'0.10' | '0.05' | '0.04' | '0.01'>('0.05')
  const [gVal, setGVal] = useState(2.2)

  const zCrit = ALPHA_CRIT[alpha]
  const rejected = Math.abs(gVal) >= zCrit

  // Map z in [-4, 4] to x in [10, 350]
  const mapX = (z: number) => 10 + ((z + 4) / 8) * 340

  const curvePts = useMemo(() => {
    const pts: string[] = []
    for (let i = 0; i <= 100; i++) {
      const z = -4 + (i / 100) * 8
      const pdf = (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * z * z)
      const x = mapX(z)
      const y = 115 - pdf * 220
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`)
    }
    return pts.join(' ')
  }, [])

  const leftCritX = mapX(-zCrit)
  const rightCritX = mapX(zCrit)
  const gX = mapX(Math.max(-3.9, Math.min(3.9, gVal)))

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-600">Mức ý nghĩa α:</span>
          {(['0.10', '0.05', '0.04', '0.01'] as const).map((a) => (
            <button
              key={a}
              onClick={() => setAlpha(a)}
              className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold cursor-pointer border ${
                alpha === a
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {Number(a) * 100}%
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
          Giá trị kiểm định <span className="font-mono font-bold text-indigo-700">g = {gVal.toFixed(2)}</span>
          <input
            type="range"
            min={-3.6}
            max={3.6}
            step={0.1}
            value={gVal}
            onChange={(e) => setGVal(Number(e.target.value))}
            className="w-32 accent-indigo-600"
          />
        </label>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <svg viewBox="0 0 360 130" className="w-full h-36 bg-white rounded-lg border border-slate-200">
          {/* Rejection tails */}
          <rect x="10" y="15" width={leftCritX - 10} height="100" fill="#FEE2E2" fillOpacity="0.8" />
          <rect x={rightCritX} y="15" width={350 - rightCritX} height="100" fill="#FEE2E2" fillOpacity="0.8" />

          <line x1="10" y1="115" x2="350" y2="115" stroke="#94A3B8" strokeWidth="1" />
          <polyline fill="none" stroke="#4F46E5" strokeWidth="2" points={curvePts} />

          {/* Critical boundaries */}
          <line x1={leftCritX} y1="20" x2={leftCritX} y2="115" stroke="#EF4444" strokeDasharray="3 3" />
          <line x1={rightCritX} y1="20" x2={rightCritX} y2="115" stroke="#EF4444" strokeDasharray="3 3" />

          {/* Observed g */}
          <line x1={gX} y1="18" x2={gX} y2="115" stroke={rejected ? '#DC2626' : '#059669'} strokeWidth="2.5" />
          <circle cx={gX} cy="115" r="4" fill={rejected ? '#DC2626' : '#059669'} />

          <text x={leftCritX - 18} y="126" className="fill-red-600 text-[9px] font-mono">
            -{zCrit}
          </text>
          <text x={rightCritX - 8} y="126" className="fill-red-600 text-[9px] font-mono">
            +{zCrit}
          </text>
          <text x={gX - 6} y="14" className="fill-slate-800 text-[10px] font-mono font-bold">
            g
          </text>
        </svg>

        <div
          className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg border text-xs ${
            rejected
              ? 'bg-rose-50 border-rose-200 text-rose-900'
              : 'bg-emerald-50 border-emerald-200 text-emerald-900'
          }`}
        >
          <span className="flex items-center gap-2 font-semibold">
            <Sparkles className="w-4 h-4" />
            {rejected
              ? `|g| = ${Math.abs(gVal).toFixed(2)} ≥ ${zCrit} ⇒ Rơi vào miền bác bỏ W_α → BÁC BỎ H₀ (chấp nhận H₁)`
              : `|g| = ${Math.abs(gVal).toFixed(2)} < ${zCrit} ⇒ Chưa đủ cơ sở bác bỏ → CHẤP NHẬN H₀`}
          </span>
        </div>
      </div>
    </div>
  )
}
