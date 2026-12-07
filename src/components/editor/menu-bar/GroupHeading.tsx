import type { Editor } from "@tiptap/core";
import {
	Heading1,
	Heading2,
	Heading3,
	Heading4,
	Heading5,
	Heading6,
	Pilcrow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import type { MenuBarState } from "./menuBarState";

export default function GroupHeading({
	editor,
	editorState,
}: {
	editor: Editor;
	editorState: MenuBarState;
}) {
	return (
		<ButtonGroup>
			<Button
				variant={editorState.isParagraph ? "default" : "outline"}
				onClick={() => editor.chain().focus().setParagraph().run()}
			>
				<Pilcrow />
			</Button>
			<Button
				variant={editorState.isHeading1 ? "default" : "outline"}
				onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
			>
				<Heading1 />
			</Button>
			<Button
				variant={editorState.isHeading2 ? "default" : "outline"}
				onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
			>
				<Heading2 />
			</Button>
			<Button
				variant={editorState.isHeading3 ? "default" : "outline"}
				onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
			>
				<Heading3 />
			</Button>
			<Button
				variant={editorState.isHeading4 ? "default" : "outline"}
				onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()}
			>
				<Heading4 />
			</Button>
			<Button
				variant={editorState.isHeading5 ? "default" : "outline"}
				onClick={() => editor.chain().focus().toggleHeading({ level: 5 }).run()}
			>
				<Heading5 />
			</Button>
			<Button
				variant={editorState.isHeading6 ? "default" : "outline"}
				onClick={() => editor.chain().focus().toggleHeading({ level: 6 }).run()}
			>
				<Heading6 />
			</Button>
		</ButtonGroup>
	);
}
