# Contact delivery

The Home contact section lazily loads `LiveContactForm`, which supplies the existing `ContactForm` with the Formspree submission service. The UI, localized field validation, focus behavior, layout, and status messages are preserved. The standalone form without a submission handler retains its explicit local-only demo behavior for isolated use; the Home section uses the live handler.

## Configuration

The team-approved public submission endpoint is defined in `src/features/home/config/contact.ts`. It is a public form URL, not an API key. Never add a Formspree account API key or hosting credential to frontend code or a `VITE_` variable.

Local development, GitHub Pages, Vercel prebuilt previews and Docker use the same default endpoint. No new hosting credentials or workflow changes are required. The endpoint can optionally be overridden at build time with `VITE_FORMSPREE_ENDPOINT` (see `.env.example`). Use a separate Formspree form for isolated manual testing when available. Restart Vite after changing local environment variables; rebuild static deployments after changing a build-time override. Only HTTPS Formspree form endpoints are accepted.

## Submission behavior

- The browser validates name, email and a message of at least ten characters before posting.
- The service sends trimmed fields and the `_gotcha` honeypot in a `POST` request with `Accept: application/json` to Formspree.
- One request is allowed at a time; the submit button is disabled and the fields are read-only while sending.
- A successful HTTP response clears the form and displays localized success feedback. An HTTP error, network failure or timeout displays localized failure feedback and preserves the fields.
- Requests are aborted after 15 seconds and never retried automatically. A timeout does not prove that the server failed to receive the submission; check Formspree before repeating an uncertain submission.
- Formspree handles server-side filtering and notifications. Honeypot and client-side validation are not guarantees against spam. A successful response is not proof of email delivery.
- The browser sends the visitor's name, email and message to Formspree; do not request sensitive information in this form.

## Dashboard setup

1. Confirm that the form is active and that its submission notification is configured for the team's verified recipient email.
2. Review spam settings and any domain restrictions. Allow the actual origins used for production and any intended test origins. A restrictive domain configuration may block localhost, preview URLs or Docker.
3. Check the Formspree submission quota and spam folder if a valid request does not trigger an email. Keep any CAPTCHA or other challenge settings compatible with the AJAX form flow and verify them manually if enabled.

## Automated verification

Run from the repository root:

```sh
npm test -- src/features/home/config/contact.test.ts src/features/home/services/submitContact.test.ts src/features/home/tests/contact-delivery.test.tsx
npm run check
```

The new tests use a mocked `fetch` and a test endpoint. They cover configuration, payload, HTTP errors including rate limiting, network failure, timeout, validation, the live Home wiring, pending state, duplicate prevention, success reset, retry and bilingual feedback. They must not send real submissions.

## Manual acceptance checks

- Open the Home contact form in a local browser. Confirm empty or invalid inputs show field errors and do not send a request.
- Submit a clearly labeled test message. In DevTools Network, check one `POST` to the configured endpoint and a successful HTTP response. Confirm the message appears in the Formspree dashboard and in the verified recipient's inbox. Reply to verify the reply-to address if configured.
- Confirm success feedback and cleared fields, then repeat in the other language.
- Simulate an offline connection or blocked request. Confirm failure feedback, retained input and the ability to retry after reconnection.
- Run a production build and repeat the delivery check on the published GitHub Pages site after deployment. Verify the Vercel preview and Docker build if those are used for acceptance.

Record actual results in `AI-USAGE.md` or the PR. Do not mark the external delivery check as passed until a real submission and recipient notification are verified.
