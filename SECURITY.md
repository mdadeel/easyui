# Security Policy

## Reporting a Vulnerability

We take the security of EasyUI seriously. If you discover a security vulnerability, please report it responsibly.

**Email**: security@mdadeel125.workers.dev

Please include:
- A description of the vulnerability.
- Steps to reproduce.
- Potential impact.
- Any suggested remediation (optional).

We will acknowledge your report within 48 hours and provide updates throughout the investigation.

## Security Best Practices

- **Never commit secrets** to the repository. Use environment variables and the project's `.env.example` as a template.
- **Review dependencies** before adding new ones. Run `pnpm audit` regularly.
- **Keep dependencies updated**. Use `pnpm update` or tools like Dependabot.
- **Follow secure coding practices**: input validation, output encoding, least privilege.

## Supported Versions

| Version | Supported |
|---------|-----------|
| latest  | ✓        |
| < 1.0   | ✗        |

## Disclosure Policy

We follow responsible disclosure. We request that you:
- Give us 90 days to investigate and fix valid vulnerabilities.
- Provide any information that helps us understand and reproduce the issue.
- Do not publicly disclose the vulnerability until we have released a fix.