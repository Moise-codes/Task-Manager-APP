import { useState } from 'react';

const TITLES    = ['Mr', 'Mrs', 'Ms', 'Dr', 'Prof', 'Other'];
const POSITIONS = ['Manager', 'Developer', 'Designer', 'Analyst', 'Director', 'Other'];
const EMPLOYEES = ['1-10', '11-50', '51-200', '201-500', '500+'];
const PHONE_CODES = ['+1', '+44', '+33', '+49', '+39', '+34', '+81', '+86', '+91', '+250', '+27'];

const INITIAL = {
  title: '',
  firstName: '',
  lastName: '',
  position: '',
  company: '',
  businessArena: '',
  employees: '',
  streetNr: '',
  additionalInfo: '',
  zipCode: '',
  place: '',
  country: '',
  phoneCode: '+1',
  phoneNumber: '',
  email: '',
  termsAccepted: false,
};

const TaskForm = ({ onSubmit, initialData = {}, isEditing = false, loading = false }) => {
  const [form, setForm]   = useState({ ...INITIAL, ...initialData });
  const [errors, setErrors] = useState({});

  const set = (field) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title)       errs.title       = 'Please select a title';
    if (!form.firstName.trim()) errs.firstName = 'First name is required';
    if (!form.lastName.trim())  errs.lastName  = 'Last name is required';
    if (!form.streetNr.trim())  errs.streetNr  = 'Street and number are required';
    if (!form.zipCode.trim())   errs.zipCode   = 'Zip code is required';
    if (!form.place.trim())     errs.place     = 'Place / city is required';
    if (!form.country.trim())   errs.country   = 'Country is required';
    if (!form.phoneNumber.trim()) errs.phoneNumber = 'Phone number is required';
    if (!form.email.trim())     errs.email     = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.termsAccepted)    errs.termsAccepted = 'You must accept the Terms and Conditions';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit(form);
  };

  const E = ({ field }) =>
    errors[field] ? <span className="field-error">{errors[field]}</span> : null;

  return (
    <div className="form-card">
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">

          {/* ── LEFT PANEL: General Information ── */}
          <div className="form-panel-left">
            <h2 className="panel-title">General Information</h2>

            {/* Title */}
            <div className="form-group">
              <select
                className="field-select"
                value={form.title}
                onChange={set('title')}
              >
                <option value="" disabled>Title</option>
                {TITLES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              <E field="title" />
            </div>

            {/* First + Last Name */}
            <div className="form-row">
              <div className="form-group">
                <input
                  className="field-input"
                  placeholder="First Name"
                  value={form.firstName}
                  onChange={set('firstName')}
                />
                <E field="firstName" />
              </div>
              <div className="form-group">
                <input
                  className="field-input"
                  placeholder="Last Name"
                  value={form.lastName}
                  onChange={set('lastName')}
                />
                <E field="lastName" />
              </div>
            </div>

            {/* Position */}
            <div className="form-group">
              <select
                className="field-select"
                value={form.position}
                onChange={set('position')}
              >
                <option value="" disabled>Position</option>
                {POSITIONS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
              <E field="position" />
            </div>

            {/* Company */}
            <div className="form-group">
              <input
                className="field-input"
                placeholder="Company"
                value={form.company}
                onChange={set('company')}
              />
            </div>

            {/* Business Arena + Employees */}
            <div className="form-row">
              <div className="form-group">
                <input
                  className="field-input"
                  placeholder="Business Arena"
                  value={form.businessArena}
                  onChange={set('businessArena')}
                />
              </div>
              <div className="form-group">
                <select
                  className="field-select"
                  value={form.employees}
                  onChange={set('employees')}
                >
                  <option value="" disabled>Employees</option>
                  {EMPLOYEES.map((e) => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* ── RIGHT PANEL: Contact Details ── */}
          <div className="form-panel-right">
            <h2 className="panel-title">Contact Details</h2>

            {/* Street */}
            <div className="form-group">
              <input
                className="field-input"
                placeholder="Street + Nr"
                value={form.streetNr}
                onChange={set('streetNr')}
              />
              <E field="streetNr" />
            </div>

            {/* Additional Info */}
            <div className="form-group">
              <input
                className="field-input"
                placeholder="Additional Information"
                value={form.additionalInfo}
                onChange={set('additionalInfo')}
              />
            </div>

            {/* Zip + Place */}
            <div className="form-row">
              <div className="form-group">
                <input
                  className="field-input"
                  placeholder="Zip Code"
                  value={form.zipCode}
                  onChange={set('zipCode')}
                />
                <E field="zipCode" />
              </div>
              <div className="form-group">
                <input
                  className="field-input"
                  placeholder="Place"
                  value={form.place}
                  onChange={set('place')}
                />
                <E field="place" />
              </div>
            </div>

            {/* Country */}
            <div className="form-group">
              <input
                className="field-input"
                placeholder="Country"
                value={form.country}
                onChange={set('country')}
              />
              <E field="country" />
            </div>

            {/* Phone Code + Number */}
            <div className="form-row">
              <div className="form-group">
                <select
                  className="field-select"
                  value={form.phoneCode}
                  onChange={set('phoneCode')}
                >
                  {PHONE_CODES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <input
                  className="field-input"
                  placeholder="Phone Number"
                  type="tel"
                  value={form.phoneNumber}
                  onChange={set('phoneNumber')}
                />
                <E field="phoneNumber" />
              </div>
            </div>

            {/* Email */}
            <div className="form-group">
              <input
                className="field-input"
                placeholder="Your Email"
                type="email"
                value={form.email}
                onChange={set('email')}
              />
              <E field="email" />
            </div>

            {/* Terms */}
            <div className="terms-row">
              <input
                id="terms"
                type="checkbox"
                className="terms-checkbox"
                checked={form.termsAccepted}
                onChange={set('termsAccepted')}
              />
              <label htmlFor="terms" className="terms-label">
                I do accept the{' '}
                <a href="#terms-link" onClick={(e) => e.preventDefault()}>
                  Terms and Conditions
                </a>{' '}
                of your site.
              </label>
            </div>
            {errors.termsAccepted && (
              <span className="field-error" style={{ color: '#FCA5A5', fontSize: '0.78rem' }}>
                {errors.termsAccepted}
              </span>
            )}

            {/* Submit */}
            <div style={{ marginTop: 24 }}>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading
                  ? (isEditing ? 'Saving…' : 'Registering…')
                  : (isEditing ? 'Save Changes' : 'Register Badge')}
              </button>
            </div>
          </div>

        </div>
      </form>
    </div>
  );
};

export default TaskForm;
