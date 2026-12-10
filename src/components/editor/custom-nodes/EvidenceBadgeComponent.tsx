import type { NodeViewProps } from "@tiptap/core";
import { NodeViewWrapper } from "@tiptap/react";
import { Badge } from "@/components/ui/badge";

export default function EvidenceBadgeComponent({
	node,
	// deleteNode,
}: NodeViewProps) {
	const { label } = node.attrs;

	return (
		<NodeViewWrapper as="span">
			<Badge>{label}</Badge>
		</NodeViewWrapper>
	);
}
