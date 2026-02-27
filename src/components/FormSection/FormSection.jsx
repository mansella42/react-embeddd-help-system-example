import { helpConfig } from '../../generated/help'
import HelpIcon from '../HelpIcon/HelpIcon'

function FormSection({ title, children, helpKey }) {
  const direction = helpKey ? helpConfig?.keys?.[helpKey]?.helpDirection : null
  const iconLeft = direction === 'left'
  return (
    <section className="section">
      <div className="section-title-row">
        {helpKey && iconLeft && <HelpIcon helpKey={helpKey} />}
        <h2 className="section-title">{title}</h2>
        {helpKey && !iconLeft && <HelpIcon helpKey={helpKey} />}
      </div>
      {children}
    </section>
  )
}

export default FormSection
