import "./globals.css";

export const metadata = {
  title: "The Void",
  description: "Kirim pesan anonim ke dalam kehampaan. Tidak disimpan, tidak dibaca siapa pun.",
  icons: { icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'><circle cx='5' cy='5' r='4' stroke='%23a99cff'/></svg>" },
};
export const viewport = { themeColor: "#05040a" };

export default function Layout({ children }) {
  return (<html lang="id"><body>{children}</body></html>);
}
