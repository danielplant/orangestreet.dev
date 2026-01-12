const BUTTONDOWN_API_KEY = process.env.BUTTONDOWN_API_KEY;
const BUTTONDOWN_API_URL = 'https://api.buttondown.email/v1/subscribers';

export async function subscribeEmail(email: string): Promise<boolean> {
  // If no API key configured, just log and return success for development
  if (!BUTTONDOWN_API_KEY) {
    console.log(`[Dev] Would subscribe: ${email}`);
    return true;
  }

  try {
    const response = await fetch(BUTTONDOWN_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Token ${BUTTONDOWN_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        tags: ['website'],
      }),
    });

    if (response.ok) {
      return true;
    }

    // Handle already subscribed case
    if (response.status === 400) {
      const data = await response.json();
      if (data.email && data.email.includes('already subscribed')) {
        return true;
      }
    }

    console.error('Buttondown error:', await response.text());
    return false;
  } catch (error) {
    console.error('Email subscription error:', error);
    return false;
  }
}

// For sending newsletters (future use)
export async function sendNewsletter(
  subject: string,
  body: string,
  _options?: { draft?: boolean }
): Promise<boolean> {
  if (!BUTTONDOWN_API_KEY) {
    console.log(`[Dev] Would send newsletter: ${subject}`);
    return true;
  }

  // Implementation for sending newsletters
  // This would hit /v1/emails endpoint
  console.log('Newsletter sending not yet implemented');
  return false;
}
