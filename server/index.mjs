import http from 'node:http';

const PORT = Number(process.env.PORT || 3001);
const TARGET_EMAIL = process.env.ENQUIRY_TO_EMAIL || 'ranganathan2680@gmail.com';

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  });
  res.end(JSON.stringify(payload));
}

async function trySendSmtpEmail(enquiry) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return {
      delivered: false,
      message:
        'Backend SMTP credentials (SMTP_HOST, SMTP_USER, SMTP_PASS) are not configured. Use the direct email enquiry button to send to ranganathan2680@gmail.com.',
    };
  }

  let nodemailer;
  try {
    nodemailer = await import('nodemailer');
  } catch {
    return {
      delivered: false,
      message:
        'Optional package "nodemailer" is not installed on the server. Install nodemailer and set SMTP environment variables for automated delivery, or use the direct email enquiry button below.',
    };
  }

  const transporter = nodemailer.default.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: Number(SMTP_PORT || 587) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Subam Pattu Center Website" <${SMTP_USER}>`,
    to: TARGET_EMAIL,
    replyTo: enquiry.email,
    subject: `Saree Enquiry — ${enquiry.sareeCategory} (${enquiry.customerName})`,
    text: [
      `Customer Name: ${enquiry.customerName}`,
      `Phone Number: ${enquiry.phoneNumber}`,
      `Email: ${enquiry.email}`,
      `Saree Category: ${enquiry.sareeCategory}`,
      '',
      'Message:',
      enquiry.message,
    ].join('\n'),
  });

  return { delivered: true };
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
    });
    res.end();
    return;
  }

  if (req.url === '/api/enquiry' && req.method === 'POST') {
    let rawBody = '';
    req.on('data', (chunk) => {
      rawBody += chunk;
      if (rawBody.length > 64_000) req.destroy();
    });

    req.on('end', async () => {
      try {
        const body = JSON.parse(rawBody || '{}');
        const customerName = String(body.customerName || '').trim();
        const phoneNumber = String(body.phoneNumber || '').trim();
        const email = String(body.email || '').trim();
        const sareeCategory = String(body.sareeCategory || '').trim();
        const message = String(body.message || '').trim();

        if (!customerName || !phoneNumber || !email || !sareeCategory || !message) {
          sendJson(res, 400, {
            delivered: false,
            message: 'All required enquiry fields must be provided.',
          });
          return;
        }

        const result = await trySendSmtpEmail({
          customerName,
          phoneNumber,
          email,
          sareeCategory,
          message,
        });
        sendJson(res, 200, result);
      } catch (err) {
        sendJson(res, 500, {
          delivered: false,
          message:
            err instanceof Error
              ? err.message
              : 'Unable to process enquiry on server.',
        });
      }
    });
    return;
  }

  sendJson(res, 404, { error: 'Not Found' });
});

server.listen(PORT, () => {
  console.log(`Subam Pattu Center enquiry server listening on http://localhost:${PORT}`);
});
