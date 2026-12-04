import type { CamelCase } from "../camelize";
import { formattedDate } from "../date";
import { getDB } from "../db/db";
import type { HearingInDB, HearingInList } from "./types";

export const checkSameHearing = async (
	caseId: string,
	hearingDate: Date,
	hearingTime: string,
) => {
	const db = await getDB();

	const existingHearing: HearingInDB[] = await db.select(
		"SELECT * FROM hearings WHERE case_id = $1 AND hearing_date = $2 AND hearing_time = $3",
		[caseId, hearingDate, hearingTime],
	);

	if (existingHearing.length > 0) {
		throw new Error(
			`${formattedDate(existingHearing[0].hearing_date)} ${existingHearing[0].hearing_time}에 이미 기일이 있습니다.`,
			{ cause: "기일 중복" },
		);
	}
};

export const getSortedHearingList = (newList: HearingInList[]) => {
	newList.sort((a, b) => {
		const dateA = a.hearingDate.getTime();
		const dateB = b.hearingDate.getTime();

		if (dateA !== dateB) {
			return dateA - dateB;
		}

		return a.hearingTime.localeCompare(b.hearingTime);
	});
	return newList;
};

export const getNoShowHearings = (
	hearingDataList: CamelCase<HearingInDB>[],
) => {
	return hearingDataList.filter((h) => {
		const isPlaintiffNoShow =
			h.plaintiffNotAttended || (h.plaintiffAttended && h.plaintiffNoState);
		const isPlaintiffLawyerNoShow =
			h.plaintiffLawyerNotAttended ||
			(h.plaintiffLawyerAttended && h.plaintiffLawyerNoState);
		const isPNoShow = isPlaintiffNoShow && isPlaintiffLawyerNoShow;

		const isDefendantNoShow =
			h.defendantNotAttended || (h.defendantAttended && h.defendantNoState);
		const isDefendantLawyerNoShow =
			h.defendantLawyerNotAttended ||
			(h.defendantLawyerAttended && h.defendantLawyerNoState);
		const isDNoShow = isDefendantNoShow && isDefendantLawyerNoShow;

		return isPNoShow && isDNoShow;
	});
};
