import { headers } from "next/headers";
import { redirect } from "next/navigation";

function authorized(value: string | null) {
  if (!value?.startsWith("Basic ")) return false;
  const raw = Buffer.from(value.slice(6), "base64").toString("utf8");
  const [user, pass] = raw.split(":");
  return user === process.env.INVESTOR_USER && pass === process.env.INVESTOR_PASS;
}

export default async function InvestorPage() {
  const h = await headers();
  if (!authorized(h.get("authorization"))) {
    return (
      <html>
        <head>
          <meta httpEquiv="WWW-Authenticate" content='Basic realm="Sherin Investor Portal"' />
        </head>
        <body style={{ background: "#050505", color: "#f7f3ea", fontFamily: "sans-serif", padding: 40 }}>
          Authentication Required
        </body>
      </html>
    );
  }

  return (
    <main className="investor-page">
      <div className="investor-card">
        <div className="section-kicker">SHERIN / PRIVATE INVESTOR PORTAL</div>
        <h1>Investor intelligence room.</h1>
        <p>
          Replace this page with your verified pitch deck, product metrics,
          roadmap, financial model and secure data-room links.
        </p>
        <div className="investor-grid">
          <div><b>01</b><span>Company overview</span></div>
          <div><b>02</b><span>Technology architecture</span></div>
          <div><b>03</b><span>Traction & analytics</span></div>
          <div><b>04</b><span>Roadmap & capital plan</span></div>
        </div>
      </div>
    </main>
  );
}
