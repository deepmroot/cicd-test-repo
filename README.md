# CI/CD Test Repository

This is a test repository to validate GitHub Actions CI/CD pipeline setup.

## Features

- ✅ Automated builds on push and pull requests
- ✅ TypeScript validation
- ✅ Test execution
- ✅ Build artifact uploads
- ✅ Automated PR comments

## CI/CD Pipeline

The pipeline automatically:
1. Installs dependencies
2. Runs tests
3. Builds the project
4. Validates TypeScript
5. Uploads build artifacts
6. Comments on PRs with status

## Local Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Run tests
npm test
```

## Testing the Pipeline

1. **Create a feature branch:**
   ```bash
   git checkout -b feature/test-feature
   ```

2. **Make a change** to `src/App.tsx`

3. **Commit and push:**
   ```bash
   git add .
   git commit -m "feat: test CI/CD pipeline"
   git push origin feature/test-feature
   ```

4. **Create a Pull Request** on GitHub

5. **Watch the CI pipeline run** in the Actions tab

## Branch Protection (Recommended)

Set up branch protection for `main`:
1. Go to Settings → Branches → Add rule
2. Branch name pattern: `main`
3. Enable:
   - ✅ Require a pull request before merging
   - ✅ Require status checks to pass
   - ✅ Require branches to be up to date

## Collaboration Workflow

1. Create feature branch
2. Make changes
3. Push branch
4. Create PR
5. Wait for CI checks
6. Get review approval
7. Merge to main
