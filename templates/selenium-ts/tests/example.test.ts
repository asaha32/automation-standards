import { WebDriverUtils, A11yUtils } from '@your-org/ui-testing-selenium-preset';

describe('Example Tests', () => {
  let driver: WebDriver;
  
  beforeAll(async () => {
    driver = await WebDriverUtils.createDriver('chrome');
  });
  
  afterAll(async () => {
    await WebDriverUtils.quitDriver();
  });
  
  it('should demonstrate basic functionality', async () => {
    await driver.get('/');
    const title = await driver.getTitle();
    expect(title).toContain('Example');
  });
  
  it('should demonstrate accessibility testing', async () => {
    await driver.get('/');
    const violations = await A11yUtils.quickCheck(driver);
    expect(violations).toHaveLength(0);
  });
});
