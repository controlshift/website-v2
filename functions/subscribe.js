import fetch from 'node-fetch';

export default async (request, context) => {
  // Only allow POST
  if (request.method !== "POST") {
    return new Response("Method Not Allowed", {status: 405});
  }

  const formData = await request.formData()
  const formObject = Object.fromEntries(formData.entries())

  const VERIFY_URL = `https://www.google.com/recaptcha/api/siteverify?secret=${process.env.RECAPTCHA_API_KEY}&response=${formObject['g-recaptcha-response']}`;
  const MAILCHIMP_LIST_ID = 'b4d8624172'

  const recaptchaResponse = await fetch(VERIFY_URL, { method: 'POST' })
  const recaptchaData = await recaptchaResponse.json()
  let result;

  if(recaptchaData.success) {
    const apiKey = process.env.MAILCHIMP_API_KEY
    const datacenter = apiKey.split('-')[1]
    const mailchimpResponse = await fetch(`https://${datacenter}.api.mailchimp.com/3.0/lists/${MAILCHIMP_LIST_ID}/members`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${Buffer.from(`any:${apiKey}`).toString('base64')}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email_address : formObject.email,
        status : 'pending'
      })
    })

    if (mailchimpResponse.ok) {
      result = {success: true, message: `Please confirm your email address by clicking on the link sent to ${formObject.email} to complete the subscription to the ControlShift mailing list.`};
    } else {
      const message = (await mailchimpResponse.json()).detail
      if (message.match(/is already a list member/)) {
        result = {success: true, message: `Please confirm your email address by clicking on the link sent to ${formObject.email} to complete the subscription to the ControlShift mailing list.`};
      } else {
        result = {success: false, message: message};
      }
    }
  } else {
    result = {success: false, message: 'reCaptcha rejected submission'}
  }

  return new Response(JSON.stringify(result), {status: 200});
}
