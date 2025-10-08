// cypress.config.js
const { defineConfig } = require('cypress')
const fs = require('fs')
const path = require('path')

function readJson(p) {
  return JSON.parse(fs.readFileSync(p, 'utf-8'))
}

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://the-internet.herokuapp.com',
    defaultCommandTimeout: 15000,
    viewportWidth: 1280,
    viewportHeight: 800,
    video: false,
    retries: { runMode: 2, openMode: 0 },

    setupNodeEvents(on, config) {
      // pick env (default: qa)
      const envName = config.env.envName || 'qa'
      const envPath = path.join(__dirname, 'cypress', 'config', `env.${envName}.json`)

      // merge env config if present
      if (fs.existsSync(envPath)) {
        const envCfg = readJson(envPath)
        if (envCfg.baseUrl) config.baseUrl = envCfg.baseUrl
        if (envCfg.credentials) {
          config.env = {
            ...config.env,
            credentials: envCfg.credentials,
          }
        }
      }
      return config
    }
  }
})
