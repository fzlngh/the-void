import "./globals.css";

export const metadata = {
  title: "The Void",
  description: "Kirim pesan anonim ke dalam kehampaan. Tidak disimpan, tidak dibaca siapa pun.",
};
export const viewport = { themeColor: "#05040a" };

export default function Layout({ children }) {
  return (<html lang="id"><body>{children}</body></html>);
}
