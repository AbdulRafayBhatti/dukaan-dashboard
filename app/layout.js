import "./globals.css";
export const metadata = { title: "Dukaan Ledger" };
export const dynamic = "force-dynamic"; // needed later for a per-request CSP nonce
export default function RootLayout({ children }) {
  return (<html lang="en"><body>{children}</body></html>);
}
