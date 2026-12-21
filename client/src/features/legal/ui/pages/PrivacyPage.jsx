import React from "react";
import LegalDocumentLayout from "../components/LegalDocumentLayout";

const PrivacyPage = () => {
  return (
    <LegalDocumentLayout
      badge="Privacy & Data"
      title="Privacy Policy"
      lastUpdated="December 21, 2026"
      summary="This Privacy Policy explains what information ARC collects, how it is used for operating the product, data and model training, and future feature development, and the terms governing your credentials."
      otherDocPath="/tac"
      otherDocLabel="Terms and Conditions"
    >
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-on-surface">
          1. Information We Collect
        </h2>
        <p>
          When you create an account or use ARC, we collect only the information needed
          to run the product and personalize your experience:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            <strong>Account &amp; Profile Details:</strong> Your email address, password,
            Google account identifier and basic profile email (when you sign in with
            Google), developer handle, and selected coding archetype.
          </li>
          <li>
            <strong>Study &amp; Workspace Content:</strong> Items you create or save,
            including vision board problem cards, lore/descriptions, status tags, topic
            tags, code snippets, programming languages, sticky notes, and win/lesson
            entries.
          </li>
          <li>
            <strong>Learning Progress:</strong> Identifiers of lessons or modules you
            have completed, bookmarked lesson identifiers, and your recent lesson
            position.
          </li>
          <li>
            <strong>Session &amp; Browser Storage:</strong> Essential session cookies and
            tokens used to keep you signed in, along with local browser storage used for
            interface preferences (such as theme selection) and fast progress caching.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-on-surface">
          2. How We Use Your Data (Training, Analytics &amp; Future Features)
        </h2>
        <p>
          By using ARC, you acknowledge and agree that we may use your non-credential
          activity, study entries, code snippets, tags, learning progress, and interaction
          patterns for:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>Operating, maintaining, and securing your account and workspace.</li>
          <li>
            <strong>Data Training &amp; Model Training:</strong> Training, fine-tuning, and
            evaluating datasets, algorithms, and AI/machine learning models.
          </li>
          <li>
            <strong>Analytics &amp; Feature Creation:</strong> Analyzing usage trends to
            improve existing tools and design new features for future versions of ARC.
          </li>
          <li>
            Generating personalized in-app recaps, statistics, and study summaries.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-on-surface">
          3. Credentials Policy &amp; Private Property Notice
        </h2>
        <p>
          Your authentication credentials—specifically your email address, Google ID, and
          password—are treated as your private property. We have no ownership interest in
          your credentials, and we will not sell, rent, or share your email, Google ID, or
          password with third parties.
        </p>
        <p>
          By accepting this Privacy Policy and signing up or logging in, you explicitly
          grant us permission to access, view, and process your credentials for account
          verification, authentication, and service administration.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-on-surface">
          4. Data Breach &amp; Liability Disclaimer
        </h2>
        <p>
          While we make reasonable efforts to safeguard the platform, absolute security
          cannot be guaranteed on the internet. In the event of any data leak, security
          breach, unauthorized intrusion, or compromise in which the privacy of your
          credentials (email, Google ID, or password) is violated, it will not be our
          responsibility or liability. Because you grant us permission to view and use your
          credentials to operate your account upon accepting this Policy, you agree not to
          hold ARC or its creators liable or initiate any legal action for any credential
          leak, breach, or unauthorized exposure.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-on-surface">
          5. Cookies &amp; Local Storage
        </h2>
        <p>
          ARC uses essential HTTP-only authentication cookies to maintain your login
          session and prevent unauthorized access, as well as browser local storage to
          remember your display preferences and cache lesson progress for smoother
          performance. You can clear cookies or browser storage at any time through your
          browser settings, though doing so may sign you out.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-on-surface">
          6. Third-Party Sign-In
        </h2>
        <p>
          If you choose to sign in using Google, Google shares your basic profile and
          email address with us to authenticate your account. Your use of Google Sign-In is
          also subject to Google&apos;s own terms and privacy policies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-on-surface">
          7. Data Retention &amp; Deletion
        </h2>
        <p>
          We retain your account data and user-generated content for as long as your
          account remains active or as needed to operate, analyze, and train future
          features of the product. Content you delete from your boards or notes is removed
          from your active workspace, though anonymized or aggregated derivatives already
          used for analytics or model training may be retained.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-on-surface">
          8. Waiver of Legal Claims &amp; Policy Updates
        </h2>
        <p>
          To the fullest extent permitted by law, you waive any legal claims, damages, or
          actions against ARC and its creators arising out of data collection, processing,
          training use, or unforeseen security incidents. We may revise this Privacy Policy
          at any time, and your continued use of ARC after updates are posted signifies
          your acceptance of the revised Policy.
        </p>
      </section>
    </LegalDocumentLayout>
  );
};

export default PrivacyPage;
