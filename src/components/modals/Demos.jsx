import '@fontsource-variable/noto-nastaliq-urdu'
import { useState } from 'react'
import { BellRing, Check, Minus, Plus } from 'lucide-react'
import { menu, orderTotal } from '../../data/stories'
import { num } from '../common/UI'

function Order() {
  const [items, set] = useState([0, 0, 0, 0])
  const [sent, send] = useState(false)
  const total = orderTotal(items)
  const add = (i, n) => set(items.map((count, j) => (i === j ? Math.max(0, count + n) : count)))
  return (
    <div className="order">
      <div>
        <h3>Counter order</h3>
        {menu.map(([label, price], i) => (
          <div className="menu-row" key={label}>
            <button disabled={sent} onClick={() => add(i, 1)}>
              {label}
              <small>PKR {price}</small>
            </button>
            <button
              className="icon"
              disabled={sent || items[i] === 0}
              aria-label={'Remove ' + label}
              onClick={() => add(i, -1)}
            >
              <Minus />
            </button>
            <span>{items[i]}</span>
            <button
              className="icon"
              disabled={sent}
              aria-label={'Add ' + label}
              onClick={() => add(i, 1)}
            >
              <Plus />
            </button>
          </div>
        ))}
        <div className="between">
          <b>Total</b>
          <output>PKR {total}</output>
        </div>
        <button
          className="btn primary"
          disabled={!total}
          onClick={() => {
            if (sent) set([0, 0, 0, 0])
            send(!sent)
          }}
        >
          {sent ? 'New order' : 'Send to kitchen'}
        </button>
      </div>
      <div className="printer" aria-live="polite">
        {sent ? (
          <>
            <div className="kitchen inline">
              <BellRing size={19} /> Kitchen received order
            </div>
            <div className="slot">
              <div className="ticket mono">
                <b>TABLE 04 · DINE IN</b>
                <p>Sample receipt · #0042</p>
                {menu.map(
                  ([label, price], i) =>
                    items[i] > 0 && (
                      <div key={label}>
                        <span>
                          {items[i]} × {label}
                        </span>{' '}
                        <span>{items[i] * price}</span>
                      </div>
                    ),
                )}
                <div>
                  <b>TOTAL</b>
                  <b>PKR {total}</b>
                </div>
                Thank you
              </div>
            </div>
          </>
        ) : (
          <span className="mono">Kitchen ready · Select an item</span>
        )}
      </div>
    </div>
  )
}

