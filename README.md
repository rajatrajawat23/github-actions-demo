# GitHub Actions + Claude Code Workflow Demo

This project demonstrates how to integrate Claude Code with GitHub Actions for automated development workflows.

## Project Structure
```
github-actions-demo/
├── .github/workflows/
│   ├── ci-cd.yml                 # Main CI/CD pipeline
│   ├── automated-pr.yml          # Auto-fix issues and create PRs
│   └── claude-code-integration.yml # Claude Code specific workflows
├── src/
│   ├── calculator.js             # Core business logic
│   └── api.js                    # Express API server
├── tests/
│   ├── calculator.test.js        # Unit tests
│   └── api.test.js              # API integration tests
└── package.json
```

## Workflow Features

### 1. **CI/CD Pipeline** (`ci-cd.yml`)
- **Triggers**: Push to main/develop, Pull requests
- **Jobs**:
  - Lint code
  - Run tests on multiple Node versions
  - Build and security scan
  - Deploy to staging (develop branch)
  - Deploy to production (main branch)

### 2. **Automated PR Creation** (`automated-pr.yml`)
- **Trigger**: When issue is labeled with 'auto-fix'
- **Actions**:
  - Creates feature branch
  - Runs automated fixes
  - Creates PR with changes

### 3. **Claude Code Integration** (`claude-code-integration.yml`)
- **Manual Trigger**: Choose task (review/optimize/test/refactor/document)
- **PR Trigger**: Automatic code review on PR
- **Capabilities**:
  - Code review and suggestions
  - Performance optimization
  - Test generation
  - Code refactoring
  - Documentation generation

## How Claude Code Enhances Your Workflow

### Local Development with Claude Code
```bash
# Ask Claude Code to review your changes
claude-code "Review my changes and suggest improvements"

# Generate tests for new features
claude-code "Generate tests for the calculator functions"

# Refactor code
claude-code "Refactor the API to use middleware for error handling"
```

### GitHub Actions Integration
When you push code or create PRs, GitHub Actions can:
1. Trigger Claude Code for automatic review
2. Generate test cases for uncovered code
3. Suggest performance optimizations
4. Create documentation

## Setup Instructions

1. **Install dependencies**:
```bash
npm install
```

2. **Run tests locally**:
```bash
npm test
```

3. **Start development server**:
```bash
npm run dev
```

4. **Initialize Git repository**:
```bash
git init
git add .
git commit -m "Initial commit"
```

5. **Push to GitHub**:
```bash
git remote add origin YOUR_REPO_URL
git push -u origin main
```

## Environment Variables for GitHub Actions

Add these secrets to your GitHub repository:
- `SLACK_WEBHOOK`: For notifications
- `DEPLOY_KEY`: For production deployment
- `CLAUDE_API_KEY`: For Claude Code integration (future)

## Example Workflow Scenarios

### Scenario 1: Automated Bug Fix
1. User creates issue: "Calculator divide function returns Infinity for 0/0"
2. Label issue with 'auto-fix'
3. GitHub Action triggers Claude Code
4. Claude Code fixes the issue
5. Creates PR with fix

### Scenario 2: Code Review on PR
1. Developer creates PR with new feature
2. GitHub Action runs tests and linting
3. Claude Code reviews changes
4. Posts review comments on PR
5. Suggests improvements

### Scenario 3: Performance Optimization
1. Manually trigger workflow
2. Select 'optimize' task
3. Claude Code analyzes code
4. Suggests performance improvements
5. Creates PR with optimizations

## Benefits of This Setup

✅ **Automated Quality Checks**: Every push is tested and validated
✅ **Multi-environment Deployment**: Separate staging and production flows
✅ **AI-Powered Code Review**: Claude Code provides intelligent suggestions
✅ **Automated Issue Resolution**: Some issues can be fixed automatically
✅ **Comprehensive Testing**: Matrix testing across Node versions
✅ **Security Scanning**: Automatic vulnerability detection

## Next Steps

1. Customize workflows for your needs
2. Add more sophisticated Claude Code integrations
3. Implement actual deployment scripts
4. Add monitoring and alerts
5. Integrate with your existing tools (Jira, Slack, etc.)

This setup provides a solid foundation for modern DevOps practices enhanced with AI capabilities!