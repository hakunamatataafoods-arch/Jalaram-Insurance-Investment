import { useMemo, useRef, useState, type TouchEvent } from 'react';
import { ArrowRight, TrendingUp } from 'lucide-react';
import {
  calculateMonthlyCompounding,
  formatExactINR,
  formatLakhsCrores,
  formatLakhsCroresLong,
  generateYearlyProjection,
} from '../utils/formatINR';

interface SipCalculatorProps {
  onRequestRoadmap: () => void;
}

const FD_RATE = 6.5;
const QUICK_AMOUNTS = [5000, 10000, 25000, 50000];
const QUICK_YEARS = [5, 10, 15, 20, 25];

export function SipCalculator({ onRequestRoadmap }: SipCalculatorProps) {
  const [monthly, setMonthly] = useState<number>(10000);
  const [years, setYears] = useState<number>(15);
  const [sipRate, setSipRate] = useState<number>(12);
  const [hoverYearIndex, setHoverYearIndex] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const clampedMonthly = Math.min(100000, Math.max(1000, monthly || 1000));
  const clampedYears = Math.min(30, Math.max(1, years || 1));
  const clampedSipRate = Math.min(15, Math.max(8, sipRate || 8));

  const totalInvested = clampedMonthly * clampedYears * 12;
  const fdValue = useMemo(
    () => calculateMonthlyCompounding(clampedMonthly, clampedYears, FD_RATE),
    [clampedMonthly, clampedYears]
  );
  const sipValue = useMemo(
    () => calculateMonthlyCompounding(clampedMonthly, clampedYears, clampedSipRate),
    [clampedMonthly, clampedYears, clampedSipRate]
  );

  const sipGain = sipValue - totalInvested;
  const extraOverFd = sipValue - fdValue;

  const projection = useMemo(
    () => generateYearlyProjection(clampedMonthly, clampedYears, clampedSipRate, FD_RATE),
    [clampedMonthly, clampedYears, clampedSipRate]
  );

  const activePoint =
    hoverYearIndex !== null && projection[hoverYearIndex]
      ? projection[hoverYearIndex]
      : projection[projection.length - 1];

  const chartW = 640;
  const chartH = 220;
  const padL = 14;
  const padR = 14;
  const padT = 16;
  const padB = 28;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const maxVal = Math.max(sipValue, fdValue, totalInvested, 1);

  const getX = (index: number) => {
    if (projection.length <= 1) return padL + plotW;
    return padL + (index / (projection.length - 1)) * plotW;
  };
  const getY = (val: number) => padT + plotH - (val / maxVal) * plotH;

  const sipLinePoints = projection.map(
    (p, i) => `${getX(i).toFixed(1)},${getY(p.sipValue).toFixed(1)}`
  );
  const fdLinePoints = projection.map(
    (p, i) => `${getX(i).toFixed(1)},${getY(p.fdValue).toFixed(1)}`
  );
  const investedLinePoints = projection.map(
    (p, i) => `${getX(i).toFixed(1)},${getY(p.invested).toFixed(1)}`
  );

  const sipAreaPath =
    projection.length > 0
      ? `M ${padL},${padT + plotH} L ${sipLinePoints.join(' L ')} L ${getX(
          projection.length - 1
        ).toFixed(1)},${padT + plotH} Z`
      : '';

  const monthlyPct = ((clampedMonthly - 1000) / (100000 - 1000)) * 100;
  const yearsPct = ((clampedYears - 1) / (30 - 1)) * 100;
  const ratePct = ((clampedSipRate - 8) / (15 - 8)) * 100;

  const handleChartTouch = (e: TouchEvent<SVGSVGElement>) => {
    if (!svgRef.current || projection.length === 0) return;
    const rect = svgRef.current.getBoundingClientRect();
    const touchX = e.touches[0]?.clientX ?? 0;
    const ratio = Math.min(1, Math.max(0, (touchX - rect.left) / rect.width));
    const idx = Math.min(projection.length - 1, Math.round(ratio * (projection.length - 1)));
    setHoverYearIndex(idx);
  };

  return (
    <section id="calculator" className="py-12 sm:py-20 bg-white border-y border-[#E6E0D4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#15803D]">Interactive Compounding Tool</p>
          <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-[#18181B] tracking-tight">
            FD vs. Mutual Fund SIP{' '}
            <em className="italic font-semibold text-[#15803D]">wealth calculator</em>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#52525B] leading-relaxed">
            Tap a preset or drag the sliders to compare long-term compounding against a {FD_RATE}%
            Bank FD.
          </p>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left: Controls Panel */}
          <div className="lg:col-span-5 bg-[#FAF7F0] border border-[#E6E0D4] rounded-2xl p-5 sm:p-7 space-y-6">
            {/* Monthly Investment */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <label
                  htmlFor="monthly-sip-input"
                  className="text-sm font-semibold text-[#18181B]"
                >
                  Monthly Investment
                </label>
                <div className="flex items-center bg-white border border-[#E6E0D4] rounded-lg px-3 py-1.5 focus-within:border-[#2D246B]">
                  <span className="text-sm font-semibold text-[#52525B] mr-1">₹</span>
                  <input
                    id="monthly-sip-input"
                    type="number"
                    min={1000}
                    max={100000}
                    step={500}
                    value={monthly}
                    onChange={(e) => setMonthly(Number(e.target.value))}
                    onBlur={() => setMonthly(clampedMonthly)}
                    className="w-24 text-right text-sm font-bold text-[#2D246B] tabular-nums bg-transparent focus:outline-none"
                  />
                </div>
              </div>
              <input
                type="range"
                aria-label="Monthly Investment Slider"
                min={1000}
                max={100000}
                step={1000}
                value={clampedMonthly}
                onChange={(e) => setMonthly(Number(e.target.value))}
                className="editorial-slider"
                style={{
                  background: `linear-gradient(to right, #2D246B ${monthlyPct}%, #E6E0D4 ${monthlyPct}%)`,
                }}
              />
              <div className="mt-3 grid grid-cols-4 gap-2">
                {QUICK_AMOUNTS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setMonthly(amt)}
                    className={`min-h-[38px] px-2 py-1.5 rounded-lg text-xs font-semibold tabular-nums border transition-colors cursor-pointer ${
                      clampedMonthly === amt
                        ? 'bg-[#2D246B] text-white border-[#2D246B]'
                        : 'bg-white text-[#52525B] border-[#E6E0D4] hover:border-[#2D246B]'
                    }`}
                  >
                    {formatExactINR(amt)}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Horizon */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <label
                  htmlFor="horizon-years-input"
                  className="text-sm font-semibold text-[#18181B]"
                >
                  Time Horizon
                </label>
                <div className="flex items-center bg-white border border-[#E6E0D4] rounded-lg px-3 py-1.5 focus-within:border-[#2D246B]">
                  <input
                    id="horizon-years-input"
                    type="number"
                    min={1}
                    max={30}
                    step={1}
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    onBlur={() => setYears(clampedYears)}
                    className="w-12 text-right text-sm font-bold text-[#2D246B] tabular-nums bg-transparent focus:outline-none"
                  />
                  <span className="text-xs font-medium text-[#52525B] ml-1.5">Yrs</span>
                </div>
              </div>
              <input
                type="range"
                aria-label="Time Horizon Slider"
                min={1}
                max={30}
                step={1}
                value={clampedYears}
                onChange={(e) => setYears(Number(e.target.value))}
                className="editorial-slider"
                style={{
                  background: `linear-gradient(to right, #2D246B ${yearsPct}%, #E6E0D4 ${yearsPct}%)`,
                }}
              />
              <div className="mt-3 grid grid-cols-5 gap-1.5">
                {QUICK_YEARS.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setYears(yr)}
                    className={`min-h-[38px] px-1.5 py-1.5 rounded-lg text-xs font-semibold tabular-nums border transition-colors cursor-pointer ${
                      clampedYears === yr
                        ? 'bg-[#2D246B] text-white border-[#2D246B]'
                        : 'bg-white text-[#52525B] border-[#E6E0D4] hover:border-[#2D246B]'
                    }`}
                  >
                    {yr}Y
                  </button>
                ))}
              </div>
            </div>

            {/* Expected SIP Return */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <label htmlFor="sip-rate-input" className="text-sm font-semibold text-[#18181B]">
                  Expected SIP Return (p.a.)
                </label>
                <div className="flex items-center bg-white border border-[#E6E0D4] rounded-lg px-3 py-1.5 focus-within:border-[#15803D]">
                  <input
                    id="sip-rate-input"
                    type="number"
                    min={8}
                    max={15}
                    step={0.5}
                    value={sipRate}
                    onChange={(e) => setSipRate(Number(e.target.value))}
                    onBlur={() => setSipRate(clampedSipRate)}
                    className="w-12 text-right text-sm font-bold text-[#15803D] tabular-nums bg-transparent focus:outline-none"
                  />
                  <span className="text-xs font-semibold text-[#15803D] ml-1">%</span>
                </div>
              </div>
              <input
                type="range"
                aria-label="Expected SIP Return Slider"
                min={8}
                max={15}
                step={0.5}
                value={clampedSipRate}
                onChange={(e) => setSipRate(Number(e.target.value))}
                className="editorial-slider"
                style={{
                  background: `linear-gradient(to right, #15803D ${ratePct}%, #E6E0D4 ${ratePct}%)`,
                }}
              />
              <div className="mt-2 flex items-center justify-between text-[11px] sm:text-xs text-[#52525B] tabular-nums">
                <span>8% Safe</span>
                <span>12% Balanced</span>
                <span>15% Equity</span>
              </div>
            </div>
          </div>

          {/* Right: Live Results & Growth Curve */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {/* 4 Key Output Metrics - compact 2x2 even on mobile */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="rounded-2xl bg-[#FAF7F0] border border-[#E6E0D4] p-4 sm:p-5">
                <p className="text-[11px] sm:text-xs font-medium text-[#52525B]">
                  Total Invested
                </p>
                <p className="mt-1 text-lg sm:text-2xl font-bold text-[#18181B] tabular-nums">
                  {formatLakhsCroresLong(totalInvested)}
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs text-[#52525B] tabular-nums">
                  {formatExactINR(clampedMonthly)}/mo × {clampedYears}y
                </p>
              </div>

              <div className="rounded-2xl bg-[#FAF7F0] border border-[#E6E0D4] p-4 sm:p-5">
                <p className="text-[11px] sm:text-xs font-medium text-[#52525B]">
                  Bank FD ({FD_RATE}%)
                </p>
                <p className="mt-1 text-lg sm:text-2xl font-bold text-[#18181B] tabular-nums">
                  {formatLakhsCroresLong(fdValue)}
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs text-[#52525B] tabular-nums">
                  +{formatLakhsCrores(fdValue - totalInvested)} gain
                </p>
              </div>

              <div className="rounded-2xl bg-[#F0FDF4] border border-[#15803D]/35 p-4 sm:p-5">
                <p className="text-[11px] sm:text-xs font-semibold text-[#15803D]">
                  Mutual Fund SIP ({clampedSipRate}%)
                </p>
                <p className="mt-1 text-xl sm:text-3xl font-bold text-[#15803D] tabular-nums">
                  {formatLakhsCroresLong(sipValue)}
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs text-[#15803D] font-medium tabular-nums truncate">
                  {formatExactINR(sipValue)}
                </p>
              </div>

              <div className="rounded-2xl bg-[#2D246B] text-[#FAF7F0] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-1.5">
                  <p className="text-[11px] sm:text-xs font-medium text-[#FAF7F0]/80">
                    Compounding Gain
                  </p>
                  <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                </div>
                <p className="mt-1 text-xl sm:text-3xl font-bold text-white tabular-nums">
                  +{formatLakhsCroresLong(sipGain)}
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs text-[#FAF7F0]/85 tabular-nums">
                  +{formatLakhsCrores(extraOverFd)} vs FD
                </p>
              </div>
            </div>

            {/* Growth Curve Visualization */}
            <div className="rounded-2xl bg-[#FAF7F0] border border-[#E6E0D4] p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3.5 border-b border-[#E6E0D4]">
                <div>
                  <p className="text-[11px] sm:text-xs font-medium text-[#52525B]">
                    Year {activePoint?.year ?? clampedYears} Snapshot (tap or hover chart)
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs sm:text-sm tabular-nums">
                    <span className="font-bold text-[#15803D]">
                      SIP: {formatLakhsCrores(activePoint?.sipValue ?? sipValue)}
                    </span>
                    <span className="font-semibold text-[#18181B]">
                      FD: {formatLakhsCrores(activePoint?.fdValue ?? fdValue)}
                    </span>
                    <span className="text-[#52525B]">
                      Invested: {formatLakhsCrores(activePoint?.invested ?? totalInvested)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3.5 text-[11px] sm:text-xs text-[#52525B] shrink-0">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-[#15803D] inline-block" />
                    SIP
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-[#52525B] inline-block border-t border-dashed" />
                    FD
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-[#D97706] inline-block" />
                    Invested
                  </span>
                </div>
              </div>

              <div className="mt-3">
                <svg
                  ref={svgRef}
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  className="w-full h-44 sm:h-56 overflow-visible touch-pan-y"
                  role="img"
                  aria-label="Line chart comparing Mutual Fund SIP, Bank FD, and Total Invested over time"
                  onMouseLeave={() => setHoverYearIndex(null)}
                  onTouchStart={handleChartTouch}
                  onTouchMove={handleChartTouch}
                >
                  <defs>
                    <linearGradient id="sipAreaFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#15803D" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#15803D" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>

                  {[0.25, 0.5, 0.75, 1].map((ratio) => {
                    const y = padT + plotH * (1 - ratio);
                    return (
                      <line
                        key={ratio}
                        x1={padL}
                        y1={y}
                        x2={chartW - padR}
                        y2={y}
                        stroke="#E6E0D4"
                        strokeWidth="1"
                      />
                    );
                  })}

                  {sipAreaPath && <path d={sipAreaPath} fill="url(#sipAreaFill)" />}

                  {projection.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#D97706"
                      strokeWidth="2"
                      strokeDasharray="3 4"
                      points={investedLinePoints.join(' ')}
                    />
                  )}

                  {projection.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#52525B"
                      strokeWidth="2.2"
                      strokeDasharray="6 4"
                      points={fdLinePoints.join(' ')}
                    />
                  )}

                  {projection.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#15803D"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={sipLinePoints.join(' ')}
                    />
                  )}

                  {activePoint && (
                    <g>
                      <line
                        x1={getX(activePoint.year - 1)}
                        y1={padT}
                        x2={getX(activePoint.year - 1)}
                        y2={padT + plotH}
                        stroke="#2D246B"
                        strokeOpacity="0.25"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx={getX(activePoint.year - 1)}
                        cy={getY(activePoint.sipValue)}
                        r="5"
                        fill="#15803D"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <circle
                        cx={getX(activePoint.year - 1)}
                        cy={getY(activePoint.fdValue)}
                        r="4"
                        fill="#52525B"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                    </g>
                  )}

                  {projection.map((p, idx) => {
                    const sliceW = plotW / Math.max(projection.length, 1);
                    const xCenter = getX(idx);
                    return (
                      <rect
                        key={p.year}
                        x={Math.max(padL, xCenter - sliceW / 2)}
                        y={padT}
                        width={sliceW}
                        height={plotH}
                        fill="transparent"
                        className="cursor-crosshair"
                        onMouseEnter={() => setHoverYearIndex(idx)}
                        onClick={() => setHoverYearIndex(idx)}
                      />
                    );
                  })}

                  <text
                    x={padL}
                    y={chartH - 6}
                    fontSize="11"
                    fill="#52525B"
                    className="tabular-nums"
                  >
                    Year 1
                  </text>
                  {clampedYears >= 6 && (
                    <text
                      x={padL + plotW / 2}
                      y={chartH - 6}
                      textAnchor="middle"
                      fontSize="11"
                      fill="#52525B"
                      className="tabular-nums"
                    >
                      Year {Math.round(clampedYears / 2)}
                    </text>
                  )}
                  <text
                    x={chartW - padR}
                    y={chartH - 6}
                    textAnchor="end"
                    fontSize="11"
                    fill="#18181B"
                    fontWeight="600"
                    className="tabular-nums"
                  >
                    Year {clampedYears}
                  </text>
                </svg>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <p className="text-[11px] sm:text-xs text-[#52525B]">
                *Illustrative projections only. Mutual fund returns are market-linked.
              </p>
              <button
                type="button"
                onClick={onRequestRoadmap}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2.5 sm:px-0 sm:py-0 rounded-xl sm:rounded-none bg-[#FAF7F0] sm:bg-transparent border border-[#E6E0D4] sm:border-0 text-xs sm:text-sm font-semibold text-[#2D246B] hover:text-[#15803D] transition-colors cursor-pointer"
              >
                <span>Want a goal-based SIP roadmap? Book free review</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
