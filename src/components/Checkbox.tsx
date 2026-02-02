import { useId } from 'react'
import './Checkbox.css'

interface CheckboxProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  detail?: string
}

export function Checkbox({ label, checked, onChange, detail }: CheckboxProps) {
  const id = useId()

  return (
    <label htmlFor={id} className="checkbox-row">
      <input
        id={id}
        type="checkbox"
        className="checkbox-input"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="checkbox-custom" />
      <span className="checkbox-text">
        <span className="checkbox-label">{label}</span>
        {detail && <span className="checkbox-detail">{detail}</span>}
      </span>
    </label>
  )
}
