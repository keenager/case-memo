import { TrashIcon } from "lucide-react";
import { type ComponentProps, useState } from "react";
import { type Claim, claim, type Overview } from "@/lib/case-overview/types";
import { deleteOverviewItem } from "@/lib/db/delete";
import { setOverviewList, useOverview } from "@/store/case-overview";
import { MakeAlertDialog } from "../dialog/MakeAlertDialog";
import { Button } from "../ui/button";
import { toast } from "../ui/toast";

export default function DeleteOverviewItem({
	overview,
}: {
	overview: Overview<Claim>;
}) {
	const [open, setOpen] = useState(false);
	const deleteHandler = async () => {
		const result = await deleteOverviewItem(overview.id);
		if (!result) return;
		setOverviewList(
			useOverview.getState().overviewList.filter((ov) => ov.id !== overview.id),
		);
		toast.add({
			title: "알림",
			description: `${result.rowsAffected}개 아이템이 삭제되었습니다.`,
		});
	};

	const props: Omit<ComponentProps<typeof MakeAlertDialog>, "children"> = {
		title: "삭제",
		actionLabel: "삭제",
		actionVariant: "destructive",
		description: `${claim[overview.claimType]}를 삭제하겠습니까?`,
		clickHandler: deleteHandler,
		open,
		setOpen,
	};

	return (
		<MakeAlertDialog {...props}>
			<Button variant="outline" size="xs">
				<TrashIcon color="red" />
			</Button>
		</MakeAlertDialog>
	);
}
