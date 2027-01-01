import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { PROJECTS } from '../src/data/projects.js'
import { projectStory, orderTotal } from '../src/data/stories.js'
import { related, connections } from '../src/data/layers.js'
import { CV_PDF_BASE64 } from '../src/data/cvPdfData.js'
import * as creds from '../src/data/certificates.js'

test('Every project has a story and existing images. Source links identify a repository.', () => {
  assert.equal(new Set(PROJECTS.map((p) => p.id)).size, 8)
  for (const project of PROJECTS) {
    const story = projectStory(project)
    assert.ok(Object.values(story).every(Boolean))
    assert.equal(story.nodes.length, 3)
    if (project.github) assert.match(project.github, /^https:\/\/github.com\/luqmanwazir6\/.+/)
    for (const file of [project.image, ...(project.gallery || []).map((s) => s.src)])
      assert.ok(existsSync('public/images/projects/' + file))
  }
})
test('Credential scans and CV download match the archive', () => {
  const certs = Object.values(creds).flat()
  assert.equal(new Set(certs.map((c) => c.id)).size, 19)
  assert.equal(certs.filter((c) => c.verifyUrl).length, 15)
  certs.forEach((c) => assert.ok(existsSync('public/certificates/' + c.image)))
  assert.equal(readFileSync('public/cv.pdf').toString('base64'), CV_PDF_BASE64)
})
test('Only documented relationships appear', () => {
  assert.deepEqual(
    related('SQLite').map((p) => p.id),
    ['clinic-ehr', 'restaurant-pos'],
  )
  assert.equal(related('PostgreSQL').length, 0)
  assert.equal(related('React').length, 8)
  assert.ok(connections('MongoDB').includes('Express'))
  assert.ok(!connections('MongoDB').includes('Electron'))
  assert.deepEqual(connections('Docker'), [])
})
test('POS total follows the quantities', () => {
  assert.equal(orderTotal([0, 0, 0, 0]), 0)
  assert.equal(orderTotal([2, 0, 1, 1]), 1010)
})
