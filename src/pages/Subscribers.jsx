import {
  Page,
  FormSection,
  FormRow,
  FormGroup,
  FormActions,
  Button,
} from '../components'

function Subscribers() {
  return (
    <Page
      pageKey="Subscribers"
      title="Subscribers"
      description="Manage subscriber accounts, contact details, and mobile information. View and edit subscriber profiles and preferences."
    >
      <FormSection title="Subscriber information" helpKey="FormSection.subscriberInfo">
        <FormRow>
          <FormGroup label="Full name" id="sub-name">
            <input id="sub-name" type="text" placeholder="e.g. Jane Doe" />
          </FormGroup>
          <FormGroup label="Email address" id="sub-email">
            <input id="sub-email" type="email" placeholder="jane@example.com" />
          </FormGroup>
        </FormRow>
        <FormRow>
          <FormGroup label="Mobile number" id="sub-phone">
            <input id="sub-phone" type="tel" placeholder="+1 (555) 000-0000" />
          </FormGroup>
          <FormGroup label="Status" id="sub-status">
            <select id="sub-status">
              <option value="">Select status</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </FormGroup>
        </FormRow>
        <FormActions>
          <Button>Save subscriber</Button>
          <Button variant="secondary">Cancel</Button>
        </FormActions>
      </FormSection>

      <FormSection title="Mobile & device" helpKey="FormSection.mobileDevice">
        <FormRow>
          <FormGroup label="IMEI / device ID" id="sub-imei">
            <input id="sub-imei" type="text" placeholder="Device identifier" />
          </FormGroup>
          <FormGroup label="SIM number" id="sub-sim">
            <input id="sub-sim" type="text" placeholder="SIM identifier" />
          </FormGroup>
        </FormRow>
        <FormRow>
          <FormGroup label="Device type" id="sub-device">
            <select id="sub-device">
              <option value="">Select device</option>
              <option value="smartphone">Smartphone</option>
              <option value="tablet">Tablet</option>
              <option value="hotspot">Hotspot</option>
            </select>
          </FormGroup>
          <FormGroup label="Current plan" id="sub-plan">
            <select id="sub-plan">
              <option value="">Select plan</option>
              <option value="basic">Basic</option>
              <option value="premium">Premium</option>
              <option value="unlimited">Unlimited</option>
            </select>
          </FormGroup>
        </FormRow>
        <FormActions>
          <Button>Update device</Button>
        </FormActions>
      </FormSection>

      <FormSection title="Billing & address" helpKey="FormSection.billingAddress">
        <FormRow>
          <FormGroup label="Billing address" id="sub-address" fullWidth>
            <textarea id="sub-address" placeholder="Street, city, state, ZIP" />
          </FormGroup>
        </FormRow>
        <FormRow>
          <FormGroup label="Payment method" id="sub-payment">
            <select id="sub-payment">
              <option value="">Select method</option>
              <option value="card">Credit / debit card</option>
              <option value="bank">Bank account</option>
              <option value="invoice">Invoice</option>
            </select>
          </FormGroup>
        </FormRow>
        <FormActions>
          <Button>Save billing</Button>
        </FormActions>
      </FormSection>
    </Page>
  )
}

export default Subscribers
