import React from "react";
import type { CardElement } from "./CardCanvas";

interface PropertiesProps {
    selected: CardElement | null;
    onChange: (update: CardElement) => void;
    onDelete: (id: string) => void;
}

export const Properties: React.FC<PropertiesProps> = ({ selected, onChange, onDelete }) => {
    if (!selected) {
        return (
            <div className="border rounded p-4 bg-white">
                <p className="text-sm text-gray-500">Select an element to edit its properties.</p>
            </div>
        );
    }

    return (
        <div className="border rounded p-4 bg-white space-y-3">
            <div className="flex items-center justify-between">
                <h3 className="font-semibold">Properties</h3>
                <button className="text-red-600 text-sm hover:underline" onClick={() => onDelete(selected.id)}>Delete</button>
            </div>

            {selected.type === "text" && (
                <div className="space-y-3">
                    <div>
                        <label className="block text-xs text-gray-600 mb-1">Text</label>
                        <input
                            className="w-full border rounded px-2 py-1"
                            value={selected.text}
                            onChange={(e) => onChange({ ...selected, text: e.target.value })}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs text-gray-600 mb-1">Font Size</label>
                            <input
                                type="number"
                                className="w-full border rounded px-2 py-1"
                                value={selected.fontSize}
                                onChange={(e) => onChange({ ...selected, fontSize: Number(e.target.value || 0) })}
                                min={8}
                                max={96}
                            />
                        </div>
                        <div>
                            <label className="block text-xs text-gray-600 mb-1">Color</label>
                            <input
                                type="color"
                                className="w-full h-9 border rounded"
                                value={selected.fill}
                                onChange={(e) => onChange({ ...selected, fill: e.target.value })}
                            />
                        </div>
                    </div>
                </div>
            )}

            {selected.type === "rect" && (
                <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs text-gray-600 mb-1">Width</label>
                            <input
                                type="number"
                                className="w-full border rounded px-2 py-1"
                                value={selected.width}
                                onChange={(e) => onChange({ ...selected, width: Number(e.target.value || 0) })}
                                min={10}
                            />
                        </div>
                        <div>
                            <label className="block text-xs text-gray-600 mb-1">Height</label>
                            <input
                                type="number"
                                className="w-full border rounded px-2 py-1"
                                value={selected.height}
                                onChange={(e) => onChange({ ...selected, height: Number(e.target.value || 0) })}
                                min={10}
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs text-gray-600 mb-1">Fill</label>
                            <input
                                type="color"
                                className="w-full h-9 border rounded"
                                value={selected.fill}
                                onChange={(e) => onChange({ ...selected, fill: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-xs text-gray-600 mb-1">Radius</label>
                            <input
                                type="number"
                                className="w-full border rounded px-2 py-1"
                                value={selected.cornerRadius ?? 8}
                                onChange={(e) => onChange({ ...selected, cornerRadius: Number(e.target.value || 0) })}
                                min={0}
                                max={48}
                            />
                        </div>
                    </div>
                </div>
            )}

            {selected.type === "image" && (
                <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs text-gray-600 mb-1">Width</label>
                            <input
                                type="number"
                                className="w-full border rounded px-2 py-1"
                                value={selected.width ?? 100}
                                onChange={(e) => onChange({ ...selected, width: Number(e.target.value || 0) })}
                                min={10}
                            />
                        </div>
                        <div>
                            <label className="block text-xs text-gray-600 mb-1">Height</label>
                            <input
                                type="number"
                                className="w-full border rounded px-2 py-1"
                                value={selected.height ?? 100}
                                onChange={(e) => onChange({ ...selected, height: Number(e.target.value || 0) })}
                                min={10}
                            />
                        </div>
                    </div>
                    <p className="text-xs text-gray-500">Tip: Re-upload from the Sidebar to change image.</p>
                </div>
            )}
        </div>
    );
};

export default Properties;
