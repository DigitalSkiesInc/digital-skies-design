# DigitalSkies website redesign

## What will change
- Rework the home page to follow the supplied screenshots: a light, editorial layout with charcoal text, cobalt accents, a four-project hero montage, five selected projects, service chooser, problem-to-solution rows, four working stages, company story, contact form, and footer.
- Use the supplied project image URLs as hosted app assets. Keep the ISP support recording as an optional local video at `public/videos/support-automation.mp4`, with its project image shown until playback is ready.
- Make the service chooser interactive, add the “What’s it about?” topic selection to the form, use the requested email and call/WhatsApp number, omit social networks, and keep the layout usable on phone and tablet.
- Replace the currently unconfigured Firebase form path with Lovable Cloud storage so submissions are kept. Public visitors can submit but cannot read or change stored submissions; owner email delivery remains off unless a verified sending domain is available.

## Technical details
- Keep the existing React/Vite section structure and update its existing page sections and shared design tokens.
- Create a contact-submissions table with explicit grants and row-level security, and validate form input before saving.
- Use the current year for the footer, remove the template social preview image, and set matching page title and description metadata.
- Verify the page at desktop and mobile sizes, confirm the service interaction and form submission flow, and run the relevant tests/build checks.
