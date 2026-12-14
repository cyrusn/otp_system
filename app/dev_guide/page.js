export const metadata = {
  title: 'Developer API Guide | LPSS TOTP',
  description: 'Integrate the LPSS TOTP validation API into your application.',
};

export default function DeveloperGuidePage() {
  return (
    <main className="section">
      <div className="container is-max-desktop">
        <header className="mb-6">
          <p className="is-uppercase has-text-weight-semibold has-text-link mb-2">
            Developer guide
          </p>
          <h1 className="title is-2">Validate an authenticator code</h1>
          <p className="subtitle is-5">
            Use a registered user&apos;s current TOTP PIN to verify their
            identity for a login attempt.
          </p>
        </header>

        <section className="notification is-info is-light mb-5" aria-labelledby="login-flow-heading">
          <h2 id="login-flow-heading" className="title is-5">
            OTP verification is not a persistent login
          </h2>
          <p>
            A successful response confirms that the user supplied a valid
            authenticator code at that moment. It does not create a login
            session or issue an access token. After receiving
            <code> valid: true</code>, your application&apos;s backend should
            establish its own session or issue its own access token, then use
            that credential to keep the user signed in to your application.
            The OTP API does not accept or return that application token.
          </p>
        </section>

        <section className="box mb-5" aria-labelledby="endpoint-heading">
          <h2 id="endpoint-heading" className="title is-4">Endpoint</h2>
          <p className="mb-3">
            <span className="tag is-success is-medium mr-2">GET</span>
            <code>{'${BASE_URL}/validate'}</code>
          </p>
          <p className="mb-3">
            Set the API base URL to:
            {' '}
            <code>https://api.liping.edu.hk/otp/api</code>
          </p>
          <p>
            Send the username and current authenticator PIN as query
            parameters. The username is trimmed, and spaces or hyphens in the
            PIN are ignored.
          </p>
          <div className="content mt-4">
            <p className="mb-2"><strong>Parameters</strong></p>
            <div className="table-container">
              <table className="table is-fullwidth is-striped">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Required</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>u</code></td>
                    <td>Yes</td>
                    <td>Registered username.</td>
                  </tr>
                  <tr>
                    <td><code>p</code></td>
                    <td>Yes</td>
                    <td>Current authenticator PIN.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="box mb-5" aria-labelledby="curl-heading">
          <h2 id="curl-heading" className="title is-4">cURL example</h2>
          <p className="mb-3">
            Make this request from your application&apos;s backend. Keep the
            PIN out of browser code and avoid logging the complete URL.
          </p>
          <pre><code>{`BASE_URL='https://api.liping.edu.hk/otp/api'

curl --get "\${BASE_URL}/validate" \\
  --data-urlencode 'u=alice' \\
  --data-urlencode 'p=123456'`}</code></pre>
        </section>

        <section className="box mb-5" aria-labelledby="javascript-heading">
          <h2 id="javascript-heading" className="title is-4">JavaScript example</h2>
          <p className="mb-3">
            Run this on your application&apos;s server, not in the browser.
            Build the query string with <code>URLSearchParams</code> so values
            are URL-encoded.
          </p>
          <pre><code>{`const BASE_URL = 'https://api.liping.edu.hk/otp/api';
const endpoint = new URL(\`\${BASE_URL}/validate\`);
endpoint.search = new URLSearchParams({
  u: username,
  p: currentPin,
}).toString();

const response = await fetch(endpoint);
const result = await response.json();

if (!response.ok) {
  throw new Error(result.error || \`Request failed: \${response.status}\`);
}

if (result.valid) {
  // Create your application's own session or access token here.
  // The OTP API verifies the code but does not issue this credential.
} else {
  // Do not sign in; HTTP 200 with valid:false means the PIN did not match.
}`}</code></pre>
        </section>

        <section className="box mb-5" aria-labelledby="response-heading">
          <h2 id="response-heading" className="title is-4">Responses</h2>
          <p className="mb-3">
            A successful HTTP response can have <code>valid: false</code> when
            the username exists but the submitted PIN is incorrect. Only
            <code> valid: true</code> should allow your application to create
            its own logged-in session.
          </p>
          <pre><code>{`{
  "valid": true,
  "username": "alice",
  "appName": "Example App"
}`}</code></pre>
          <div className="table-container mt-4">
            <table className="table is-fullwidth is-striped">
              <thead>
                <tr>
                  <th>HTTP status</th>
                  <th>Meaning</th>
                  <th>Response example</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>200</code></td>
                  <td>PIN was checked. Read the <code>valid</code> boolean.</td>
                  <td><code>{'{"valid": false, "username": "alice", "appName": "Example App"}'}</code></td>
                </tr>
                <tr>
                  <td><code>400</code></td>
                  <td>Username or PIN parameter is missing.</td>
                  <td><code>{'{"valid": false, "error": "Missing parameter u (username)"}'}</code></td>
                </tr>
                <tr>
                  <td><code>404</code></td>
                  <td>No registered user matches the username.</td>
                  <td><code>{'{"valid": false, "error": "User not found"}'}</code></td>
                </tr>
                <tr>
                  <td><code>500</code></td>
                  <td>The server could not complete validation.</td>
                  <td><code>{'{"valid": false, "error": "Validation process error"}'}</code></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <aside className="notification is-warning is-light" aria-label="Security note">
          <strong>Use HTTPS and call from your backend.</strong> The PIN is
          sent in the URL query string, which may be retained in browser
          history, proxy/server logs, or monitoring tools. Keep the request
          server-side, redact query strings from logs, and never treat a PIN or
          the validation response itself as a persistent session token.
        </aside>
      </div>
    </main>
  );
}
