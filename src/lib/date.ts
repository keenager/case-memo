// import { format } from "date-fns";

// export const formattedDate = (date: Date | string): string =>
// 	typeof date === "string" && date.includes(".")
// 		? date
// 		: format(date, "yyyy. MM. dd.");

export const formattedDate = (
	dateOrigin: Date | string | undefined,
): string => {
	const date: Record<string, string | number> = {};
	if (typeof dateOrigin === "string") {
		const slice = dateOrigin.split("T")[0];
		date.year = slice.split("-")[0];
		date.month = slice.split("-")[1];
		date.date = slice.split("-")[2];
	} else if (dateOrigin instanceof Date) {
		date.year = dateOrigin.getFullYear();
		date.month = dateOrigin.getMonth() + 1;
		date.date = dateOrigin.getDate();
	} else {
		return "";
	}

	return `${date.year}. ${date.month}. ${date.date}.`;
};

export const strToDate = (str: string): Date => {
	const date = str.split("T")[0].split("-");
	return new Date(+date[0], +date[1] - 1, +date[2]);
};

export const diffDays = (date1: Date, date2: Date) => {
	date1.setHours(0, 0, 0, 0);
	date2.setHours(0, 0, 0, 0);
	const diffTime = Math.abs(date1.getTime() - date2.getTime());
	const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
	return diffDays;
};
