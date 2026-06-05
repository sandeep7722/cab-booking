import React from 'react';
import { CheckCircle2, Headphones, IndianRupee, ShieldCheck } from 'lucide-react';

export default function TrustBand() {
  return (
    <section className="trust-band" aria-label="Why book with us">
      <div>
        <ShieldCheck />
        Verified drivers
      </div>
      <div>
        <IndianRupee />
        Transparent pricing
      </div>
      <div>
        <Headphones />
        Real support team
      </div>
    </section>
  );
}
