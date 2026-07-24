import React from "react";

const ReportCard = ({ report }) => {
  const { url, basicInfo, seo, security } = report.data;

  return (
    <section className="w-full px-10 pb-10 mt-10">

      {/* Header */}
      <div className="rounded-3xl border p-8 mb-8">

        <h1 className="text-4xl font-bold">
          Website Audit Report
        </h1>

        <p className="mt-3 break-all">
          <span className="font-semibold">Website :</span> {url}
        </p>

      </div>

      {/* Score Cards */}
      <div className="grid grid-cols-3 gap-6 mb-8">

        <div className="rounded-2xl border p-6">

          <h2 className="text-xl font-semibold">
            SEO Score
          </h2>

          <p className="text-5xl font-bold mt-4">
            {seo.score}
          </p>

        </div>

        <div className="rounded-2xl border p-6">

          <h2 className="text-xl font-semibold">
            Security Score
          </h2>

          <p className="text-5xl font-bold mt-4">
            {security.score}
          </p>

        </div>

        <div className="rounded-2xl border p-6">

          <h2 className="text-xl font-semibold">
            Overall Score
          </h2>

          <p className="text-5xl font-bold mt-4">
            {Math.round((seo.score + security.score) / 2)}
          </p>

        </div>

      </div>

      {/* Website Information */}

      <div className="rounded-3xl border p-8 mb-8">

        <h2 className="text-3xl font-bold mb-6">
          Website Information
        </h2>

        <div className="mb-6">

          <h3 className="text-xl font-semibold">
            Title
          </h3>

          <p className="mt-2">
            {basicInfo.title}
          </p>

        </div>

        <div>

          <h3 className="text-xl font-semibold">
            Description
          </h3>

          <p className="mt-2">
            {basicInfo.description}
          </p>

        </div>

      </div>

      {/* SEO */}

      <div className="rounded-3xl border p-8 mb-8">

        <h2 className="text-3xl font-bold mb-6">
          SEO Analysis
        </h2>

        <table className="w-full">

          <tbody>

            <tr className="border-b">

              <td className="py-4 font-semibold">
                Title Present
              </td>

              <td>
                {seo.titleExists ? "✅ Yes" : "❌ No"}
              </td>

            </tr>

            <tr className="border-b">

              <td className="py-4 font-semibold">
                Meta Description
              </td>

              <td>
                {seo.descriptionExists ? "✅ Yes" : "❌ No"}
              </td>

            </tr>

            <tr>

              <td className="py-4 font-semibold">
                Heading Structure
              </td>

              <td>
                {seo.headingStructure ? "✅ Valid" : "❌ Invalid"}
              </td>

            </tr>

          </tbody>

        </table>

      </div>

      {/* Security */}

      <div className="rounded-3xl border p-8">

        <h2 className="text-3xl font-bold mb-6">
          Security Analysis
        </h2>

        <table className="w-full">

          <tbody>

            <tr className="border-b">

              <td className="py-4 font-semibold">
                HTTPS
              </td>

              <td>
                {security.https.enabled ? "✅ Enabled" : "❌ Disabled"}
              </td>

            </tr>

            <tr className="border-b">

              <td className="py-4 font-semibold">
                Content Security Policy
              </td>

              <td>
                {security.headers.contentSecurityPolicy ? "✅ Present" : "❌ Missing"}
              </td>

            </tr>

            <tr className="border-b">

              <td className="py-4 font-semibold">
                HSTS
              </td>

              <td>
                {security.headers.strictTransportSecurity ? "✅ Present" : "❌ Missing"}
              </td>

            </tr>

            <tr className="border-b">

              <td className="py-4 font-semibold">
                X Frame Options
              </td>

              <td>
                {security.headers.xFrameOptions ? "✅ Present" : "❌ Missing"}
              </td>

            </tr>

            <tr className="border-b">

              <td className="py-4 font-semibold">
                X Content Type Options
              </td>

              <td>
                {security.headers.xContentTypeOptions ? "✅ Present" : "❌ Missing"}
              </td>

            </tr>

            <tr className="border-b">

              <td className="py-4 font-semibold">
                Referrer Policy
              </td>

              <td>
                {security.headers.referrerPolicy ? "✅ Present" : "❌ Missing"}
              </td>

            </tr>

            <tr className="border-b">

              <td className="py-4 font-semibold">
                Secure Cookies
              </td>

              <td>
                {security.cookies.secure ? "✅ Yes" : "❌ No"}
              </td>

            </tr>

            <tr>

              <td className="py-4 font-semibold">
                Mixed Content
              </td>

              <td>
                {security.mixedContent.detected
                  ? "❌ Detected"
                  : "✅ Not Detected"}
              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </section>
  );
};

export default ReportCard;