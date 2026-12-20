import type { Field } from '../components/ui/Form.astro';

// The "Request a service" form used on the home page, the contact page and the location pages.
// Every field is required, as on the original site. Field names match the Worker (worker/index.js).
export const serviceFields: Field[] = [
  { name: 'name', label: 'Name', placeholder: 'Name*', required: true, half: true, autocomplete: 'name' },
  { name: 'phone', label: 'Phone', type: 'tel', placeholder: 'Phone*', required: true, half: true, autocomplete: 'tel' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'Email', required: true, half: true, autocomplete: 'email' },
  { name: 'city', label: 'City', placeholder: 'City*', required: true, half: true, autocomplete: 'address-level2' },
  {
    name: 'service',
    label: 'Type of Service',
    type: 'radios',
    required: true,
    options: ['Schedule A Service', 'Emergency Service', 'Request A Quote', 'Other'],
  },
];

// formName values: keep in sync with REQUIRED in worker/index.js.
export const FORM_NAMES = {
  home: 'Homepage Form',
  contact: 'Contact Us Form',
  location: 'Service Area Form',
} as const;
