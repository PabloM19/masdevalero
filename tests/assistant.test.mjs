import assert from 'node:assert/strict'
import test from 'node:test'
import { identifyIntent } from '../src/assistantIntent.ts'

test('the assistant recognizes intent and plant names in the three demo languages', () => {
  assert.deepEqual(identifyIntent('¿Tenéis olivos disponibles?'), { intent: 'availability', family: 'olivos' })
  assert.deepEqual(identifyIntent('Could I get a quote for yuccas?'), { intent: 'quote', family: 'yuccas' })
  assert.deepEqual(identifyIntent('Avez-vous des palmiers ?'), { intent: 'availability', family: 'palmeras' })
  assert.deepEqual(identifyIntent('Où se trouve la pépinière ?'), { intent: 'location', family: undefined })
})

test('a visit takes precedence over a date availability request', () => {
  assert.deepEqual(identifyIntent('Is there availability for a nursery visit?'), { intent: 'visit', family: undefined })
})

test('ambiguous families remain open and unmatched text uses the fallback', () => {
  assert.deepEqual(identifyIntent('Precio de olivos y palmeras'), { intent: 'quote', family: undefined })
  assert.deepEqual(identifyIntent('Olea europaea'), { intent: 'explore', family: 'olivos' })
  assert.deepEqual(identifyIntent('Lluvia el martes'), { intent: 'unknown', family: undefined })
})
