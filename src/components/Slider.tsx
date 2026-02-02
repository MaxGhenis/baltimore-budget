import { useCallback, useId } from 'react'
import './Slider.css'

interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (value: number) => void
  formatValue?: (value: number) => string
  description?: string
  marks?: { value: number; label: string }[]
}

export function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  formatValue,
  description,
  marks,
}: SliderProps) {
  const id = useId()
  const displayValue = formatValue ? formatValue(value) : String(value)
  const percent = ((value - min) / (max - min)) * 100

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(Number(e.target.value))
    },
    [onChange]
  )

  return (
    <div className="slider-container">
      <div className="slider-header">
        <label htmlFor={id} className="slider-label">
          {label}
        </label>
        <span className="slider-value">{displayValue}</span>
      </div>
      {description && <p className="slider-description">{description}</p>}
      <input
        id={id}
        type="range"
        className="slider-input"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={handleChange}
        style={{ '--fill-percent': `${percent}%` } as React.CSSProperties}
      />
      {marks && (
        <div className="slider-marks">
          {marks.map((mark) => (
            <span
              key={mark.value}
              className="slider-mark"
              style={{ left: `${((mark.value - min) / (max - min)) * 100}%` }}
            >
              {mark.label}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
