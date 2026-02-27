import {
  Page,
  FormSection,
  FormRow,
  FormGroup,
  FormActions,
  Button,
} from '../components'

function Admin() {
  return (
    <Page
      pageKey="Admin"
      title="Admin"
      description="System settings, security options, and administrative controls. Configure how the application behaves and who has access."
    >
      <FormSection title="General settings" helpKey="FormSection.generalSettings">
        <FormRow>
          <FormGroup label="Organization name" id="admin-org">
            <input id="admin-org" type="text" placeholder="Your company name" />
          </FormGroup>
          <FormGroup label="Default timezone" id="admin-timezone">
            <select id="admin-timezone">
              <option value="UTC">UTC</option>
              <option value="America/New_York">Eastern (US)</option>
              <option value="America/Los_Angeles">Pacific (US)</option>
              <option value="Europe/London">London</option>
              <option value="Europe/Paris">Paris</option>
              <option value="Asia/Tokyo">Tokyo</option>
            </select>
          </FormGroup>
        </FormRow>
        <FormRow>
          <FormGroup label="Currency" id="admin-currency">
            <select id="admin-currency">
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="JPY">JPY</option>
            </select>
          </FormGroup>
          <FormGroup label="Language / locale" id="admin-locale">
            <select id="admin-locale">
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
            </select>
          </FormGroup>
        </FormRow>
        <FormActions>
          <Button>Save settings</Button>
        </FormActions>
      </FormSection>

      <FormSection title="Security" helpKey="FormSection.security">
        <FormRow>
          <FormGroup label="Session timeout (minutes)" id="admin-session">
            <input id="admin-session" type="number" min="5" placeholder="30" />
          </FormGroup>
          <FormGroup label="Require MFA for admins" id="admin-mfa">
            <select id="admin-mfa">
              <option value="no">No</option>
              <option value="yes">Yes</option>
            </select>
          </FormGroup>
        </FormRow>
        <FormRow>
          <FormGroup label="Password policy" id="admin-password">
            <select id="admin-password">
              <option value="standard">Standard (8+ chars)</option>
              <option value="strong">Strong (12+ chars, mixed)</option>
              <option value="strict">Strict (16+ chars, symbols)</option>
            </select>
          </FormGroup>
          <FormGroup label="Lockout after failed attempts" id="admin-lockout">
            <input id="admin-lockout" type="number" min="3" placeholder="5" />
          </FormGroup>
        </FormRow>
        <FormActions>
          <Button>Update security</Button>
        </FormActions>
      </FormSection>

      <FormSection title="Notifications & alerts" helpKey="FormSection.notificationsAlerts">
        <FormRow>
          <FormGroup label="Admin notification email" id="admin-email" fullWidth>
            <input
              id="admin-email"
              type="email"
              placeholder="admin@example.com"
            />
          </FormGroup>
        </FormRow>
        <FormRow>
          <FormGroup label="Send alerts for" id="admin-alerts">
            <select id="admin-alerts" multiple style={{ minHeight: '100px' }}>
              <option value="billing">Billing failures</option>
              <option value="usage">Usage thresholds</option>
              <option value="security">Security events</option>
              <option value="downtime">Service issues</option>
            </select>
          </FormGroup>
          <FormGroup label="Log retention (days)" id="admin-log">
            <input id="admin-log" type="number" min="7" placeholder="90" />
          </FormGroup>
        </FormRow>
        <FormActions>
          <Button>Save notifications</Button>
        </FormActions>
      </FormSection>
    </Page>
  )
}

export default Admin
