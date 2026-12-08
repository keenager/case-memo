import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { Button } from "@/components/ui/button";
import type { CommandItem } from "./Slash";

export type CommandListProps = {
	items: CommandItem[];
	command: (item: CommandItem) => void;
};

export type CommandListRef = {
	onKeyDown: (props: { event: KeyboardEvent }) => boolean;
};

export const CommandList = forwardRef<CommandListRef, CommandListProps>(
	(props, ref) => {
		const [selectedIdx, setSelectedIdx] = useState(0);

		useEffect(() => {
			setSelectedIdx(0);
		}, [props.items]);

		useImperativeHandle(ref, () => ({
			onKeyDown: ({ event }) => {
				if (event.key === "ArrowRight") {
					setSelectedIdx((prev) => (prev + 1) % props.items.length);
					return true;
				} else if (event.key === "ArrowLeft") {
					setSelectedIdx(
						(prev) => (prev - 1 + props.items.length) % props.items.length,
					);
					return true;
				} else if (event.key === "Enter") {
					const item = props.items[selectedIdx];
					if (item) {
						props.command(item);
						return true;
					}
				}
				return false;
			},
		}));
		return (
			<div className="z-50 min-w-50 overflow-hidden rounded-lg border border-gray-200 bg-white p-1 shadow-lg">
				{props.items.length > 0 ? (
					props.items.map((item, idx) => (
						<Button
							key={item.title}
							variant={idx === selectedIdx ? "default" : "outline"}
							onClick={() => {
								console.log(item.title);
							}}
						>
							{item.title}
						</Button>
					))
				) : (
					<div className="px-3 py-2 text-sm text-gray-400">결과 없음</div>
				)}
			</div>
		);
	},
);
