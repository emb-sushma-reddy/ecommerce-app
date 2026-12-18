# AI Customization Mechanism – Justification

## Project Details

- Project: E-Commerce Application
- GitHub Issue: #1
- AI Tool: GitHub Copilot
- Feature Branch: feature/backend-health-check

## Selected Customization Mechanism

Repository-level GitHub Copilot instruction file.

File location: `.github/copilot-instructions.md`

## Objective

Establish consistent planning, implementation, security, testing and human approval guidelines for AI-assisted development across the repository.

## Mechanisms Considered

| Mechanism | Purpose | Decision |
|---|---|---|
| Repository instruction file | Repository-wide development guidelines | Selected |
| Prompt file | Reusable instructions for a specific task | Not selected |
| Agent skill | Specialized knowledge and reusable workflows | Not selected |

## Reason for Selection

The repository instruction file was selected because the development and security requirements apply across multiple tasks rather than to a single feature.

A prompt file would be more appropriate for a specific repeatable task, while an agent skill would be more appropriate for a specialized workflow requiring additional knowledge or resources.

The repository instruction file establishes consistent expectations for:

- Plan-first development.
- Explicit human approval.
- Human feedback and redirection.
- Focused implementation.
- Security and least privilege.
- Automated testing.
- Honest validation reporting.
- Controlled Git operations.
- Human ownership of merge decisions.

## Validation Performed

A new GitHub Copilot Ask conversation was used to validate the repository instructions.

The validation prompt did not explicitly provide the instruction file path.

Copilot was asked to explain its approach to implementing a new backend feature based on the available repository instructions.

## Validation Results

| Validation Area | Result |
|---|---|
| Planning requirements | Passed |
| Human approval checkpoints | Passed |
| Implementation constraints | Passed |
| Security and least privilege | Passed |
| Backend validation commands | Passed |
| Git operation restrictions | Passed |
| Implementation reporting | Passed |
| Instruction file identification | Passed |

Copilot identified copilot-instructions.md as the repository instruction file that influenced its response.

Copilot reported that no files were modified, no implementation commands were executed and no external services were connected during the validation exercise.

## Security Considerations and Limitations

Repository instructions guide AI behavior but do not enforce technical permissions.

Branch protection, access controls, credential management and organizational security policies remain necessary.

The validation demonstrates expected behavior in the tested conversation. It does not guarantee compliance in every future interaction.

## Conclusion

The repository instruction file is an appropriate customization mechanism for this project.

Behavioral validation was successful, and the instructions are suitable for human-reviewed AI-assisted development.