"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { deleteMessage } from "@/actions/message-actions";

export default function DeleteMessageButton({ id }: { id: string }) {
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this message? This cannot be undone.")) return;
        
        setIsDeleting(true);
        await deleteMessage(id);
        setIsDeleting(false);
    };

    return (
        <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
            title="Delete Message"
        >
            <Trash2 className="w-4 h-4" />
        </button>
    );
}
