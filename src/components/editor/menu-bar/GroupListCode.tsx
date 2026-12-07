import type { Editor } from "@tiptap/core";
import {
	CornerDownLeft,
	Eraser,
	List,
	ListOrdered,
	Minus,
	Quote,
	SquareCode,
} from "lucide-react";
import AddTooltip from "@/components/ui/AddTooltip";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import type { MenuBarState } from "./menuBarState";

export default function GroupListCode({
	editor,
	editorState,
}: {
	editor: Editor;
	editorState: MenuBarState;
}) {
	return (
		<ButtonGroup>
			<Button
				variant={editorState.isBulletList ? "default" : "outline"}
				onClick={() => editor.chain().focus().toggleBulletList().run()}
			>
				<List />
			</Button>
			<Button
				variant={editorState.isOrderedList ? "default" : "outline"}
				onClick={() => editor.chain().focus().toggleOrderedList().run()}
			>
				<ListOrdered />
			</Button>
			<Button
				variant={editorState.isCodeBlock ? "default" : "outline"}
				onClick={() => editor.chain().focus().toggleCodeBlock().run()}
			>
				<SquareCode />
			</Button>
			<Button
				variant={editorState.isBlockquote ? "default" : "outline"}
				onClick={() => editor.chain().focus().toggleBlockquote().run()}
			>
				<Quote />
			</Button>
			<AddTooltip content="구분선">
				<Button
					variant="outline"
					onClick={() => editor.chain().focus().setHorizontalRule().run()}
				>
					<Minus />
				</Button>
			</AddTooltip>
			<AddTooltip content="문단 내 줄바꿈">
				<Button
					variant="outline"
					onClick={() => editor.chain().focus().setHardBreak().run()}
				>
					<CornerDownLeft />
				</Button>
			</AddTooltip>
			<Button
				variant="outline"
				onClick={() => editor.chain().focus().clearNodes().run()}
			>
				{/* Clear nodes */}
				<Eraser />
			</Button>
		</ButtonGroup>
	);
}
