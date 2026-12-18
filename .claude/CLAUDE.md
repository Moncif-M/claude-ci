## Testing Standards (CI Context)
- Naming pattern: `*.test.ts` for unit tests, `*.integration.test.ts` for database-backed tests.
- Use factory functions from `test/factories/` for test data creation.
- Integration tests use the test database via `test/setup/db.ts`.
- Do not test private implementation details.
- Coverage target: 80% branch coverage for new code.
- Available fixtures: `test/fixtures/users.json`, `test/fixtures/orders.json`.

## Review Criteria
- **Critical**: security issues, data loss risk, authentication bypass.
- **Major**: missing error handling, uncovered edge cases, missing assertions on failure paths.
- **Minor**: naming conventions, style inconsistencies, non-blocking readability improvements.
