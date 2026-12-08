import { computePosition, flip, offset, shift } from "@floating-ui/react";
import type { Editor } from "@tiptap/core";
import { posToDOMRect, ReactRenderer } from "@tiptap/react";
import {
	CommandList,
	type CommandListProps,
	type CommandListRef,
} from "./CommandList";
import type { CommandItem, CommandOptions } from "./Slash";

const updatePosition = async (editor: Editor, element: HTMLElement) => {
	const virtualElement = {
		getBoundingClientRect: () =>
			posToDOMRect(
				editor.view,
				editor.state.selection.from,
				editor.state.selection.to,
			),
	};
	const position = await computePosition(virtualElement, element, {
		placement: "bottom-start",
		strategy: "absolute",
		middleware: [offset(5), shift(), flip()],
	});
	element.style.width = "max-content";
	element.style.position = "strategy";
	element.style.left = `${position.x}px`;
	element.style.top = `${position.y}px`;
};

const suggestion: CommandOptions["suggestion"] = {
	items: ({ query }) => {
		const list: CommandItem[] = [
			{
				title: "증거",
				command: ({ editor, range }) => {
					editor
						.chain()
						.focus()
						.deleteRange(range)
						.insertContent({
							type: "evidence-badge",
							attrs: { label: "증거 배지" },
						})
						.run();
				},
			},
			{
				title: "다른 기능",
				command({ editor, range }) {
					editor
						.chain()
						.focus()
						.deleteRange(range)
						.insertContent("다른 기능")
						.run();
				},
			},
		];
		return list.filter((item) =>
			item.title.toLowerCase().startsWith(query.toLowerCase()),
		);
	},
	render: () => {
		let component: ReactRenderer<CommandListRef, CommandListProps> | null =
			null;
		return {
			onStart: (props) => {
				component = new ReactRenderer(CommandList, {
					props,
					editor: props.editor,
				});

				if (!props.clientRect) {
					return;
				}

				component.element.style.position = "absolute";
				document.body.appendChild(component.element);
				updatePosition(props.editor, component.element);
			},
			onUpdate: (props) => {
				component?.updateProps(props);
				if (component && props.clientRect) {
					updatePosition(props.editor, component.element);
				}
			},
			onKeyDown: (props) => {
				if (props.event.key === "Escape") {
					component?.destroy();
					component?.element.remove();
					return true;
				}
				return component?.ref?.onKeyDown(props) ?? false;
			},
			onExit: () => {
				component?.destroy();
				component?.element.remove();
			},
		};
	},
};

export default suggestion;
