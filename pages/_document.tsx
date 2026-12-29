import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
    return (
        <Html lang="es" className="light">
            <Head>
                <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
                <link rel="icon" href="/favicon.ico" sizes="any" />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
            </Head>
            <body className="dark:bg-gray-800">
                <Main />
                <NextScript />
                <script src="https://ac3colombia.github.io/menu/ac3-menu.js" defer></script>
            </body>
        </Html>
    )
}