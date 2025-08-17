import React, { useRef, useState, useEffect, useCallback } from "react";
import { Stage as RKStage, Layer as RKLayer, Rect as RKRect, Text as RKText, Image as RKImage } from "react-konva";
import type Konva from "konva";

type CardSize = {
    width: number;
    height: number;
};

export type CardElement =
    | { id: string; type: "text"; x: number; y: number; text: string; fontSize: number; fill: string }
    | { id: string; type: "rect"; x: number; y: number; width: number; height: number; fill: string; cornerRadius?: number }
    | { id: string; type: "image"; x: number; y: number; src: string; width?: number; height?: number };

export interface CardCanvasProps {
    size: CardSize;
    background: string;
    elements: CardElement[];
    selectedId?: string | null;
    onSelect: (id: string | null) => void;
    onChange: (update: CardElement) => void;
}

function useImage(src?: string) {
    const [image, setImage] = useState<HTMLImageElement | null>(null);
    useEffect(() => {
        if (!src) return;
        const img = new window.Image();
        img.crossOrigin = "anonymous";
        img.src = src;
        const onLoad = () => setImage(img);
        img.addEventListener("load", onLoad);
        return () => img.removeEventListener("load", onLoad);
    }, [src]);
    return image;
}

const ImageNode: React.FC<{
    el: Extract<CardElement, { type: "image" }>;
    selected: boolean;
    onDragEnd: (e: Konva.KonvaEventObject<MouseEvent>) => void;
    onPick: () => void;
}> = ({ el, selected, onDragEnd, onPick }) => {
    const image = useImage(el.src);
    return (
        <RKImage
            x={el.x}
            y={el.y}
            image={image ?? undefined}
            width={el.width}
            height={el.height}
            draggable
            onDragEnd={onDragEnd}
            onClick={onPick}
            onTap={onPick}
            stroke={selected ? "#6366f1" : undefined}
            strokeWidth={selected ? 2 : 0}
        />
    );
};

export const CardCanvas: React.FC<CardCanvasProps> = ({ size, background, elements, selectedId, onSelect, onChange }) => {
    const stageRef = useRef<Konva.Stage | null>(null);

    const handleDragEnd = useCallback(
        (id: string, e: Konva.KonvaEventObject<MouseEvent>) => {
            const node = e.target;
            const pos = node.position();
            const el = elements.find((x) => x.id === id);
            if (!el) return;
            onChange({ ...el, x: Math.round(pos.x), y: Math.round(pos.y) } as CardElement);
        },
        [elements, onChange]
    );

    const downloadPNG = useCallback(() => {
        const uri = stageRef.current?.toDataURL({ pixelRatio: 3 });
        if (!uri) return;
        const a = document.createElement("a");
        a.download = "card.png";
        a.href = uri;
        a.click();
    }, []);

    return (
        <div className="flex flex-col gap-2">
            <div className="border rounded-lg bg-white shadow w-max">
                <RKStage
                    ref={stageRef}
                    width={size.width}
                    height={size.height}
                    className="rounded-lg"
                    onMouseDown={(e: Konva.KonvaEventObject<MouseEvent>) => {
                        const clickedOnEmpty = e.target === e.target.getStage();
                        if (clickedOnEmpty) onSelect(null);
                    }}
                >
                    <RKLayer>
                        <RKRect width={size.width} height={size.height} fill={background} listening={false} />
                        {elements.map((el) => {
                            if (el.type === "text") {
                                const t = el as Extract<CardElement, { type: "text" }>;
                                return (
                                    <RKText
                                        key={t.id}
                                        x={t.x}
                                        y={t.y}
                                        text={t.text}
                                        fontSize={t.fontSize}
                                        fill={t.fill}
                                        stroke={selectedId === t.id ? "#6366f1" : undefined}
                                        strokeWidth={selectedId === t.id ? 0.5 : 0}
                                        draggable
                                        onDragEnd={(e: Konva.KonvaEventObject<MouseEvent>) => handleDragEnd(t.id, e)}
                                        onClick={() => onSelect(t.id)}
                                        onTap={() => onSelect(t.id)}
                                    />
                                );
                            }
                            if (el.type === "rect") {
                                const r = el as Extract<CardElement, { type: "rect" }>;
                                return (
                                    <RKRect
                                        key={r.id}
                                        x={r.x}
                                        y={r.y}
                                        width={r.width}
                                        height={r.height}
                                        fill={r.fill}
                                        cornerRadius={r.cornerRadius ?? 8}
                                        stroke={selectedId === r.id ? "#6366f1" : undefined}
                                        strokeWidth={selectedId === r.id ? 2 : 0}
                                        draggable
                                        onDragEnd={(e: Konva.KonvaEventObject<MouseEvent>) => handleDragEnd(r.id, e)}
                                        onClick={() => onSelect(r.id)}
                                        onTap={() => onSelect(r.id)}
                                    />
                                );
                            }
                            if (el.type === "image") {
                                const i = el as Extract<CardElement, { type: "image" }>;
                                return (
                                    <ImageNode
                                        key={i.id}
                                        el={i}
                                        selected={selectedId === i.id}
                                        onDragEnd={(e) => handleDragEnd(i.id, e)}
                                        onPick={() => onSelect(i.id)}
                                    />
                                );
                            }
                            return null;
                        })}
                    </RKLayer>
                </RKStage>
            </div>
            <div>
                <button className="px-3 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700" onClick={downloadPNG}>
                    Export PNG
                </button>
            </div>
        </div>
    );
};

export default CardCanvas;
