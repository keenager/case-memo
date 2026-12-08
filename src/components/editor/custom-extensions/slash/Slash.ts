import { type Editor, Extension, type Range } from "@tiptap/core";
import Suggestion, { type SuggestionOptions } from "@tiptap/suggestion";

export interface CommandItem {
	title: string;
	command: (props: { editor: Editor; range: Range }) => void;
}

export interface CommandOptions {
	suggestion: Omit<SuggestionOptions<CommandItem, CommandItem>, "editor">;
}

export default Extension.create<CommandOptions>({
	name: "slash",
	addOptions() {
		return {
			suggestion: {
				char: "/",
				command: ({ editor, range, props }) => {
					props.command({ editor, range });
				},
			},
		};
	},
	addProseMirrorPlugins() {
		return [Suggestion({ editor: this.editor, ...this.options.suggestion })];
	},
});

// 1. 버튼 클릭부터 에디터 변경까지의 4단계 흐름

// 1. CommandList (UI 이벤트 감지)
// 사용자가 버튼을 클릭(onClick)하거나 Enter를 누르면 selectItem(index)가 실행되고, 컴포넌트가 props로 받은 props.command(item)을 호출합니다.
// 2. @tiptap/suggestion (중간 다리 역할)
// ReactRenderer를 통해 전달된 props.command는 사실 Tiptap 내부의 래퍼(Wrapper) 함수입니다. 이 함수가 실행되면 Tiptap은 현재 에디터 인스턴스(editor), 입력한 /검색어 위치(range), 그리고 방금 넘긴 아이템(props)을 하나로 묶습니다.
// 3. Commands.ts (확장 옵션의 command 실행)
// Tiptap이 Commands.ts에 정의해 둔 suggestion.command({ editor, range, props })를 호출하고, 여기서 props.command({ editor, range })를 실행합니다.
// 4. suggestion.ts (실제 에디터 조작)
// 각 아이템 객체 안에 작성한 command({ editor, range })가 최종 실행되면서 /evidence 텍스트를 지우고 원하는 노드나 텍스트를 삽입합니다.
