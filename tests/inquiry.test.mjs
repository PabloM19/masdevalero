import assert from 'node:assert/strict'
import test from 'node:test'
import { applyEntry, emptyDraft, toggleInterest, updateDraft, validateStep } from '../src/inquiryModel.ts'

test('an entry fills only the requested family, activity or reason', () => {
  const olives = applyEntry(emptyDraft, { family: 'olivos' })
  assert.deepEqual(olives.families, ['olivos'])
  assert.equal(olives.profile, '')
  assert.equal(olives.reason, '')

  const garden = applyEntry(olives, { activity: 'garden' })
  assert.equal(garden.profile, 'professional')
  assert.equal(garden.activity, 'garden')
  assert.deepEqual(garden.families, ['olivos'])
  assert.deepEqual(validateStep(garden, 1), [{ field: 'company', code: 'required' }])

  const visit = applyEntry(garden, { reason: 'visit' })
  assert.equal(visit.reason, 'visit')
  assert.equal(visit.activity, 'garden')
})

test('switching to a private profile clears only professional data', () => {
  const draft = {
    ...emptyDraft,
    profile: 'professional',
    activity: 'wholesale',
    company: 'Demo',
    reason: 'terms',
    destination: 'Lyon, Francia',
    families: ['yuccas'],
  }
  const privateDraft = updateDraft(draft, { profile: 'private' })
  assert.equal(privateDraft.activity, '')
  assert.equal(privateDraft.company, '')
  assert.equal(privateDraft.reason, '')
  assert.equal(privateDraft.destination, 'Lyon, Francia')
  assert.deepEqual(privateDraft.families, ['yuccas'])
  assert.deepEqual(validateStep(privateDraft, 1), [])
  assert.equal(updateDraft({ ...draft, reason: 'quote' }, { profile: 'private' }).reason, 'quote')
})

test('interest can contain several families or the standalone undecided choice', () => {
  assert.deepEqual(toggleInterest(['olivos'], 'palmeras'), ['olivos', 'palmeras'])
  assert.deepEqual(toggleInterest(['olivos', 'palmeras'], 'undecided'), ['undecided'])
  assert.deepEqual(toggleInterest(['undecided'], 'yuccas'), ['yuccas'])
  assert.deepEqual(toggleInterest(['yuccas'], 'yuccas'), [])
})

test('client validation accepts a preliminary enquiry and rejects whitespace', () => {
  const draft = {
    ...emptyDraft,
    reason: 'quote',
    families: ['undecided'],
    destination: 'Por definir',
    description: 'Los tamaños y las cantidades están por definir.',
  }
  assert.deepEqual(validateStep(draft, 2), [])
  assert.deepEqual(validateStep({ ...draft, families: [], description: '   ' }, 2), [
    { field: 'families', code: 'required' },
    { field: 'description', code: 'required' },
  ])
})

test('email is always validated and the phone belongs only to its own branch', () => {
  const draft = {
    ...emptyDraft,
    contactName: 'Alex Demo',
    email: 'invalid',
    channel: 'phone',
    phone: '123',
  }
  assert.deepEqual(validateStep(draft, 3), [
    { field: 'email', code: 'email' },
    { field: 'phone', code: 'phone' },
  ])
  const phoneDraft = { ...draft, email: 'alex@example.com', phone: '+33 (0)1 23 45 67 89' }
  assert.deepEqual(validateStep(phoneDraft, 3), [])
  const emailDraft = updateDraft(phoneDraft, { channel: 'email' })
  assert.equal(emailDraft.phone, '')
  assert.deepEqual(validateStep(emailDraft, 3), [])
  assert.deepEqual(validateStep({ ...emailDraft, channel: 'phone' }, 3), [{ field: 'phone', code: 'required' }])
})

test('a catalogue entry carries its format into an editable enquiry without clearing the contact', () => {
  const draft = { ...emptyDraft, profile: 'professional', company: 'Garden', contactName: 'Alex' }
  const description = 'Olea europaea — Europaea · 25 L · 12-14 Ø'
  const next = applyEntry(draft, { family: 'olivos', reason: 'availability', description })
  assert.equal(next.description, description)
  assert.equal(next.company, 'Garden')
  assert.equal(next.contactName, 'Alex')
  assert.equal(updateDraft(next, { description: '100 ejemplares para Valencia' }).description, '100 ejemplares para Valencia')
})
