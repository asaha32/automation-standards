import { defineConfig } from 'cypress';
import { EnvironmentUtils } from '@your-org/ui-testing-core';

// Get environment configuration
const envConfig = EnvironmentUtils.getCurrentConfig();

/**
 * Cypress configuration with UI testing standards
 */
export default defineConfig({
  e2e: {
    // Base URL for tests
    baseUrl: envConfig.baseUrl,
    
    // Test file patterns
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    
    // Support file
    supportFile: 'cypress/support/e2e.ts',
    
    // Fixtures folder
    fixturesFolder: 'cypress/fixtures',
    
    // Screenshots folder
    screenshotsFolder: 'cypress/screenshots',
    
    // Videos folder
    videosFolder: 'cypress/videos',
    
    // Viewport settings
    viewportWidth: envConfig.viewport.width,
    viewportHeight: envConfig.viewport.height,
    
    // Default command timeout
    defaultCommandTimeout: 10000,
    
    // Request timeout
    requestTimeout: 10000,
    
    // Response timeout
    responseTimeout: 10000,
    
    // Page load timeout
    pageLoadTimeout: 30000,
    
    // Video recording
    video: true,
    videoCompression: 32,
    
    // Screenshot on failure
    screenshotOnRunFailure: true,
    
    // Retry configuration
    retries: {
      runMode: 2,
      openMode: 0
    },
    
    // Experimental features
    experimentalStudio: true,
    experimentalMemoryManagement: true,
    
    // Setup and teardown
    setupNodeEvents(on, config) {
      // Custom tasks
      on('task', {
        log(message) {
          console.log(message);
          return null;
        },
        
        // Database tasks
        'db:seed': () => {
          // Seed database
          return null;
        },
        
        'db:clean': () => {
          // Clean database
          return null;
        },
        
        // File tasks
        'file:read': (filePath) => {
          // Read file
          return null;
        },
        
        'file:write': ({ filePath, content }) => {
          // Write file
          return null;
        }
      });
      
      // Custom events
      on('before:browser:launch', (browser, launchOptions) => {
        // Browser launch options
        if (browser.name === 'chrome') {
          launchOptions.args.push('--disable-web-security');
          launchOptions.args.push('--disable-features=VizDisplayCompositor');
        }
        
        return launchOptions;
      });
      
      // Configuration
      config.env = {
        ...config.env,
        ...envConfig
      };
      
      return config;
    }
  },
  
  component: {
    devServer: {
      framework: 'react',
      bundler: 'vite'
    },
    specPattern: 'src/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/component.ts'
  }
});
