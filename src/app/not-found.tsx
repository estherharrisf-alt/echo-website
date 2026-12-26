import Link from "next/link";
import { PageHead } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHead title="We can’t find that page">The address may be wrong, or the page may have moved.</PageHead>
      <section className="band"><div className="row"><Link className="btn" href="/">Go to the homepage</Link><Link className="btn line" href="/services">See our services</Link></div></section>
    </>
  );
}
