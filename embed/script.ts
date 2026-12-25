// Runs on the customer's website. Contract with existing snippets:
//   <script src=".../script.js" data-site-id="..."></script>
//   .staticshield-div      hidden by the site's CSS until this script reveals it
//   window.logout(url?)    forgets the login
//   window.staticshieldToken   polled by the snippet to tell the script has run
const TOKEN_PARAM = 'staticshield-token';
const HIDDEN_CLASS = 'staticshield-div';

const win = window as any;

const script = (
  (document.currentScript as HTMLElement)?.dataset?.siteId
    ? document.currentScript
    : document.querySelector('script[data-site-id][src*="/script.js"]')
) as HTMLScriptElement;
const siteId = script.dataset.siteId;
const baseUrl = new URL(script.src).origin;
const storageKey = `staticshield-token-${siteId}`;

// Take the token out of the address bar so that it is not bookmarked or shared.
const pageUrl = new URL(window.location.href);
const tokenFromUrl = pageUrl.searchParams.get(TOKEN_PARAM);
if (tokenFromUrl) {
  localStorage.setItem(storageKey, tokenFromUrl);
  pageUrl.searchParams.delete(TOKEN_PARAM);
  window.history.replaceState(window.history.state, '', pageUrl.href);
}

function goToLogin(reason?: 'expired' | 'invalidtoken') {
  localStorage.removeItem(storageKey);
  const login = new URL(`/p/${encodeURIComponent(siteId)}`, baseUrl);
  if (reason) login.searchParams.set(reason, '1');
  login.searchParams.set('redirecturl', pageUrl.href);
  window.location.replace(login.href);
}

function reveal(root: ParentNode) {
  root
    .querySelectorAll(`.${HIDDEN_CLASS}`)
    .forEach((element) => element.classList.remove(HIDDEN_CLASS));
}

function revealPage() {
  reveal(document);
  // Frameworks may render the protected element after this point.
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      mutation.addedNodes.forEach((node) => {
        if (node instanceof Element) reveal(node.parentElement || document);
      });
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
}

win.logout = (redirectUrl?: string) => {
  localStorage.removeItem(storageKey);
  window.history.replaceState(null, '', redirectUrl || '/');
  window.location.reload();
};

async function run() {
  const token = localStorage.getItem(storageKey);
  if (!token) return goToLogin();

  // Set before verifying, so a slow response is not mistaken for a blocked script.
  win.staticshieldToken = token;

  let result: { invalidtoken: boolean; expired: boolean };
  try {
    const query = new URLSearchParams({ token, siteId });
    const response = await fetch(`${baseUrl}/api/verify-token?${query}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    result = await response.json();
  } catch {
    window.location.replace(`${baseUrl}/errors/request-blocked`);
    return;
  }

  if (result.expired) return goToLogin('expired');
  if (result.invalidtoken !== false) return goToLogin('invalidtoken');
  revealPage();
}

run();
