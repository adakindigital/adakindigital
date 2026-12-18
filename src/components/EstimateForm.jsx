import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PiWarningCircleBold, PiSpinnerGap } from 'react-icons/pi';
import Field from './shell/Field';
import Button from './shell/Button';
import Mascot from './Mascot';
import { getReferral } from '../lib/referral';
import { estimateQuestions, initialAnswers, estimateRange } from '../lib/estimate';
import { formatRand } from '../lib/costModel';
import './EstimateForm.css';

const LEAD_ENDPOINT = import.meta.env.VITE_LEAD_ENDPOINT;
const CONSENT_WORDING_VERSION = 'estimate-optin-v1';
const MARKETING_CONSENT_TEXT = 'Send me occasional practical ideas from Adakin Digital. Unsubscribe anytime.';
const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

const EstimateForm = () => {
  const [answers, setAnswers] = useState(initialAnswers);
  const [lead, setLead] = useState({ name: '', email: '', company: '', marketingConsent: false });
  const [touched, setTouched] = useState({});
  const [state, setState] = useState('idle');

  const range = estimateRange(answers);
  const answeredCount = Object.values(answers).filter(Boolean).length;

  const errors = {
    name: lead.name.trim().length < 2 ? 'Tell us your name.' : null,
    email: !isEmail(lead.email) ? 'Enter a valid work email.' : null,
    company: lead.company.trim().length < 2 ? 'Which company is this for?' : null,
  };
  const isValid = !errors.name && !errors.email && !errors.company;

  const choose = (id, value) => setAnswers((current) => ({ ...current, [id]: value }));
  const updateLead = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setLead((current) => ({ ...current, [field]: value }));
  };
  const touch = (field) => () => setTouched((current) => ({ ...current, [field]: true }));

  const submit = async (event) => {
    event.preventDefault();
    setTouched({ name: true, email: true, company: true });
    if (!isValid || !range) return;
    setState('submitting');

    const payload = {
      contact: { name: lead.name.trim(), email: lead.email.trim(), company: lead.company.trim() },
      marketingConsent: lead.marketingConsent
        ? { granted: true, wording: MARKETING_CONSENT_TEXT, wordingVersion: CONSENT_WORDING_VERSION }
        : { granted: false },
      source: 'website-estimate',
      calculator: { kind: 'estimate', answers, range, referral: getReferral() },
    };

    if (!LEAD_ENDPOINT) {
      await new Promise((resolve) => setTimeout(resolve, 700));
      setState('preview');
      return;
    }

    try {
      const response = await fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Estimate capture failed with ${response.status}`);
      setState('success');
    } catch {
      setState('error');
    }
  };

  return (
    <div className="estimate">
      <div className="estimate__questions">
        {estimateQuestions.map((question, index) => (
          <fieldset key={question.id} className="estimate__question reveal" style={{ '--index': index }}>
            <legend><span className="estimate__number">{index + 1}</span>{question.label}</legend>
            <div className="estimate__options">
              {question.options.map((option) => {
                const isActive = answers[question.id] === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    className={`estimate__option ${isActive ? 'is-active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => choose(question.id, option.value)}
                  >
                    <strong>{option.label}</strong>
                    {option.hint && <span>{option.hint}</span>}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <aside className="estimate__result" aria-live="polite">
        {range ? (
          <>
            <Mascot pose={state === 'success' || state === 'preview' ? 'thumbs' : 'palm'} className="estimate__mascot" decorative key={state === 'success' || state === 'preview' ? 'thumbs' : 'palm'} />
            <p className="estimate__label">Your estimate</p>
            <p className="estimate__range">{formatRand(range.low)} <span>to</span> {formatRand(range.high)}</p>
            <p className="estimate__meta">Excludes VAT. Typically {range.timeline}.</p>
            <p className="estimate__note">A range, not a quote. The Workflow Audit gives you a fixed price once we have seen how you work.</p>
            <div className="estimate__actions">
              <Button to="/workflow-audit">Book a Workflow Audit</Button>
            </div>

            <div className="estimate__keep">
              {state === 'success' || state === 'preview' ? (
                <div className="calc-lead__done" role="status">
                  <div>
                    <strong>{state === 'success' ? 'Got it.' : 'Preview build: nothing was sent.'}</strong>
                    <p>{state === 'success' ? 'We will email your estimate within one working day, and only follow up about this.' : 'This preview is not connected to the lead system yet.'}</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="estimate__form">
                  <p className="estimate__keep-title">Email me this estimate</p>
                  <Field label="Name" id="estimate-name" autoComplete="name" value={lead.name} onChange={updateLead('name')} onBlur={touch('name')} error={touched.name && errors.name} />
                  <Field label="Company" id="estimate-company" autoComplete="organization" value={lead.company} onChange={updateLead('company')} onBlur={touch('company')} error={touched.company && errors.company} />
                  <Field label="Work email" id="estimate-email" type="email" autoComplete="email" value={lead.email} onChange={updateLead('email')} onBlur={touch('email')} error={touched.email && errors.email} />
                  <label className="calc-lead__consent">
                    <input type="checkbox" checked={lead.marketingConsent} onChange={updateLead('marketingConsent')} />
                    <span>{MARKETING_CONSENT_TEXT}</span>
                  </label>
                  {state === 'error' && <p className="calc-lead__error" role="alert"><PiWarningCircleBold aria-hidden="true" /> That did not go through. Try again, or email hello@adakindigital.com.</p>}
                  <Button type="submit" variant="ghost" disabled={state === 'submitting'}>
                    {state === 'submitting' ? <><PiSpinnerGap className="spin" aria-hidden="true" /> Sending</> : 'Email it to me'}
                  </Button>
                  <p className="calc-lead__small">We use these details to send your estimate and follow up once. See our <Link to="/privacy">privacy notice</Link>.</p>
                </form>
              )}
            </div>
          </>
        ) : (
          <>
            <p className="estimate__label">Your estimate</p>
            <p className="estimate__range estimate__range--empty">{answeredCount} <span>of {estimateQuestions.length} answered</span></p>
            <div className="estimate__progress" aria-hidden="true"><span style={{ width: `${(answeredCount / estimateQuestions.length) * 100}%` }} /></div>
            <p className="estimate__note">Answer every question and your price range appears here. Nothing is sent unless you ask for a copy.</p>
          </>
        )}
      </aside>
    </div>
  );
};

export default EstimateForm;
