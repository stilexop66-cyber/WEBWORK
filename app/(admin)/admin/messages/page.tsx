import { getMessages } from "@/actions/message-actions";
import DeleteMessageButton from "@/components/admin/delete-message-button";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
    const res = await getMessages();
    const messages = res.success ? res.messages || [] : [];

    return (
        <main className="p-8 pb-20 w-full min-h-screen">
            <div className="max-w-[1200px] mx-auto">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h1 className="text-3xl font-black tracking-tight mb-2">Contact Messages</h1>
                        <p className="text-sm text-zinc-500 font-medium">
                            Manage inquiries and leads from the contact form.
                        </p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-zinc-50 border-b border-zinc-200">
                                <tr>
                                    <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-zinc-500">Date</th>
                                    <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-zinc-500">Name</th>
                                    <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-zinc-500">Contact</th>
                                    <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-zinc-500">Service</th>
                                    <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-zinc-500">Message</th>
                                    <th className="px-6 py-4 font-bold text-xs uppercase tracking-wider text-zinc-500 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100">
                                {messages.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-zinc-500">
                                            No messages received yet.
                                        </td>
                                    </tr>
                                ) : (
                                    messages.map((msg: any) => (
                                        <tr key={msg._id} className="hover:bg-zinc-50/50 transition-colors">
                                            <td className="px-6 py-4 text-zinc-500">
                                                {new Date(msg.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4 font-semibold text-black">
                                                {msg.firstName} {msg.lastName}
                                            </td>
                                            <td className="px-6 py-4 text-zinc-600">
                                                <div className="flex flex-col gap-1">
                                                    <a href={`mailto:${msg.email}`} className="hover:text-black hover:underline">{msg.email}</a>
                                                    {msg.phone && <a href={`tel:${msg.phone}`} className="text-xs text-zinc-400 hover:text-black">{msg.phone}</a>}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                {msg.service ? (
                                                    <span className="inline-block bg-zinc-100 text-zinc-600 text-xs font-bold px-2 py-1 rounded">
                                                        {msg.service}
                                                    </span>
                                                ) : (
                                                    <span className="text-zinc-400">-</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="max-w-xs truncate text-zinc-600" title={msg.message}>
                                                    {msg.message}
                                                </p>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <DeleteMessageButton id={msg._id} />
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </main>
    );
}
