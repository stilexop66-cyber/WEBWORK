// Clean layout for auth pages (login) — no navbar, no footer
export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-black">
            {children}
        </div>
    );
}
