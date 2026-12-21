import { toast } from "@/components/ui/toast";
import { getDB } from "./db";

export const deleteCase = async (id: string) => {
	const db = await getDB();
	const result = await db.execute("DELETE FROM cases WHERE id = $1", [id]);
	console.log(result);
};

export const deleteHearing = async (id: number) => {
	const db = await getDB();
	const result = await db.execute("DELETE FROM hearings WHERE id = $1", [id]);
	console.log(result);
};

export const deleteTodo = async (id: number) => {
	const db = await getDB();
	const result = await db.execute("DELETE FROM todos WHERE id = $1", [id]);
	console.log(result);
};

export const deleteOverviewItem = async (id: number) => {
	try {
		const db = await getDB();
		const result = await db.execute("DELETE FROM case_overview WHERE id = $1", [
			id,
		]);
		console.log(result);
		return result;
	} catch (error) {
		toast.add({ title: "에러", description: String(error) });
	}
};
