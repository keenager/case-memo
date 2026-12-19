import { type CamelCase, camelizeKeys, type SnakeCase } from "@/lib/camelize";
import type { CaseInFront } from "@/lib/case";
import { strToDate } from "@/lib/date";
import type { Memo } from "@/lib/memo/types";
import type { CaseInDB } from "../case";
import type { Claim, ClaimForm, Overview } from "../case-overview/types";
import type { SectionCategory } from "../constants/sections";
import type { FlowEdge, FlowNode } from "../diagram/types";
import { handleError } from "../error";
import type { HearingInDB } from "../hearing/types";
import type { TodoInDB, TodoInFrontWithInfo } from "../todo/types";
import { getDB } from "./db";

export const getCases = async () => {
	//TODO: 하나 불러오는 경우와 둘 이상 불러오는 경우 함께 처리
	const db = await getDB();

	const loadedCases: CaseInDB[] = await db.select(`
				SELECT cases.*, courts.name AS court_name 
				FROM cases
				JOIN courts
				ON cases.court_id = courts.id`);
	// cases.forEach((c) => {
	// 	c.court_id = c.court_id.toString();
	// });
	const polished = loadedCases.map((row) => {
		const newRow = {
			...row,
			court_id: String(row.court_id),
			filed_at: strToDate(row.filed_at),
		};
		return camelizeKeys(newRow);
	}) as CaseInFront[];
	return polished;
};

export const getMemo = async ({
	caseId,
	sectionCategory,
	hearingId,
}: {
	caseId: string;
	sectionCategory: SectionCategory;
	hearingId?: string;
}) => {
	const db = await getDB();
	let query = `SELECT * FROM memos WHERE case_id = $1 AND section_type = $2`;
	const values = [caseId, sectionCategory];
	if (sectionCategory === "hearings" && hearingId) {
		query += ` AND hearing_id = $3`;
		values.push(hearingId);
	}
	const result = (await db.select(query, values)) as SnakeCase<Memo>[];

	return result.length > 0 ? camelizeKeys(result[0]) : undefined;
};

export const getCaseNumber = async (caseId: number) => {
	const db = await getDB();
	const [{ case_number }] = (await db.select(
		`SELECT case_number FROM cases WHERE id = $1`,
		[caseId],
	)) as [{ case_number: string }];
	return case_number;
};

export const getHearingData = async (
	caseId: number,
	hearingId?: number,
): Promise<CamelCase<HearingInDB> | CamelCase<HearingInDB>[]> => {
	const db = await getDB();
	if (hearingId) {
		const [loadedHearingData] = (await db.select(
			`SELECT * FROM hearings WHERE case_id = $1 AND id = $2`,
			[caseId, hearingId],
		)) as HearingInDB[];
		return camelizeKeys(loadedHearingData);
	} else {
		const loadedHearingDataList = (await db.select(
			"SELECT * FROM hearings WHERE case_id = $1 ORDER BY hearing_date ASC, hearing_time ASC",
			[caseId],
		)) as HearingInDB[];
		return loadedHearingDataList.map((row) => camelizeKeys(row));
	}
};

export const getFlowNodes = async (memoId: number | undefined) => {
	if (memoId === undefined) {
		return [];
	}
	const db = await getDB();
	const result: SnakeCase<FlowNode>[] = await db.select(
		`SELECT * FROM flow_nodes WHERE memo_id = $1`,
		[memoId],
	);
	return result.length > 0 ? result.map((row) => camelizeKeys(row)) : [];
};

export const getFlowEdges = async (memoId: number | undefined) => {
	if (memoId === undefined) {
		return [];
	}
	const db = await getDB();
	const result: FlowEdge[] = await db.select(
		`SELECT * FROM flow_edges WHERE memo_id = $1`,
		[memoId],
	);

	return result.length > 0 ? result.map((row) => camelizeKeys(row)) : [];
};

export const readTodos = async (): Promise<TodoInFrontWithInfo[] | null> => {
	try {
		const db = await getDB();
		const result: TodoInDB[] = await db.select(
			"SELECT * FROM todos ORDER BY due_date ASC",
		);

		if (result.length === 0) {
			return null;
		} else {
			const todoList = result
				.map((t) => camelizeKeys(t))
				.map((t) => ({
					...t,
					dueDate: new Date(t.dueDate),
					isDone: Boolean(t.isDone),
				}));

			const todoListWithInfo: TodoInFrontWithInfo[] = await Promise.all(
				todoList.map(async (todo) => {
					const [caseInfo] = (await db.select(
						"SELECT case_number, case_name FROM cases WHERE id = $1",
						[todo.caseId],
					)) as { case_number: string; case_name: string }[];
					const hearingList = (await getHearingData(
						todo.caseId,
					)) as CamelCase<HearingInDB>[];
					const order = hearingList.findIndex((h) => h.id === todo.hearingId);
					return { ...todo, hearingOrder: order, ...camelizeKeys(caseInfo) };
				}),
			);

			return todoListWithInfo;
		}
	} catch (error) {
		handleError(error);
		return [];
	}
};

export const readOverviews = async (caseId: number): Promise<Overview[]> => {
	const parseMoney = (target: string) => {
		const parsed = JSON.parse(target) as ClaimForm<"money">;
		parsed.interest = parsed.interest.map((item) => ({
			...item,
			period: {
				from: new Date(item.period.from),
				to: new Date(item.period.to),
			},
		}));
		return parsed;
	};
	try {
		const db = await getDB();
		const result: {
			id: number;
			claimType: Claim;
			claim: string;
			decision?: string;
			result?: string;
		}[] = await db.select(`SELECT * FROM case_overview WHERE case_id = $1`, [
			caseId,
		]);
		const list = result.map((overview) => {
			const camelized = camelizeKeys(overview);
			switch (camelized.claimType) {
				case "money": {
					return {
						...camelized,
						claim: parseMoney(camelized.claim),
						decision: camelized.decision
							? parseMoney(camelized.decision)
							: undefined,
					} as Overview<"money">;
				}
				case "property":
					return {
						...camelized,
						claim: JSON.parse(camelized.claim),
						decision: camelized.decision
							? JSON.parse(camelized.decision)
							: undefined,
					} as Overview<"property">;
				default:
					throw new Error("잘못된 유형입니다.");
			}
		});

		return list;
	} catch (error) {
		handleError(error);
		return [];
	}
};
