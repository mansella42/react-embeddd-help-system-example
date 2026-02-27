import {
  Page,
  FormSection,
  FormRow,
  FormGroup,
  FormActions,
  Button,
} from '../components'

function Plans() {
  return (
    <Page
      pageKey="Plans"
      title="Plans"
      description="Configure data plans, pricing, and plan features. Create and edit plans that subscribers can choose from."
    >
      <FormSection title="Plan details" helpKey="FormSection.planDetails">
        <FormRow>
          <FormGroup label="Plan name" id="plan-name">
            <input id="plan-name" type="text" placeholder="e.g. Premium 10GB" />
          </FormGroup>
          <FormGroup label="Plan ID / code" id="plan-id">
            <input id="plan-id" type="text" placeholder="e.g. PREM-10" />
          </FormGroup>
        </FormRow>
        <FormRow>
          <FormGroup label="Description" id="plan-desc" fullWidth>
            <textarea
              id="plan-desc"
              placeholder="Brief description of the plan and its benefits"
            />
          </FormGroup>
        </FormRow>
        <FormActions>
          <Button>Save plan</Button>
          <Button variant="secondary">Cancel</Button>
        </FormActions>
      </FormSection>

      <FormSection title="Data & limits" helpKey="FormSection.dataLimits">
        <FormRow>
          <FormGroup label="Data allowance (GB)" id="plan-data">
            <input id="plan-data" type="number" min="0" step="0.5" placeholder="10" />
          </FormGroup>
          <FormGroup label="Speed tier" id="plan-speed">
            <select id="plan-speed">
              <option value="">Select speed</option>
              <option value="standard">Standard</option>
              <option value="high">High speed</option>
              <option value="unlimited">Unlimited (throttled after cap)</option>
            </select>
          </FormGroup>
        </FormRow>
        <FormRow>
          <FormGroup label="SMS included" id="plan-sms">
            <input id="plan-sms" type="number" min="0" placeholder="100" />
          </FormGroup>
          <FormGroup label="Voice minutes included" id="plan-voice">
            <input id="plan-voice" type="number" min="0" placeholder="500" />
          </FormGroup>
        </FormRow>
        <FormActions>
          <Button>Update limits</Button>
        </FormActions>
      </FormSection>

      <FormSection title="Pricing" helpKey="FormSection.pricing">
        <FormRow>
          <FormGroup label="Monthly price ($)" id="plan-price">
            <input
              id="plan-price"
              type="number"
              min="0"
              step="0.01"
              placeholder="29.99"
            />
          </FormGroup>
          <FormGroup label="Setup / activation fee ($)" id="plan-setup">
            <input id="plan-setup" type="number" min="0" step="0.01" placeholder="0" />
          </FormGroup>
        </FormRow>
        <FormRow>
          <FormGroup label="Billing cycle" id="plan-billing">
            <select id="plan-billing">
              <option value="monthly">Monthly</option>
              <option value="annual">Annual</option>
              <option value="prepay">Prepay</option>
            </select>
          </FormGroup>
          <FormGroup label="Plan status" id="plan-active">
            <select id="plan-active">
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="retired">Retired</option>
            </select>
          </FormGroup>
        </FormRow>
        <FormActions>
          <Button>Save pricing</Button>
        </FormActions>
      </FormSection>
    </Page>
  )
}

export default Plans
