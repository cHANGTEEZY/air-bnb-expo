export type LegalSection = {
  heading: string;
  body: string;
};

export type LegalContent = {
  lastUpdated: string;
  sections: LegalSection[];
};

export const TERMS_OF_SERVICE: LegalContent = {
  lastUpdated: "December 1, 2026",
  sections: [
    {
      heading: "Accepting these terms",
      body: "By browsing stays or creating an account, you agree to these terms. They explain what you can expect from the app and what we ask of everyone who uses it.",
    },
    {
      heading: "Your account",
      body: "You need an account to save stays and plan trips. Keep your details accurate and your password private, and let us know right away if you think someone else has accessed your account.",
    },
    {
      heading: "Bookings and payments",
      body: "The total price, including nightly rates and any fees, is shown before you confirm a booking. A reservation is confirmed once payment goes through and you receive a confirmation.",
    },
    {
      heading: "Cancellations and refunds",
      body: "Each stay has its own cancellation policy, shown on the listing. Refunds depend on that policy and on how far in advance you cancel, and they go back to your original payment method.",
    },
    {
      heading: "Guest conduct",
      body: "Treat every home and its neighbors with respect. Follow the house rules, stay within the guest limit, and check in and out at the agreed times.",
    },
    {
      heading: "Reviews and content",
      body: "Reviews should be honest and based on your own stay. We may remove content that is misleading, abusive, or shares someone else's private information.",
    },
    {
      heading: "Suspending an account",
      body: "We may limit or close an account that repeatedly breaks these terms or puts other members at risk. You can stop using the app and close your account at any time.",
    },
    {
      heading: "Changes to these terms",
      body: "We may update these terms as the app changes. When we make an important change, we will let you know before it takes effect.",
    },
  ],
};

export const PRIVACY_POLICY: LegalContent = {
  lastUpdated: "December 1, 2026",
  sections: [
    {
      heading: "Information we collect",
      body: "We collect the details you give us, such as your name, email address, and payment information, along with the stays you save and the trips you book.",
    },
    {
      heading: "Information collected automatically",
      body: "When you use the app, we receive basic technical details like your device type, app version, and the pages you visit. We only use your precise location if you allow it.",
    },
    {
      heading: "How we use your information",
      body: "We use your information to run your account, process bookings, suggest stays you might like, answer support requests, and keep the community safe.",
    },
    {
      heading: "How we share your information",
      body: "When you book, your host receives the details needed for your stay. Trusted service providers help us process payments and host the app. We do not sell your personal information.",
    },
    {
      heading: "How long we keep it",
      body: "We keep your information while your account is open. After you close it, we delete most of your data and hold on to booking records only as long as needed for legal and safety reasons.",
    },
    {
      heading: "Keeping your information secure",
      body: "We encrypt data in transit and limit who can access personal information. No system is perfectly secure, so a strong and unique password helps protect your account.",
    },
    {
      heading: "Your choices and rights",
      body: "You can review and update your profile, manage notifications, and ask for a copy of your data or for it to be deleted from your account settings.",
    },
    {
      heading: "Contact us",
      body: "If you have questions about this policy or how your information is handled, reach out through the Help Center in the app.",
    },
  ],
};
