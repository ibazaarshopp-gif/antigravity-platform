export const metadata = {
    title: 'Antigravity Spa & Beauty',
    description: 'L\'art du soin, sublimé par l\'antigravité',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="fr" suppressHydrationWarning>
            <body suppressHydrationWarning>{children}</body>
        </html>
    )
}
