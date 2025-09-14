/**
 * Test reporting utilities for consistent test reporting across frameworks
 */

export interface TestResult {
  name: string;
  status: 'passed' | 'failed' | 'skipped' | 'pending';
  duration: number;
  error?: string;
  stack?: string;
  metadata?: any;
  tags?: string[];
  priority?: string;
  category?: string;
  owner?: string;
  jira?: string;
  requirements?: string[];
}

export interface TestSuite {
  name: string;
  tests: TestResult[];
  duration: number;
  status: 'passed' | 'failed' | 'skipped';
  metadata?: any;
}

export interface TestReport {
  suites: TestSuite[];
  totalTests: number;
  passedTests: number;
  failedTests: number;
  skippedTests: number;
  pendingTests: number;
  totalDuration: number;
  startTime: Date;
  endTime: Date;
  environment?: any;
  metadata?: any;
}

/**
 * Test reporter
 */
export class TestReporter {
  private static instance: TestReporter;
  private results: TestResult[] = [];
  private suites: TestSuite[] = [];
  private startTime: Date = new Date();
  private endTime: Date = new Date();

  constructor() {}

  /**
   * Get singleton instance
   */
  static getInstance(): TestReporter {
    if (!TestReporter.instance) {
      TestReporter.instance = new TestReporter();
    }
    return TestReporter.instance;
  }

  /**
   * Start test run
   */
  startRun(): void {
    this.startTime = new Date();
    this.results = [];
    this.suites = [];
  }

  /**
   * End test run
   */
  endRun(): void {
    this.endTime = new Date();
  }

  /**
   * Add test result
   */
  addResult(result: TestResult): void {
    this.results.push(result);
  }

  /**
   * Add test suite
   */
  addSuite(suite: TestSuite): void {
    this.suites.push(suite);
  }

  /**
   * Get test results
   */
  getResults(): TestResult[] {
    return [...this.results];
  }

  /**
   * Get test suites
   */
  getSuites(): TestSuite[] {
    return [...this.suites];
  }

  /**
   * Generate test report
   */
  generateReport(environment?: any, metadata?: any): TestReport {
    const totalTests = this.results.length;
    const passedTests = this.results.filter(r => r.status === 'passed').length;
    const failedTests = this.results.filter(r => r.status === 'failed').length;
    const skippedTests = this.results.filter(r => r.status === 'skipped').length;
    const pendingTests = this.results.filter(r => r.status === 'pending').length;
    const totalDuration = this.results.reduce((sum, r) => sum + r.duration, 0);

    return {
      suites: this.suites,
      totalTests,
      passedTests,
      failedTests,
      skippedTests,
      pendingTests,
      totalDuration,
      startTime: this.startTime,
      endTime: this.endTime,
      environment,
      metadata
    };
  }

  /**
   * Clear results
   */
  clear(): void {
    this.results = [];
    this.suites = [];
    this.startTime = new Date();
    this.endTime = new Date();
  }
}

/**
 * Report formatters
 */
export class ReportFormatters {
  /**
   * Format test report as JSON
   */
  static toJSON(report: TestReport): string {
    return JSON.stringify(report, null, 2);
  }

  /**
   * Format test report as HTML
   */
  static toHTML(report: TestReport): string {
    const html = `
<!DOCTYPE html>
<html>
<head>
    <title>Test Report</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { background-color: #f5f5f5; padding: 20px; border-radius: 5px; }
        .summary { display: flex; gap: 20px; margin: 20px 0; }
        .summary-item { padding: 10px; border-radius: 5px; text-align: center; }
        .passed { background-color: #d4edda; color: #155724; }
        .failed { background-color: #f8d7da; color: #721c24; }
        .skipped { background-color: #fff3cd; color: #856404; }
        .pending { background-color: #d1ecf1; color: #0c5460; }
        .suite { margin: 20px 0; border: 1px solid #ddd; border-radius: 5px; }
        .suite-header { background-color: #f8f9fa; padding: 10px; font-weight: bold; }
        .test { padding: 10px; border-bottom: 1px solid #eee; }
        .test:last-child { border-bottom: none; }
        .test-name { font-weight: bold; }
        .test-status { float: right; padding: 2px 8px; border-radius: 3px; font-size: 12px; }
        .test-duration { color: #666; font-size: 12px; }
        .test-error { background-color: #f8d7da; padding: 10px; margin: 10px 0; border-radius: 3px; }
        .test-stack { background-color: #f8f9fa; padding: 10px; margin: 10px 0; border-radius: 3px; font-family: monospace; font-size: 12px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Test Report</h1>
        <p>Generated on: ${report.endTime.toISOString()}</p>
        <p>Duration: ${report.totalDuration}ms</p>
    </div>
    
    <div class="summary">
        <div class="summary-item passed">
            <div>Passed</div>
            <div>${report.passedTests}</div>
        </div>
        <div class="summary-item failed">
            <div>Failed</div>
            <div>${report.failedTests}</div>
        </div>
        <div class="summary-item skipped">
            <div>Skipped</div>
            <div>${report.skippedTests}</div>
        </div>
        <div class="summary-item pending">
            <div>Pending</div>
            <div>${report.pendingTests}</div>
        </div>
    </div>
    
    ${report.suites.map(suite => `
        <div class="suite">
            <div class="suite-header">
                ${suite.name} (${suite.tests.length} tests, ${suite.duration}ms)
            </div>
            ${suite.tests.map(test => `
                <div class="test">
                    <div class="test-name">${test.name}</div>
                    <div class="test-status ${test.status}">${test.status}</div>
                    <div class="test-duration">${test.duration}ms</div>
                    ${test.error ? `<div class="test-error">${test.error}</div>` : ''}
                    ${test.stack ? `<div class="test-stack">${test.stack}</div>` : ''}
                </div>
            `).join('')}
        </div>
    `).join('')}
</body>
</html>`;
    
    return html;
  }

