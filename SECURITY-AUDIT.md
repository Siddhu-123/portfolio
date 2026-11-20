# Security audit

## Medium — Build job has deployment credentials

**Location:** `.github/workflows/pages.yml:8`–`11`, `:18`–`27`

The workflow grants Pages write and OIDC token permissions to both jobs, including the build job that runs dependency installation and build scripts. Checkout also persists its Git credentials by default.

**Impact and scenario:** If a dependency lifecycle script or build dependency is compromised, it can run inside the build job and access the checkout credentials and request an OIDC token. Those credentials may allow unauthorized Pages or other trusted OIDC actions, depending on the repository's deployment and trust configuration. The compromised build can also alter the published artifact.

**Fix:** Set workflow permissions to `contents: read`, grant `pages: write` and `id-token: write` only to the deploy job, and set `persist-credentials: false` on checkout. Review dependency updates and lockfile changes.

## Low — GitHub Actions use mutable version tags

**Location:** `.github/workflows/pages.yml:21`–`22`, `:28`–`29`, `:41`

**Impact and scenario:** The actions are referenced by tags rather than immutable commit hashes. If an action's tag is moved after a maintainer account or action repository is compromised, a later deployment can execute attacker-controlled code, including in the privileged deploy job.

**Fix:** Pin each action to a reviewed full commit SHA and use an automated update process to review future version changes.

## Coverage and limits

Reviewed the application source, workflow, dependency manifests, tracked file modes, current tracked source and available Git history for common secret patterns. Checked browser storage, external links, injection and HTML-rendering sinks, network configuration, and the presence of server-side authentication, sessions and state-changing endpoints. No further actionable issue was identified in those areas. Secret-pattern scanning is not exhaustive; credential files were not opened. Binary media and ignored local files were not inspected for embedded data or secrets.

A current complete dependency advisory check remains outstanding: the npm registry was unreachable. An offline `npm audit` returned no advisories, but its cache is not a reliable substitute for a current registry response. The published React Server Components advisory [GHSA-xqc2-xf4c-x3h3](https://github.com/react/react/security/advisories/GHSA-xqc2-xf4c-x3h3) concerns server packages not present in this static application; it is not reported as an applicable finding. Run `npm audit` with registry access to check the full lockfile.

## Resolution

- **Medium — Build job has deployment credentials:** Fixed (`.github/workflows/pages.yml`). Workflow permissions are `contents: read`; `pages: write` and `id-token: write` apply only to the deploy job; checkout uses `persist-credentials: false`; `configure-pages` moved to the deploy job.
- **Low — GitHub Actions use mutable version tags:** Fixed. All actions pinned to full commit SHAs (tag kept as a comment). Manual: enable Dependabot for `github-actions` to review future updates.
