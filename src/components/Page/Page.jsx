import HelpIcon from '../HelpIcon/HelpIcon'

function Page({ title, description, children, pageKey }) {
  const helpKey = pageKey ? `pages.${pageKey}` : null
  return (
    <div className="page">
      <div className="page-title-row">
        <h1 className="page-title">{title}</h1>
        {helpKey && <HelpIcon helpKey={helpKey} className="help-icon--page" />}
      </div>
      {description && <p className="page-description">{description}</p>}
      {children}
    </div>
  )
}

export default Page
