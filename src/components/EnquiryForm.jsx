import { useState } from 'react';
import { Send } from 'lucide-react';
import { validateEnquiry } from '../utils/validate.js';
import { useToast } from '../hooks/useToast.jsx';

const FIELDS = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Mobile number', type: 'tel', autoComplete: 'tel' },
  { name: 'message', label: 'Message', multiline: true },
];

export default function EnquiryForm({ defaultMessage = '', onDone }) {
  const initial = { name: '', email: '', phone: '', message: defaultMessage };
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const showToast = useToast();

  const submit = (e) => {
    e.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return e.currentTarget.elements[first].focus();
    showToast('Demo enquiry validated. Nothing was sent: there is no backend.');
    setValues(initial);
    return onDone?.();
  };

  const change = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((x) => ({ ...x, [name]: undefined }));
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      {FIELDS.map(({ name, label, multiline, ...rest }) => {
        const props = {
          name, value: values[name], onChange: change, ...rest,
          'aria-invalid': Boolean(errors[name]),
          'aria-describedby': errors[name] ? `${name}-error` : undefined,
        };
        return (
          <label key={name}>
            {label}
            {multiline ? <textarea rows="4" {...props} /> : <input {...props} />}
            {errors[name] && <span className="error" id={`${name}-error`}>{errors[name]}</span>}
          </label>
        );
      })}
      <button type="submit" className="btn btn-gold btn-block"><Send size={16} /> Send enquiry</button>
      <p className="muted small">Demo form: your details are checked in the browser and are not sent or stored.</p>
    </form>
  );
}
