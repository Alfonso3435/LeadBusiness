export default function TermsAndConditions() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-[#1A2F4E] mb-2">Terms and Conditions</h1>
      <p className="text-sm text-[#7A92A8] mb-10">Last updated: June 2026</p>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1A2F4E] mb-3">1. Service Description</h2>
        <p className="text-[#4A5568] leading-relaxed">
          Answr provides an automated missed call text-back service for local businesses.
          When a customer calls a business that uses Answr and no one answers, Answr sends
          an automated SMS response on behalf of the business within 30 seconds. Answr also
          sends SMS follow-up messages to individuals who submit a demo request form at
          answr.info.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1A2F4E] mb-3">2. SMS Program Details</h2>
        <p className="text-[#4A5568] leading-relaxed">
          Program name: Answr Missed Call Text-Back and Demo Follow-Up.
          By calling a business that uses Answr or by submitting a form on answr.info,
          you consent to receive automated SMS messages from Answr or on behalf of the
          business you contacted. Message frequency varies based on your interactions.
          Message and data rates may apply. Mobile opt-in data and consent information
          will not be shared with third parties for marketing or promotional purposes.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1A2F4E] mb-3">3. Opt-Out Instructions</h2>
        <p className="text-[#4A5568] leading-relaxed">
          You may opt out of receiving SMS messages at any time by replying{" "}
          <strong>STOP</strong> to any message. After opting out, you will receive a single
          confirmation message and no further messages will be sent. To re-subscribe,
          reply <strong>START</strong>. Opting out does not affect any prior agreements
          or obligations with the business you contacted.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1A2F4E] mb-3">4. Help and Support</h2>
        <p className="text-[#4A5568] leading-relaxed">
          For help, reply <strong>HELP</strong> to any message or contact us at{" "}
          <a href="mailto:answrsupport@gmail.com" className="text-[#2BB5A0] underline">
            answrsupport@gmail.com
          </a>{" "}
          or +1 (425) 652-8532. Mon–Fri, 10am–6pm PT.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1A2F4E] mb-3">5. Data Sharing</h2>
        <p className="text-[#4A5568] leading-relaxed">
          Answr does not sell, share, rent, or trade your mobile phone number or SMS
          opt-in data with third parties for marketing or promotional purposes. Your
          information is used solely to deliver the service you requested. For more
          details, review our{" "}
          <a href="/privacy" className="text-[#2BB5A0] underline">Privacy Policy</a>.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1A2F4E] mb-3">6. Limitation of Liability</h2>
        <p className="text-[#4A5568] leading-relaxed">
          Answr is not responsible for delays in message delivery caused by carrier issues
          or technical outages. The service is provided as-is without warranties of any kind.
          Answr is not liable for any damages arising from the use or inability to use
          the service.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1A2F4E] mb-3">7. Changes to These Terms</h2>
        <p className="text-[#4A5568] leading-relaxed">
          Answr reserves the right to update these terms at any time. Changes will be
          posted at answr.info/terms. Continued use of the service after changes are
          posted constitutes acceptance of the new terms.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1A2F4E] mb-3">8. Contact</h2>
        <p className="text-[#4A5568] leading-relaxed">
          For questions about these terms, contact us at{" "}
          <a href="mailto:answrsupport@gmail.com" className="text-[#2BB5A0] underline">
            answrsupport@gmail.com
          </a>{" "}
          or call +1 (425) 652-8532. Mon–Fri, 10am–6pm PT.
        </p>
      </section>
    </main>
  );
}
