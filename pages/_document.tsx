import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
    return (
        <Html lang="es" className="light">
            <Head />
            <body className="dark:bg-gray-800">
                <Main />
                <NextScript />
                <script src="https://ac3colombia.github.io/menu/ac3-menu.js" defer></script>
            </body>
        </Html>
    )
}