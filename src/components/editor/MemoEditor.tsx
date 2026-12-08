import Highlight from "@tiptap/extension-highlight";
import UniqueID from "@tiptap/extension-unique-id";
import { EditorContent, useEditor } from "@tiptap/react";
import { FloatingMenu } from "@tiptap/react/menus";
import StarterKit from "@tiptap/starter-kit";
import { Check } from "lucide-react";
import { isEmpty } from "@/lib/memo/save";
import type { ArgsForEditor } from "@/lib/memo/types";
import { useMemoEditor } from "@/lib/memo/useMemoEditor";
import BubbleMenuForDiagram from "./bubble-menu/diagram/BubbleMenuForDiagram";
import BubbleMenuForTodo from "./bubble-menu/todo/BubbleMenuForTodo";
import { MenuBar } from "./menu-bar/MenuBar";
import "./styles.css";
import "./editor.css";
import { TaskItem, TaskList } from "@tiptap/extension-list";
import { TableKit } from "@tiptap/extension-table";
import { syncDBandListWithDoc } from "@/lib/todo/syncDB";
import Slash from "./custom-extensions/slash/Slash";
import suggestion from "./custom-extensions/slash/suggestion";
import { TodoHighlight } from "./custom-extensions/TodoHighlight";
import { EvidenceBadgeNode } from "./custom-nodes/EvidenceBadgeNode";

export default function MemoEditor(props: ArgsForEditor) {
	const { sectionCategory, contents } = props;

	const editor = useEditor({
		extensions: [
			StarterKit,
			Highlight.configure({ multicolor: true }),
			TaskList,
			TaskItem.configure({ nested: true }),
			TodoHighlight,
			UniqueID.configure({ types: ["heading", "paragraph"] }),
			TableKit,
			EvidenceBadgeNode,
			Slash.configure({ suggestion }),
		],
		content: contents?.trim()
			? JSON.parse(contents)
			: sectionCategory === "hearings" ||
					sectionCategory === "arguments-summary"
				? skeleton
				: "",
		editorProps: {
			attributes: { class: "prose prose-sm max-w-none focus:outline-none" },
		},
		onUpdate: ({ editor }) => {
			const currentContents = editor.getJSON();
			if (isEmpty(currentContents)) return;
			debouncedSave();
		},
		onTransaction({ editor, transaction }) {
			syncDBandListWithDoc(editor, transaction);
		},
	});

	const { showNoti, debouncedSave } = useMemoEditor({ editor, props });

	return (
		<>
			<MenuBar editor={editor} />
			<div className="flex gap-3">
				{showNoti && (
					<div className="flex items-center gap-2">
						<Check color="green" size={15} />
						<span className="text-sm">저장 완료</span>
					</div>
				)}
				{/* <Button onClick={saveHandler}>저장</Button> */}
			</div>
			<EditorContent editor={editor} className="flex-1 border rounded-md p-1" />
			<FloatingMenu editor={editor} className="border">
				This is the floating menu
			</FloatingMenu>
			{sectionCategory === "arguments-summary" ? (
				<BubbleMenuForDiagram editor={editor} />
			) : (
				<BubbleMenuForTodo editor={editor} />
			)}
		</>
	);
}

const skeleton = `
        <table>
          <tbody>
            <tr>
              <th>원고</th>
              <th>피고</th>
            </tr>
            <tr>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      `;
