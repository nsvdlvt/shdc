import "./globals.css";
export const metadata = { title: "SHDC 11A5 x 10A9 | Phần quà đặc biệt" };
export const viewport = { viewportFit: "cover", themeColor: "#A80713" };
export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="vi"><head>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@800&display=swap" media="screen"/>
  </head><body>{children}</body></html>
}
