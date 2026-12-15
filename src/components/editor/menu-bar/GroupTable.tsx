import type { Editor } from "@tiptap/core";
import { Grid2X2Plus, Rows2PlusBottom, Rows2PlusTop } from "lucide-react";
import AddTooltip from "@/components/ui/AddTooltip";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

export default function GroupTable({ editor }: { editor: Editor }) {
	return (
		<ButtonGroup>
			<AddTooltip content="테이블 추가">
				<Button
					variant="outline"
					onClick={() => editor.chain().focus().insertTable({ cols: 2 }).run()}
				>
					<Grid2X2Plus />
				</Button>
			</AddTooltip>
			<AddTooltip content="아래에 행 추가">
				<Button
					variant="outline"
					onClick={() => editor.chain().focus().addRowAfter().run()}
				>
					<Rows2PlusBottom />
				</Button>
			</AddTooltip>
			<AddTooltip content="위에 행 추가">
				<Button
					variant="outline"
					onClick={() => editor.chain().focus().addRowBefore().run()}
				>
					<Rows2PlusTop />
				</Button>
			</AddTooltip>
		</ButtonGroup>
	);
}
