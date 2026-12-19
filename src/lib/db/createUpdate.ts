import type { QueryResult } from "@tauri-apps/plugin-sql";
import { toast } from "@/components/ui/toast";
import { getDB } from "@/lib/db/db";
import type { Claim, ClaimForm, Overview } from "../case-overview/types";
import type { TodoInFront } from "../todo/types";

export const createUpdateTodo = async (
	newTodo: Omit<TodoInFront, "id">,
	existingTodoId: string | undefined,
) => {
	const db = await getDB();
	let result: QueryResult;
	switch (typeof existingTodoId) {
		case "string":
			result = await db.execute(
				"UPDATE todos SET content = $1, due_date = $2, is_done = $3 WHERE id = $4",
				[
					newTodo.content,
					newTodo.dueDate,
					newTodo.isDone ? 1 : 0,
					existingTodoId,
				],
			);
			break;
		case "undefined":
			result = await db.execute(
				"INSERT into todos (case_id, hearing_id, content, due_date, is_done) VALUES ($1, $2, $3, $4, $5)",
				[
					newTodo.caseId,
					newTodo.hearingId,
					newTodo.content,
					newTodo.dueDate,
					newTodo.isDone ? 1 : 0,
				],
			);
			break;
	}
	return result;
};

export const createUpdateOverview = async (
	params:
		| { caseId: string; claimType: Claim; data: ClaimForm } //create
		| {
				//update
				overviewId: number;
				target: Exclude<keyof Overview, "id" | "claimType">;
				data: ClaimForm | string;
		  },
) => {
	try {
		const db = await getDB();
		let result: QueryResult;

		if ("caseId" in params) {
			result = await db.execute(
				`INSERT INTO case_overview (case_id, claim_type, claim)
			VALUES ($1, $2, $3)`,
				[Number(params.caseId), params.claimType, JSON.stringify(params.data)],
			);
		} else {
			result = await db.execute(
				`UPDATE case_overview SET ${params.target} = $1 WHERE id = $2`,
				[
					typeof params.data === "string"
						? params.data
						: JSON.stringify(params.data),
					params.overviewId,
				],
			);
		}

		return result;
	} catch (error) {
		toast.add({ title: "에러", description: String(error) });
	}
};
