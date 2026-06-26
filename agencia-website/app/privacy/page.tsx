export default function PrivacyPolicy() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-[#1A2F4E] mb-2">Privacy Policy</h1>
      <p className="text-sm text-[#7A92A8] mb-10">Last updated: June 2026</p>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1A2F4E] mb-3">1. Information We Collect</h2>
        <p className="text-[#4A5568] leading-relaxed">
          Answr collects phone numbers and basic contact information when a customer submits
          a demo request form on our website (answr.info) or when a customer calls a business
          using our missed call text-back service. We may also collect your name, business name,
          and business type when submitted through our contact form. We do not collect sensitive
          personal data such as financial information, social security numbers, or health data.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1A2F4E] mb-3">2. How We Use Your Information</h2>
        <p className="text-[#4A5568] leading-relaxed">
          The information collected is used solely to send an automated SMS response to customers
          who called a business and did not receive an answer, and to follow up on demo requests
          submitted through our website. We do not use your information for marketing purposes.
          We do not share, sell, rent, or trade mobile phone numbers or SMS opt-in data with
          third parties for marketing or promotional purposes. Message and data rates may apply.
          Message frequency varies based on your interactions with our service.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1A2F4E] mb-3">3. SMS Messaging Program</h2>
        <p className="text-[#4A5568] leading-relaxed">
          Program name: Answr Missed Call Text-Back and Demo Follow-Up.
          By submitting a form on answr.info or by calling a business that uses Answr,
          you consent to receive automated SMS messages from Answr or on behalf of the
          business you contacted. Message frequency varies. Message and data rates may apply.
          You can opt out at any time by replying <strong>STOP</strong> to any message.
          For help, reply <strong>HELP</strong> or contact us at answrsupport@gmail.com.
          Mobile opt-in data is never shared with third parties for marketing purposes.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1A2F4E] mb-3">4. Opt-In and Opt-Out</h2>
        <p className="text-[#4A5568] leading-relaxed">
          You may opt in to receive SMS messages by submitting our demo request form at
          answr.info or by calling a business that uses our service. You may opt out at
          any time by replying <strong>STOP</strong> to any message you receive from us.
          After opting out, you will receive a single confirmation message and no further
          messages will be sent. To re-subscribe, reply <strong>START</strong>.
          For support, reply <strong>HELP</strong> or email answrsupport@gmail.com.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1A2F4E] mb-3">5. Data Retention</h2>
        <p className="text-[#4A5568] leading-relaxed">
          We retain contact information only as long as necessary to fulfill the service.
          Data is not sold or shared with advertising partners or third-party marketers.
          SMS opt-in data and consent records are stored securely and are not distributed
          to any outside parties.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1A2F4E] mb-3">6. Third-Party Services</h2>
        <p className="text-[#4A5568] leading-relaxed">
          We use Twilio to deliver SMS messages. Twilio may process your phone number
          solely for the purpose of message delivery. We do not authorize Twilio or any
          other third party to use your information for their own marketing purposes.
          For more information, visit twilio.com/legal/privacy.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1A2F4E] mb-3">7. Contact</h2>
        <p className="text-[#4A5568] leading-relaxed">
          For questions about this policy, contact us at{" "}
          <a href="mailto:answrsupport@gmail.com" className="text-[#2BB5A0] underline">
            answrsupport@gmail.com
          </a>{" "}
          or call +1 (425) 652-8532. Mon–Fri, 10am–6pm PT.
        </p>
      </section>
    </main>
  );
}
