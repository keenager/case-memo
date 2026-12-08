import { mergeAttributes, Node } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import EvidenceBadgeComponent from "./EvidenceBadgeComponent";

export const EvidenceBadgeNode = Node.create({
	name: "evidence-badge",
	group: "inline",
	inline: true,
	atom: true,

	addAttributes() {
		return {
			label: {
				default: "증거",
				parseHTML(element) {
					return element.getAttribute("data-label") || element.textContent;
				},
				renderHTML(attributes) {
					return { "data-label": attributes.label };
				},
			},
			variant: {
				default: "default",
				parseHTML(element) {
					return element.getAttribute("data-variant") || "default";
				},
				renderHTML(attributes) {
					return { "data-variant": attributes.variant };
				},
			},
		};
	},
	// 2. HTML에서 배지 노드를 식별하는 기준 (스타일 클래스 대신 data-type 사용)
	parseHTML() {
		return [{ tag: 'span[data-type="evidence-badge"]' }];
	},
	// 3. HTML 문자열로 내보낼 때의 형태 (addAttributes의 renderHTML 결과가 자동 병합됨)
	renderHTML({ node, HTMLAttributes }) {
		return [
			"span",
			mergeAttributes(
				HTMLAttributes,
				{ "data-type": "evidence-badge" },
				node.attrs.label,
			),
		];
	},

	addNodeView() {
		return ReactNodeViewRenderer(EvidenceBadgeComponent);
	},
});
