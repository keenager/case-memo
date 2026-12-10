import { computePosition, flip, offset, shift } from "@floating-ui/react";
import type { Editor, Range } from "@tiptap/core";
import { posToDOMRect, ReactRenderer } from "@tiptap/react";
import type { SuggestionProps } from "@tiptap/suggestion";
import {
	SCommandList,
	type SCommandListProps,
	type SCommandListRef,
} from "./SCommandList";
import type { SCommandOptions } from "./Slash";

type SCommandItemTitle = "증거" | "서면";

export interface SCommandItem {
	title: SCommandItemTitle;
	data: Record<string, string>;
	command: (props: {
		editor: Editor;
		range: Range;
		data: Record<string, string>;
	}) => void;
}

const suggestion: SCommandOptions["suggestion"] = {
	items: ({ query }) => {
		const list: SCommandItem[] = [
			{
				title: "증거",
				data: {},
				command: ({ editor, range, data }) => {
					editor
						.chain()
						.focus()
						.deleteRange(range)
						.insertContent({
							type: "evidence-badge",
							attrs: { label: data.eviName },
						})
						.run();
				},
			},
			{
				title: "서면",
				data: {},
				command({ editor, range, data }) {
					console.log("data from suggestion: ", data);
					editor
						.chain()
						.focus()
						.deleteRange(range)
						.insertContent({
							type: "evidence-badge",
							attrs: { label: `${data.paperDate}자 서면` },
						})
						.run();
				},
			},
		];
		return list.filter((item) =>
			item.title.toLowerCase().startsWith(query.toLowerCase()),
		);
	},

	render: () => {
		let component: ReactRenderer<SCommandListRef, SCommandListProps> | null =
			null;
		let currentProps: SuggestionProps<SCommandItem, SCommandItem>;
		return {
			onStart: (props) => {
				currentProps = props;
				component = new ReactRenderer(SCommandList, {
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
				currentProps = props;
				component?.updateProps(props);
				if (component && props.clientRect) {
					updatePosition(props.editor, component.element);
				}
			},
			onKeyDown: (props) => {
				if (props.event.key === "Escape") {
					component?.destroy();
					component?.element.remove();
					currentProps.editor
						.chain()
						.focus()
						.deleteRange(currentProps.range)
						.run();
					return true;
				}
				return component?.ref?.onKeyDown(props) ?? false;
			},
			onExit: (props) => {
				component?.destroy();
				component?.element.remove();
				const { from: target } = props.editor.state.selection;
				props.editor.chain().deleteRange({ from: target - 1, to: target });
			},
		};
	},
};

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

export default suggestion;
