import Head from "next/head";
import "@/styles/globals.css";
import MobileLayout from '@/components/layout/MobileLayout';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <link
          rel="stylesheet"
          href="https://cdn.lineicons.com/3.0/lineicons.css"
        />
      </Head>

      <MobileLayout>
        <Component {...pageProps} />
      </MobileLayout>
    </>
  );
}
