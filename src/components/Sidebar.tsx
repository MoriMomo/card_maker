import React from "react";
import type { CardElement } from "./CardCanvas";

interface SidebarProps {
    bg: string;
    onBgChange: (bg: string) => void;
    onAdd: (el: CardElement) => void;
}

const randomId = () => Math.random().toString(36).slice(2, 9);

export const Sidebar: React.FC<SidebarProps> = ({ bg, onBgChange, onAdd }) => {
    return (
        <aside className="w-64 shrink-0 border-r p-4 space-y-4 bg-white">
            <div>
                <h3 className="font-semibold mb-2">Background</h3>
                <input
                    type="color"
                    value={bg}
                    onChange={(e) => onBgChange(e.target.value)}
                    className="w-full h-10 p-0 border rounded"
                />
            </div>

            <div>
                <h3 className="font-semibold mb-2">Add</h3>
                <div className="flex flex-col gap-2">
                    <button
                        className="px-3 py-2 bg-gray-100 rounded hover:bg-gray-200 text-left"
                        onClick={() =>
                            onAdd({ id: randomId(), type: "text", x: 40, y: 40, text: "Your Name", fontSize: 24, fill: "#111827" })
                        }
                    >
                        + Text
                    </button>
                    <button
                        className="px-3 py-2 bg-gray-100 rounded hover:bg-gray-200 text-left"
                        onClick={() =>
                            onAdd({ id: randomId(), type: "rect", x: 20, y: 150, width: 200, height: 60, fill: "#E5E7EB", cornerRadius: 10 })
                        }
                    >
                        + Shape
                    </button>
                    <label className="px-3 py-2 bg-gray-100 rounded hover:bg-gray-200 text-left cursor-pointer">
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                const url = URL.createObjectURL(file);
                                onAdd({ id: randomId(), type: "image", x: 20, y: 80, src: url, width: 120, height: 120 });
                            }}
                        />
                        + Image
                    </label>
                </div>
            </div>

            <p className="text-xs text-gray-500">Drag items on the card to position them.</p>
        </aside>
    );
};

export default Sidebar;
