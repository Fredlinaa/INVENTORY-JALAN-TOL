// app/dashboard/layout.tsx
import { ReactNode } from 'react';
import Sidebar from '../components/shared/Sidebar';
// Make sure the Navbar component exists at this path, or update the path if necessary
import Navbar from '../components/shared/Navbar';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Navbar />
                <main className="flex-1 overflow-auto bg-gray-50">
                    {children}
                </main>
            </div>
        </div>
    );
}