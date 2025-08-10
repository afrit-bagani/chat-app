export const emailTemplate = (link: string): string => {
  const imageUrl =
    "https://res.cloudinary.com/afrit-bagani/image/upload/Barta_dsmq9p.png";

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width" />
  <title>Verify Your Email</title>
  <style>
    body { margin:0; padding:0; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; background:#f5f6f7; font-family: "Helvetica Neue", Arial, sans-serif; }
    table { border-collapse:collapse; }
    img { border:0; display:block; outline:none; text-decoration:none; -ms-interpolation-mode:bicubic; }
    a { color:inherit; text-decoration:none; }
    .outer { width:100%; background:#f5f6f7; padding:30px 0; }
    .card { width:100%; max-width:600px; margin:0 auto; background:#ffffff; border-radius:6px; overflow:hidden; box-shadow:0 1px 0 rgba(0,0,0,0.06); }
    .content { padding:36px 40px; text-align:center; color:#333; }
    .title { font-size:20px; font-weight:700; margin:12px 0 8px; color:#1f2d2a; }
    .text { font-size:14px; color:#6b6f73; line-height:1.6; max-width:480px; margin:0 auto 22px; }
    @media only screen and (max-width:420px) {
      .content { padding:24px; }
      .title { font-size:18px; }
      .text { font-size:13px; }
    }
  </style>
</head>
<body>
  <div style="display:none; max-height:0; overflow:hidden; mso-hide:all;">
    Confirm your email to activate your account.
  </div>

  <table role="presentation" width="100%" class="outer" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center">
        <table role="presentation" class="card" cellpadding="0" cellspacing="0">
          <tr>
            <td style="background:#ffffff; text-align:center; padding-top:28px;">
              <img src="${imageUrl}" alt="Illustration" width="220" style="width:220px; max-width:80%; height:auto; display:block; margin:0 auto;" />
            </td>
          </tr>

          <tr>
            <td class="content" style="padding:30px 36px 44px; text-align:center;">
              <div class="title" style="font-size:22px; font-weight:700; color:#1f2d2a;">Verify Your Email Account</div>

              <div class="text" style="font-size:14px; color:#6b6f73; line-height:1.6; margin:12px auto 28px;">
              Please click the button below to confirm your email address and finish setting up your account. This link is valid for 1 hour.
              </div>

              <table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:0 auto;">
                <tr>
                  <td align="center" bgcolor="#1ea39a" style="border-radius:28px;">
                    <a href="${link}" target="_blank" rel="noopener noreferrer" style="display:inline-block; padding:12px 28px; font-size:15px; color:#ffffff; font-weight:600; line-height:1; border-radius:28px;">
                      Confirm Your Email
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <tr>
            <td style="padding:14px 20px 28px; text-align:center; font-size:12px; color:#9aa0a6;">
              If you didn't create an account, you can ignore this email.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};
