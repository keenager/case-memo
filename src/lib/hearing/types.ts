import z from "zod";
import type { SnakeCase } from "../camelize";
import { PARTIES } from "../commonType";

export const newHearingFormSchema = z.object({
	hearingDate: z.date({
		error: (issue) =>
			issue.input === undefined ? "날짜를 입력하세요." : "잘못된 날짜입니다.",
	}),
	hearingTime: z.string().min(1, { message: "시각을 입력하세요" }),
});

export type HearingBasicInForm = z.infer<typeof newHearingFormSchema>;
export type HearingBasicInDB = Omit<HearingBasicInForm, "hearingDate"> & {
	hearingDate: string;
};

export const ATTENDANCE_STATUS = [
	"Attended",
	"NoState",
	"NotAttended",
] as const;
type Party = (typeof PARTIES)[number]["name"];
type AttendanceStatus = (typeof ATTENDANCE_STATUS)[number];
export type PartyAttendanceStatus = {
	[K in `${Party}${AttendanceStatus}`]: boolean;
};

type Others = {
	id: number;
	caseId: string;
} & PartyAttendanceStatus;

export type HearingInForm = HearingBasicInForm & Others;

export type HearingInDB = SnakeCase<HearingBasicInDB & Others>;

export type HearingInList = HearingBasicInForm & { id: number };

const entries = PARTIES.flatMap((party) =>
	ATTENDANCE_STATUS.map((status) => [`${party.name}${status}`, false] as const),
);
export const initialAttendanceData = Object.fromEntries(
	entries,
) as PartyAttendanceStatus;

export const initialHearingData: HearingBasicInDB & Others = {
	id: 0,
	caseId: "",
	hearingDate: "",
	hearingTime: "",
	...initialAttendanceData,
};
