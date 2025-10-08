# The-Internet Cypress E2E Suite

End-to-end tests for **https://the-internet.herokuapp.com** covering authentication, dynamic content, tricky elements (iframes, file upload, checkboxes/dropdown), and smoke checks. The suite follows Page Object Model (POM), uses custom Cypress commands, and includes stable waiting strategies.

---

## 1) Requirements

- **Node.js** 18+ (tested with Node 22)
- **Cypress** 15.x
- OS: Windows/macOS/Linux

---

## 2) Installation


npm ci
Install helper plugins (already referenced in support/e2e.js):


npm i -D cypress-file-upload cypress-iframe @4tw/cypress-drag-drop cypress-real-events

## 3) Configuration
Create cypress.env.json in the project root(do not commit secrets):

{
  "credentials": {
    "validUser":   { "username": "tomsmith", "password": "SuperSecretPassword!" },
    "invalidUser": { "username": "wrong",    "password": "wrong" }
  }
}

cypress.config.js should include:

const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://the-internet.herokuapp.com'
  },
  retries: { runMode: 2, openMode: 0 },
  video: false
})

## 4) Project Structure

cypress/
  e2e/
    sanity/
      setup.cy.js
      auth-smoke.cy.js
    auth/
      login.cy.js
    dynamic/
      dynamic-loading.cy.js
    tricky/
      file-upload.cy.js
      iframe.cy.js
      checkboxes-dropdown.cy.js
      # (optional) drag-drop.cy.js
  fixtures/
    contact.json
    sample.txt
  pages/
    LoginPage.js
  support/
    commands.js
    helpers.js
    e2e.js
cypress.env.json
cypress.config.js
package.json
README.md

## 5) Custom Commands & Utilities
cypress/support/e2e.js

import './commands'
import './helpers'
import 'cypress-iframe'
import 'cypress-file-upload'
import 'cypress-real-events/support'

beforeEach(() => {
  cy.viewport(1366, 768)
  // Silence analytics noise in logs
  cy.intercept({ url: /optimizely\.com/ }, { statusCode: 204, body: '' })
})

Common commands:

cy.loginUI(username, password) – UI login via POM

cy.shouldHaveFlash(text) – assert flash banner text

cy.withinIframe(iframeSelector, cb) – operate inside iframes

cy.safeClick(selector) – visible + enabled click helper

## 6) How to Run
Open interactive test runner:
npx cypress open

Headless runs:

# all specs
npx cypress run

# Run ALL tests with a visible browser
npx cypress run --headed --browser chrome --spec 'cypress/e2e/**/*.cy.js'

# sanity pack only
npx cypress run --spec "cypress/e2e/sanity/**/*.cy.js"

# tricky elements (PowerShell prefers single quotes)
npx cypress run --spec 'cypress/e2e/tricky/**/*.cy.js'
On Windows, always run from the project root or pass --project "C:\path\to\the-internet-cypress".

# 7) Scenarios Covered
Authentication: valid + invalid login (flash message assertions)

Sanity: baseUrl reachable, env credentials loaded, fixtures present, commands wired

Dynamic Loading: Example 1 (hidden → shown) & Example 2 (absent → added), with stable waits

IFrame (TinyMCE): type & verify content inside an iframe (handles slow/readonly states)

File Upload: upload fixture file and verify server echo

Checkboxes & Dropdown: toggle and select behaviour

(Optional) Drag & Drop: HTML5 dnd using @4tw/cypress-drag-drop

## 8) Test Approach
Architecture: Page Object Model for page flows; custom commands for reusable interactions.

Waiting Strategy: Prefer Cypress’s built-in retries (.should, cy.contains) and network-aware waits with cy.intercept(...).as(...); cy.wait('@alias') to stabilize dynamic content.

Data Management: Secrets/credentials in cypress.env.json; mock payloads in cypress/fixtures/.

Hooks: beforeEach sets viewport and stubs noisy third-party calls.

## 9) Challenges & Solutions
Flaky dynamic content: Use text-based retries and optional XHR aliasing.

IFrame timing / readonly states: Use cypress-iframe (frameLoaded, iframe().find(...)); focus body#tinymce then {selectall} + type.

File upload input: Use cypress-file-upload plugin to attach fixture files reliably.

Windows globbing/paths: Use single quotes around --spec globs; run from project root.

## 10) Optional Extras
Drag & Drop Spec


npm i -D @4tw/cypress-drag-drop
cypress/support/e2e.js:


import '@4tw/cypress-drag-drop'
cypress/e2e/tricky/drag-drop.cy.js:


describe('Drag & Drop', () => {
  it('drags A to B', () => {
    cy.visit('/drag_and_drop')
    cy.get('#column-a').drag('#column-b')
    cy.get('#column-b header').should('contain.text', 'A')
  })
})

Run:

npx cypress run --config-file cypress.config.staging.js

## 11) Troubleshooting
“No spec files found” → Run from project root or add --project "full\path". Use single quotes for globs in PowerShell.

“Returned a promise while invoking cy command” → Don’t make hooks async, don’t return Promises around cy.*. Keep Cypress commands at the top level of the hook.

IFrame test times out → Ensure import 'cypress-iframe', call cy.frameLoaded('#mce_0_ifr'), then focus body#tinymce and type with {selectall}.

## 12) What Reviewers Can Expect
Clean, maintainable folder structure

POM + reusable commands/utilities

Stable waits for dynamic content

Coverage of common web interactions & edge cases

Clear setup/run instructions (this README)