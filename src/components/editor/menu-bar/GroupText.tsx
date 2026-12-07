import type { Editor } from "@tiptap/core";
import {
	Bold,
	Code,
	Italic,
	RemoveFormatting,
	Strikethrough,
} from "lucide-react";
import AddTooltip from "@/components/ui/AddTooltip";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import type { MenuBarState } from "./menuBarState";

export default function GroupText({
	editor,
	editorState,
}: {
	editor: Editor;
	editorState: MenuBarState;
}) {
	return (
		<ButtonGroup>
			<Button
				variant={editorState.isBold ? "default" : "outline"}
				onClick={() => editor.chain().focus().toggleBold().run()}
				disabled={!editorState.canBold}
			>
				<Bold />
			</Button>
			<Button
				variant={editorState.isItalic ? "default" : "outline"}
				onClick={() => editor.chain().focus().toggleItalic().run()}
				disabled={!editorState.canItalic}
			>
				<Italic />
			</Button>
			<Button
				variant={editorState.isStrike ? "default" : "outline"}
				onClick={() => editor.chain().focus().toggleStrike().run()}
				disabled={!editorState.canStrike}
			>
				<Strikethrough />
			</Button>
			<Button
				variant={editorState.isCode ? "default" : "outline"}
				onClick={() => editor.chain().focus().toggleCode().run()}
				disabled={!editorState.canCode}
			>
				<Code />
			</Button>
			<AddTooltip content="글꼴 지우기">
				<Button
					variant="outline"
					onClick={() => editor.chain().focus().unsetAllMarks().run()}
				>
					<RemoveFormatting />
				</Button>
			</AddTooltip>
		</ButtonGroup>
	);
}
