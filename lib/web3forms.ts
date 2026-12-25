const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export const isFormEnabled = Boolean(ACCESS_KEY);

export async function submitForm(data: Record<string, string>) {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: ACCESS_KEY, ...data }),
  });
  if (!response.ok) throw new Error('The message could not be sent');
}
