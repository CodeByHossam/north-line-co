import { companyDetails } from "@/lib/content";

type CompanyDetailsProps = {
  id: string;
};

export function CompanyDetails({ id }: CompanyDetailsProps) {
  return (
    <section aria-labelledby={id} className="py-16 md:py-24">
      <div className="container-shell grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-stretch md:gap-16">
        <div className="flex flex-col gap-6">
          <div>
            <h2 id={id} className="text-section text-tectonic-ink">
              Company details
            </h2>
            <p className="mt-5 max-w-[52ch] text-lede leading-relaxed text-tectonic-muted">
              {companyDetails.description}
            </p>
            <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-tectonic-muted">
              These are the supplied facts. Phone and email were not supplied, so
              no phone number or email address is published.
            </p>
          </div>

          <div className="overflow-hidden border border-tectonic-line bg-tectonic-lowest flex-1 min-h-0 flex items-center justify-center">
            <iframe
              title="Map of a roundabout in Melaka, Malaysia"
              src="https://www.google.com/maps?q=roundabout+Melaka+Malaysia&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block aspect-square w-full max-h-full border-0"
            />
          </div>
          <p className="font-mono text-meta text-tectonic-muted">
            Demonstration map · location is illustrative
          </p>
        </div>

        <dl className="grid gap-4 border border-tectonic-line bg-tectonic-sand sm:grid-cols-2">
          <div className="bg-tectonic-sand-deep p-6 shadow-card">
            <dt className="font-mono text-meta text-tectonic-muted">
              Legal name
            </dt>
            <dd className="mt-2 font-medium text-tectonic-ink">{companyDetails.legalName}</dd>
          </div>
          <div className="bg-tectonic-sand-deep p-6 shadow-card">
            <dt className="font-mono text-meta text-tectonic-muted">
              Registration
            </dt>
            <dd className="mt-2 font-mono text-[0.9375rem] tabular-nums text-tectonic-ink">
              {companyDetails.registration}
            </dd>
          </div>
          <div className="bg-tectonic-sand-deep p-6 shadow-card">
            <dt className="font-mono text-meta text-tectonic-muted">
              Address
            </dt>
            <dd className="mt-2 text-tectonic-ink">
              <address className="not-italic leading-relaxed">
                {companyDetails.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </dd>
          </div>
          <div className="bg-tectonic-sand-deep p-6 shadow-card">
            <dt className="font-mono text-meta text-tectonic-muted">
              Website
            </dt>
            <dd className="mt-2 font-mono text-[0.9375rem] text-tectonic-ink">{companyDetails.website}</dd>
          </div>
          <div className="bg-tectonic-sand-deep p-6 shadow-card">
            <dt className="font-mono text-meta text-tectonic-muted">
              Service area
            </dt>
            <dd className="mt-2 text-base leading-relaxed text-tectonic-ink">
              {companyDetails.serviceArea}
            </dd>
          </div>
          <div className="bg-tectonic-sand-deep p-6 shadow-card">
            <dt className="font-mono text-meta text-tectonic-muted">
              Published project set
            </dt>
            <dd className="mt-2 text-base leading-relaxed text-tectonic-ink">
              {companyDetails.projectCoverage}
            </dd>
          </div>
          <div className="bg-tectonic-sand-deep p-6 shadow-card sm:col-span-2">
            <dt className="font-mono text-meta text-tectonic-muted">
              Business hours
            </dt>
            <dd className="mt-3">
              <ul className="grid gap-4 text-base text-tectonic-ink sm:grid-cols-3">
                {companyDetails.hours.map((entry) => (
                  <li key={entry.label}>
                    <span className="block text-[0.8125rem] text-tectonic-muted">
                      {entry.label}
                    </span>
                    <span className="mt-0.5 block font-medium">{entry.value}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div className="bg-tectonic-sand-deep p-6 shadow-card sm:col-span-2">
            <dt className="font-mono text-meta text-tectonic-muted">
              Contact status
            </dt>
            <dd className="mt-2 text-base leading-relaxed text-tectonic-ink">
              Verified phone and email details were not supplied. Publication
              waits for those values.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}