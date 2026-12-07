import type { Editor } from "@tiptap/core";
import { Redo2, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import type { MenuBarState } from "./menuBarState";

export default function GroupUndo({
	editor,
	editorState,
}: {
	editor: Editor;
	editorState: MenuBarState;
}) {
	return (
		<ButtonGroup>
			<Button
				variant={editorState.canUndo ? "default" : "outline"}
				onClick={() => editor.chain().focus().undo().run()}
				disabled={!editorState.canUndo}
			>
				<Undo2 />
			</Button>
			<Button
				variant={editorState.canRedo ? "default" : "outline"}
				onClick={() => editor.chain().focus().redo().run()}
				disabled={!editorState.canRedo}
			>
				<Redo2 />
			</Button>
		</ButtonGroup>
	);
}
