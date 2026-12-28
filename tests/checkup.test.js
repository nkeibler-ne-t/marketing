import assert from 'node:assert/strict'
import test from 'node:test'
import {
  BACKUPS,
  MESSAGES,
  comparisonCopy,
  dollars,
  impact,
  scoreMessages,
  shareBlurb,
  shareText,
} from '../src/data.js'

const banned = new RegExp(['24', 'x7', 'x365'].join(''), 'i')

test('inbox has the five training messages and one real note', () => {
  assert.equal(MESSAGES.length, 5)
  assert.deepEqual(
    MESSAGES.map((message) => message.id),
    ['bucharest', 'wire', 'maintenance', 'docusign', 'delivery'],
  )
  assert.equal(MESSAGES.filter((message) => message.verdict === 'legit').length, 1)
  assert.equal(MESSAGES.find((message) => message.id === 'maintenance').verdict, 'legit')
})

test('every phish previews a non-live URL and the legit note has none', () => {
  for (const message of MESSAGES) {
    assert.ok(message.flags.length >= 2)
    assert.ok(message.takeaway.length > 20)
    const blob = JSON.stringify(message)
    assert.doesNotMatch(blob, banned)
    const urls = blob.match(/https?:\/\/[^"\\]+/g) ?? []
    if (message.verdict === 'legit') {
      assert.equal(message.linkUrl, null)
      assert.equal(urls.length, 0)
    } else {
      assert.match(message.linkUrl, /^https:\/\/[^/]+\.example(\/|$)/)
      for (const url of urls) assert.match(url, /\.example/)
    }
  }
})

test('backup options and the downtime math stay honest', () => {
  assert.deepEqual(BACKUPS.map((item) => item.id), ['snooze', 'usb', 'immutable'])
  assert.match(BACKUPS[0].title, /Snooze button/)
  assert.match(BACKUPS[1].title, /USB/)
  assert.match(BACKUPS[2].title, /immutable/i)
  assert.equal(dollars(18, 75, 24), 32400)
  assert.deepEqual(impact(BACKUPS[0], 18, 75), { downtime: 32400, rework: 54000 })
  assert.deepEqual(impact(BACKUPS[2], 18, 75), { downtime: 4050, rework: 2700 })
  const compared = comparisonCopy(BACKUPS[0], 18, 75)
  assert.match(compared, /\$4,050/)
  assert.doesNotMatch(JSON.stringify(BACKUPS) + compared, banned)
})

test('score and share text stay kind and specific', () => {
  const answers = {
    bucharest: 'phish',
    wire: 'legit',
    maintenance: 'legit',
    docusign: 'phish',
    delivery: 'phish',
  }
  const score = scoreMessages(answers)
  assert.equal(score.correct, 4)
  assert.equal(score.rows.find((row) => row.id === 'wire').correct, false)
  for (let n = 0; n <= 5; n += 1) {
    const text = shareText({ correct: n, total: 5, href: 'https://checkup.example/#inbox' })
    assert.match(text, new RegExp(`${n}/5`))
    assert.match(text, /https:\/\/ne-t\.com/)
    assert.match(text, /https:\/\/checkup\.example\//)
    assert.doesNotMatch(text, banned)
    assert.ok(shareBlurb(n).length > 10)
  }
})
