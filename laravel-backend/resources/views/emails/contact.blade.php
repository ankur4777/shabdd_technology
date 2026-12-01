<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>New Website Enquiry</title>
</head>
<body style="margin: 0; padding: 24px; background-color: #f4f5f7; font-family: Arial, sans-serif; color: #111827; line-height: 1.5;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 640px; overflow: hidden; background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 16px;">
                    <tr>
                        <td style="padding: 24px 28px; background-color: #ed1c24; color: #ffffff;">
                            <p style="margin: 0 0 4px; font-size: 12px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase;">Shabdd Technology</p>
                            <h1 style="margin: 0; font-size: 24px; line-height: 1.3;">New {{ $contact['subject'] }}</h1>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 28px;">
                            <p style="margin: 0 0 20px; color: #6b7280;">A new enquiry has been submitted from the website.</p>

                            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse: collapse;">
                                <tr>
                                    <td style="width: 38%; padding: 11px 12px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">Full Name</td>
                                    <td style="padding: 11px 12px; border-bottom: 1px solid #e5e7eb; font-weight: 700;">{{ $contact['name'] }}</td>
                                </tr>
                                @if(!empty($contact['company']))
                                    <tr>
                                        <td style="padding: 11px 12px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">Company</td>
                                        <td style="padding: 11px 12px; border-bottom: 1px solid #e5e7eb; font-weight: 700;">{{ $contact['company'] }}</td>
                                    </tr>
                                @endif
                                <tr>
                                    <td style="padding: 11px 12px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">Work Email</td>
                                    <td style="padding: 11px 12px; border-bottom: 1px solid #e5e7eb;"><a href="mailto:{{ $contact['email'] }}" style="color: #ed1c24;">{{ $contact['email'] }}</a></td>
                                </tr>
                                @if(!empty($contact['phone']))
                                    <tr>
                                        <td style="padding: 11px 12px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">Phone</td>
                                        <td style="padding: 11px 12px; border-bottom: 1px solid #e5e7eb;">{{ $contact['phone'] }}</td>
                                    </tr>
                                @endif
                                @if(!empty($contact['website']))
                                    <tr>
                                        <td style="padding: 11px 12px; border-bottom: 1px solid #e5e7eb; color: #6b7280;">Company Website</td>
                                        <td style="padding: 11px 12px; border-bottom: 1px solid #e5e7eb;"><a href="{{ $contact['website'] }}" style="color: #ed1c24;">{{ $contact['website'] }}</a></td>
                                    </tr>
                                @endif
                                <tr>
                                    <td style="padding: 11px 12px; color: #6b7280;">Submitted</td>
                                    <td style="padding: 11px 12px;">{{ now()->format('d M Y, h:i A') }}</td>
                                </tr>
                            </table>

                            @if(!empty($contact['message']))
                                <div style="margin-top: 22px; padding: 16px; background-color: #f9fafb; border-left: 4px solid #ed1c24; border-radius: 8px;">
                                    <strong style="display: block; margin-bottom: 6px;">Message</strong>
                                    <p style="margin: 0; color: #4b5563;">{{ $contact['message'] }}</p>
                                </div>
                            @endif
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