function Scholarship() {
  const steps = ['Personal info', 'Marks', 'Documents', 'Fee proof']
  const choices = [
    ['Sara A. · Class 10', 'Ali R. · Class 12'],
    ['84%', '89%', '92%'],
    ['Marks sheet · PDF', 'Marks sheet · Scan'],
    ['JazzCash · Receipt', 'Bank transfer · Receipt'],
  ]
  const defaults = choices.map((options) => options[0])
  const [draft, edit] = useState(defaults)
  const [state, save] = useState(0)
  const [step, setStep] = useState(0)
  return (
    <>
      <h3>Apply for a scholarship</h3>
      <div className="flow">
        {steps.map((label, i) => (
          <button
            key={label}
            disabled={i > state || state >= 4}
            aria-pressed={i === step}
            onClick={() => setStep(i)}
          >
            {num(i + 1)} {label}
          </button>
        ))}
      </div>
      <div className="meter">
        <div style={{ width: Math.min(4, state) * 25 + '%' }} />
      </div>
      <div className="demo-step" aria-live="polite" key={state + '-' + step}>
        {state < 4 ? (
          <>
            <label>
              {steps[step]}
              <select
                value={draft[step]}
                onChange={(e) => edit(draft.map((value, j) => (step === j ? e.target.value : value)))}
              >
                {choices[step].map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <p>{state ? 'Saved for this preview' : 'Step 1 of 4 · Sample student'}</p>
          </>
        ) : (
          <>
            <p>{draft.join(' / ')}</p>
            <b>Application SM-042 · {state === 4 ? 'In review' : 'Documents verified'}</b>
            <p>
              {state === 4
                ? 'The administrator checks the marks sheet and fee proof.'
                : 'The student can check the updated status with a reference and registered phone number.'}
            </p>
          </>
        )}
      </div>
      <button
        className="btn primary"
        onClick={() => {
          if (state === 5) {
            setStep(0)
            edit(defaults)
            save(0)
          } else if (state === 4) save(5)
          else {
            save(Math.max(state, step + 1))
            setStep(step + 1)
          }
        }}
      >
        {state === 5
          ? 'Start again'
          : state === 4
            ? 'Verify as administrator'
            : step === 3
              ? 'Submit application'
              : 'Save and continue'}
      </button>
    </>
  )
}

const handoffs = [
  ['Donor', 'Post a voice donation', 'Six freshly packed meals. Please collect before 7 pm.'],
  [
    'NGO',
    'Verify and assign',
    'The NGO accepts the offer, checks the collection window and matches a volunteer.',
  ],
  [
    'Volunteer',
    'Collect and track',
    'Pickup photo recorded. The volunteer can share the route while the delivery is under way.',
  ],
  [
    'Household',
    'Confirm delivery',
    'Six meals received. The administrator can review the completed handoffs and investigate a report.',
  ],
]
const clinic = [
  ['Patient', 'Patient 024 · A. Noor', 'Open a fictional patient record with two previous visits.'],
  ['Appointment', '10:30 am · Follow-up', 'Check in the patient and attach a new visit to this record.'],
  [
    'Prescription',
    'Visit 03 · Draft ready',
    'The clinician reviews a sample prescription, saves it to the visit and prepares a printed copy.',
  ],
  [
    'Billing',
    'Invoice 003 · A. Noor',
    'The consultation is added to the bill. The desktop app stores the visit and invoice locally in SQLite.',
  ],
]
function Journey({ food }) {
  const steps = food ? handoffs : clinic
  const [i, go] = useState(0)
  const [fee, setFee] = useState(false)
  const [paid, pay] = useState(false)
  const [urdu, toggle] = useState(false)
  return (
    <>
      <h3>{food ? 'Follow a donation' : 'An offline clinic visit'}</h3>
      <p>
        {food
          ? 'The admin console tracks verification and reports throughout the journey.'
          : 'React → Electron → SQLite · No network required'}
      </p>
      <div className={food ? 'flow handoff' : 'flow'}>
        {steps.map(([label], j) => (
          <button key={label} onClick={() => go(j)} aria-pressed={i === j} data-done={j < i}>
            {i > j && <Check size={14} />} {label}
          </button>
        ))}
      </div>
      <div className="meter">
        <div style={{ width: (i + 1) * 25 + '%' }}>{food && <span className="parcel" />}</div>
      </div>
      <div className="demo-step" key={i} aria-live="polite">
        <b>{steps[i][1]}</b>
        {food && i === 0 && urdu ? (
          <p lang="ur" dir="rtl">
            چھ افراد کے لیے تازہ کھانا ہے۔ شام سات بجے سے پہلے لے جائیں۔
          </p>
        ) : (
          <p>{steps[i][2]}</p>
        )}
        {!food && i === 3 && (
          <div className="billing">
            <span>Consultation · PKR 800</span>
            <label>
              <input
                type="checkbox"
                checked={fee}
                disabled={paid}
                onChange={(e) => setFee(e.target.checked)}
              />{' '}
              Include registration · PKR 100
            </label>
            <output>
              {paid ? 'Paid in cash' : 'Amount due'} · PKR {fee ? 900 : 800}
            </output>
            {paid ? (
              <small>Invoice saved in this preview. No data was sent.</small>
            ) : (
              <button className="btn outline" onClick={() => pay(true)}>
                Record cash payment
              </button>
            )}
          </div>
        )}
        {food && i === 0 && (
          <button className="text" onClick={() => toggle(!urdu)}>
            Voice transcript · {urdu ? 'Switch to English' : 'Switch to Urdu'}
          </button>
        )}
      </div>
      <button
        className="btn primary"
        onClick={() => {
          if (i === 3) {
            pay(false)
            setFee(false)
          }
          go((i + 1) % 4)
        }}
      >
        {i === 3 ? 'Start again' : 'Next · ' + steps[i + 1][0]}
      </button>
    </>
  )
}
export default function Demos({ id }) {
  const demo = {
    'scholar-motive': <Scholarship />,
    milbaant: <Journey food />,
    'restaurant-pos': <Order />,
    'clinic-ehr': <Journey />,
  }[id]
  return demo ? (
    <section className="demo">
      <div className="eyebrow">Interactive demo / Sample data only</div>
      {demo}
    </section>
  ) : null
}
