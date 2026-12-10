import type { Editor } from "@tiptap/core";
import { getDB } from "@/lib/db/db";
import { getMemo } from "@/lib/db/read";
import type { ArgsForSaveMemo } from "@/lib/memo/types";
import { useMemo } from "@/store/memo";

export function isEmpty(content: ReturnType<Editor["getJSON"]>) {
	return !Object.keys(content.content[0]).includes("content");
	// if (isEmpty) {
	// 	console.log("빈 문서");
	// } else {
	// 	const dataToSave = JSON.stringify(content);
	// 	console.log(dataToSave);
	// }
}

export async function saveMemo(args: ArgsForSaveMemo) {
	const { caseId, sectionCategory, contents } = args;
	// const setCurrentMemoId = useMemo((state) => state.setCurrentMemoId);

	const db = await getDB();

	const existingMemo = await getMemo({
		caseId,
		sectionCategory,
		hearingId: sectionCategory === "hearings" ? args.hearingId : undefined,
	});

	if (existingMemo) {
		await db.execute(
			`UPDATE memos SET contents = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2`,
			[JSON.stringify(contents), existingMemo.id],
		);
	} else {
		let queryForInsert =
			"INSERT INTO memos (case_id, section_type, contents) VALUES ($1, $2, $3)";
		const bindValuesForInsert: string[] = [
			caseId,
			sectionCategory,
			JSON.stringify(contents),
		];

		if (sectionCategory === "hearings") {
			queryForInsert =
				"INSERT INTO memos (case_id, section_type, hearing_id, contents) VALUES ($1, $2, $3, $4)";
			bindValuesForInsert.splice(2, 0, args.hearingId);
		}
		const result = await db.execute(queryForInsert, bindValuesForInsert);
		useMemo.getState().setCurrentMemoId(result.lastInsertId);
	}
}
