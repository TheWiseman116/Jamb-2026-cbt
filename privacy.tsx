export default function PrivacyPolicy() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl prose prose-slate dark:prose-invert">
      <h1 className="font-display">Privacy Policy</h1>
      <p className="lead">Last updated: Today</p>
      
      <p>
        At JAMB 2026 CBT Practice, we respect your privacy. This policy explains how we handle your information when you use our completely free, client-side application.
      </p>

      <h2>1. Information We Collect</h2>
      <p>
        <strong>Short answer: None.</strong><br/>
        This application runs entirely in your browser. We do not collect, store, or transmit any personal data, email addresses, phone numbers, or test scores to any server.
      </p>

      <h2>2. Local Storage</h2>
      <p>
        We use your browser's Local Storage solely to save your Dark Mode preference. This data never leaves your device.
      </p>

      <h2>3. Test Results</h2>
      <p>
        Your test results, answers, and progress are temporarily held in your device's memory while you take the test. Once you close or refresh the page, this data is permanently lost.
      </p>

      <h2>4. Changes to This Policy</h2>
      <p>
        If we ever add backend features (like user accounts or leaderboards), we will update this privacy policy and ask for your consent. For now, enjoy the absolute privacy of an offline-first app.
      </p>
    </div>
  );
}
