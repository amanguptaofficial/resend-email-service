# Send Mail by Resend

A simple project demonstrating how to integrate [Resend](https://resend.com/) for sending emails in your application.

## Features

- Easy integration with Resend API
- Send transactional or notification emails
- Customizable email templates

## Prerequisites

- Node.js installed
- A [Resend](https://resend.com/) account and API key

## Installation

```bash
git clone https://github.com/your-username/send-mail-by-resend.git
cd send-mail-by-resend
npm install
```

## Configuration

1. Create a `.env` file in the root directory.
2. Add your Resend API key:

    ```
    RESEND_API_KEY=your_resend_api_key_here
    ```

## Usage

Import and use the mail sending function in your code:

```js
const { sendMail } = require('./sendMail');

sendMail({
  to: 'recipient@example.com',
  subject: 'Hello from Resend',
  html: '<h1>This is a test email</h1>',
})
  .then(() => console.log('Email sent!'))
  .catch(console.error);
```

## Example

See [`sendMail.js`](./sendMail.js) for the implementation details.

## Resources

- [Resend Documentation](https://resend.com/docs)
- [API Reference](https://resend.com/docs/api-reference)

## License

MIT
