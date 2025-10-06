# Copilot Instructions for TODO Manager (Salesforce DX)

## Project Overview
This is a Salesforce DX project for managing TODO tasks, leveraging Lightning Web Components (LWC) and Apex. The main app logic resides in `force-app/main/default/lwc/taskManager/` and related Apex classes.

## Architecture & Key Components
- **LWC Frontend**: UI logic is in `taskManager/` (HTML, JS, XML). Test files are in `__tests__/`.
- **Apex Backend**: Business logic and data access are in `force-app/main/default/classes/`.
- **SOQL Scripts**: Query samples in `scripts/soql/`.
- **Scratch Org Config**: Project setup in `config/project-scratch-def.json` and `sfdx-project.json`.

## Developer Workflows
- **Deploy to Salesforce**: Use Salesforce CLI (`sfdx force:source:push` for scratch orgs).
- **Run Apex Scripts**: Use `sfdx force:apex:execute -f scripts/apex/hello.apex`.
- **Run SOQL Queries**: Use `sfdx force:data:soql:query -f scripts/soql/account.soql`.
- **Test LWC**: Run `npm test` (Jest config in `jest.config.js`).
- **Lint JS**: Run `npx eslint force-app/main/default/lwc/taskManager/*.js` (config in `eslint.config.js`).

## Project-Specific Patterns
- **LWC Naming**: Components use camelCase, e.g., `taskManager`.
- **Test Placement**: LWC tests are in `__tests__` subfolders.
- **Apex Classes**: Business logic is separated from triggers and UI.
- **Config Files**: All org/project config is in `config/` and root JSON files.

## Integration Points
- **Salesforce Platform**: All code is deployed and run in Salesforce scratch orgs.
- **External Scripts**: Use CLI scripts in `scripts/` for automation.

## Examples
- To deploy changes: `sfdx force:source:push`
- To run LWC tests: `npm test`
- To execute Apex: `sfdx force:apex:execute -f scripts/apex/hello.apex`

## References
- See [README.md](../../README.md) for official Salesforce DX docs and links.

---
**Update this file if project structure or workflows change.**