  /**
   * Format test report as CSV
   */
  static toCSV(report: TestReport): string {
    const headers = ['Suite', 'Test', 'Status', 'Duration', 'Error', 'Tags', 'Priority', 'Category', 'Owner', 'JIRA'];
    const rows = [headers.join(',')];
    
    report.suites.forEach(suite => {
      suite.tests.forEach(test => {
        const row = [
          suite.name,
          test.name,
          test.status,
          test.duration,
          test.error || '',
          test.tags?.join(';') || '',
          test.priority || '',
          test.category || '',
          test.owner || '',
          test.jira || ''
        ];
        rows.push(row.map(cell => `"${cell}"`).join(','));
      });
    });
    
    return rows.join('\n');
  }

  /**
   * Format test report as Markdown
   */
  static toMarkdown(report: TestReport): string {
    const md = `
# Test Report

**Generated:** ${report.endTime.toISOString()}  
**Duration:** ${report.totalDuration}ms  
**Total Tests:** ${report.totalTests}

## Summary

| Status | Count |
|--------|-------|
| Passed | ${report.passedTests} |
| Failed | ${report.failedTests} |
| Skipped | ${report.skippedTests} |
| Pending | ${report.pendingTests} |

## Test Suites

${report.suites.map(suite => `
### ${suite.name}

| Test | Status | Duration | Error |
|------|--------|----------|-------|
${suite.tests.map(test => `| ${test.name} | ${test.status} | ${test.duration}ms | ${test.error || ''} |`).join('\n')}
`).join('')}
`;
    
    return md;
  }
}

/**
 * Report utilities
 */
export const ReportUtils = {
  /**
   * Get test reporter
   */
  getReporter(): TestReporter {
    return TestReporter.getInstance();
  },

  /**
   * Create test result
   */
  createResult(
    name: string,
    status: TestResult['status'],
    duration: number,
    error?: string,
    stack?: string,
    metadata?: any
  ): TestResult {
    return {
      name,
      status,
      duration,
      error,
      stack,
      metadata
    };
  },

  /**
   * Create test suite
   */
  createSuite(
    name: string,
    tests: TestResult[],
    duration: number,
    status: TestSuite['status'],
    metadata?: any
  ): TestSuite {
    return {
      name,
      tests,
      duration,
      status,
      metadata
    };
  },

  /**
   * Save report to file
   */
  async saveReport(report: TestReport, filename: string, format: 'json' | 'html' | 'csv' | 'md'): Promise<void> {
    const fs = await import('fs/promises');
    let content: string;
    
    switch (format) {
      case 'json':
        content = ReportFormatters.toJSON(report);
        break;
      case 'html':
        content = ReportFormatters.toHTML(report);
        break;
      case 'csv':
        content = ReportFormatters.toCSV(report);
        break;
      case 'md':
        content = ReportFormatters.toMarkdown(report);
        break;
      default:
        throw new Error(`Unsupported format: ${format}`);
    }
    
    await fs.writeFile(filename, content, 'utf8');
  },

  /**
   * Generate report summary
   */
  generateSummary(report: TestReport): string {
    const passRate = ((report.passedTests / report.totalTests) * 100).toFixed(2);
    const duration = (report.totalDuration / 1000).toFixed(2);
    
    return `
Test Run Summary:
- Total Tests: ${report.totalTests}
- Passed: ${report.passedTests} (${passRate}%)
- Failed: ${report.failedTests}
- Skipped: ${report.skippedTests}
- Pending: ${report.pendingTests}
- Duration: ${duration}s
- Start Time: ${report.startTime.toISOString()}
- End Time: ${report.endTime.toISOString()}
`;
  }
};
