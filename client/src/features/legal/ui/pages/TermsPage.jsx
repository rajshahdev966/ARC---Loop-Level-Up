import React from "react";
import LegalDocumentLayout from "../components/LegalDocumentLayout";

const TermsPage = () => {
  return (
    <LegalDocumentLayout
      badge="Legal Agreement"
      title="Terms and Conditions"
      lastUpdated="December 21, 2026"
      summary="By accessing, registering for, or using ARC, you agree to be legally bound by these Terms and Conditions. If you do not agree with every provision below, you must stop using the product immediately."
      otherDocPath="/privacy"
      otherDocLabel="Privacy Policy"
    >
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-on-surface">
          1. Acceptance of Terms
        </h2>
        <p>
          These Terms and Conditions (&ldquo;Terms&rdquo;) govern your access to and use of ARC
          (&ldquo;the Product&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;), including all pages,
          interactive learning modules, study boards, sticky notes, progress tracking,
          summaries, and related services. By creating an account, signing in with Google,
          or browsing any part of ARC, you confirm that you have read, understood, and
          agreed to these Terms and our Privacy Policy.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-on-surface">
          2. Accounts, Credentials &amp; Permission to Access
        </h2>
        <p>
          To access certain features, you may register using an email address and password
          or sign in using a Google account, and choose a public developer handle and
          archetype. You are solely responsible for maintaining the confidentiality of your
          account and all activities performed under it.
        </p>
        <p>
          Your login credentials (including your email address, Google account identifier,
          and password) are treated as your private property. We do not claim ownership
          over your credentials and will not share or sell them to outside parties.
          However, by accepting these Terms and using ARC, you explicitly grant us
          permission to access, view, store, and process your credentials as needed to
          authenticate your account, operate the service, and maintain platform security.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-on-surface">
          3. Credential Security &amp; Breach Disclaimer
        </h2>
        <p>
          While we take reasonable steps to operate the service, no digital platform or
          transmission method is completely immune to risk. In the event of any
          unauthorized access, data leak, cyber incident, or security breach in which the
          privacy of your credentials (including email, Google ID, or password) is
          violated or exposed, we shall not be held responsible or liable in any manner.
          By agreeing to these Terms, you expressly waive any claims, damages, or legal
          actions against us arising from credential exposure or security incidents.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-on-surface">
          4. User Content, Data Training &amp; Product Development
        </h2>
        <p>
          You retain responsibility for all content you create, submit, or save within ARC,
          including vision board items, problem titles, descriptions, code snippets, sticky
          notes, tags, bookmarked lessons, and module completion records (&ldquo;User Data&rdquo;).
        </p>
        <p>
          By using ARC, you grant us a worldwide, perpetual, irrevocable, royalty-free,
          non-exclusive license to use, store, analyze, process, reproduce, and adapt your
          User Data and usage patterns for:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>Data training and machine learning or AI model training.</li>
          <li>Behavioral, educational, and product analytics.</li>
          <li>Designing, testing, and building new features and future product updates.</li>
          <li>Generating in-app recaps, insights, and personalized summaries.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-on-surface">
          5. Acceptable Use
        </h2>
        <p>
          You agree not to misuse ARC, attempt unauthorized access to other users&apos;
          accounts or data, disrupt service availability, scrape or reverse-engineer
          protected areas of the platform, or submit unlawful, harmful, or infringing
          content. We reserve the right to suspend or terminate any account at our sole
          discretion, without prior notice or liability.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-on-surface">
          6. No Warranties (&ldquo;As Is&rdquo; Service)
        </h2>
        <p>
          ARC is provided strictly on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis without
          warranties of any kind, whether express, implied, or statutory, including
          implied warranties of merchantability, fitness for a particular purpose,
          accuracy of educational content, uninterrupted availability, or non-infringement.
          We do not guarantee that saved notes, progress, or boards will be preserved
          indefinitely without loss.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-on-surface">
          7. Limitation of Liability &amp; Waiver of Legal Claims
        </h2>
        <p>
          To the maximum extent permitted by applicable law, ARC, its creators, owners,
          contributors, and affiliates shall not be liable for any direct, indirect,
          incidental, special, consequential, exemplary, or punitive damages—including loss
          of data, loss of profits, loss of reputation, credential compromise, or service
          interruption—arising out of or related to your use of or inability to use the
          Product.
        </p>
        <p>
          By using ARC, you agree that no legal action, lawsuit, or regulatory claim may be
          brought against us or our creators for any matter related to the Product, your
          User Data, or your credentials, and you waive any right to participate in any
          class-action or representative proceeding against us.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-on-surface">
          8. Indemnification
        </h2>
        <p>
          You agree to indemnify, defend, and hold harmless ARC and its creators from and
          against any claims, liabilities, damages, losses, or expenses arising from your
          use of the Product, the content you submit, or your violation of these Terms.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-on-surface">
          9. Changes to These Terms
        </h2>
        <p>
          We may update or modify these Terms at any time without prior notice. Updated
          Terms take effect immediately upon being posted on this page. Your continued use
          of ARC after any update constitutes your binding acceptance of the revised Terms.
        </p>
      </section>
    </LegalDocumentLayout>
  );
};

export default TermsPage;
