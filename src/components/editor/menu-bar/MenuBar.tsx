import type { Editor } from "@tiptap/core";
import { useEditorState } from "@tiptap/react";
import GroupHeading from "./GroupHeading";
import GroupListCode from "./GroupListCode";
import GroupTable from "./GroupTable";
import GroupText from "./GroupText";
import GroupUndo from "./GroupUndo";
import { menuBarStateSelector } from "./menuBarState";

export function MenuBar({ editor }: { editor: Editor }) {
	const editorState = useEditorState({
		editor,
		selector: menuBarStateSelector,
	});

	if (!editor) {
		return null;
	}
	const props = { editor, editorState };

	return (
		<div className="flex flex-wrap gap-1 sticky top-0 z-5">
			<GroupText {...props} />
			<GroupHeading {...props} />
			<GroupListCode {...props} />
			<GroupTable {...props} />
			<GroupUndo {...props} />
		</div>
	);
}
