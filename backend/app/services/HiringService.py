from datetime import date

from app.constants import DEPARTMENTS
from app.models.Employee import monthEndDates
from app.models.Requisition import Requisition


class HiringService:
    @staticmethod
    def getMetrics(filterDomain):
        startDate = filterDomain["start"]
        endDate = filterDomain["end"]

        filledReqs = Requisition.findFilledInPeriod(
            filterDomain, startDate, endDate
        )

        return {
            "avg_time_to_hire": HiringService._averageDays(filledReqs),
            "open_reqs": Requisition.countOpenAsOf(filterDomain, endDate),
            "by_department": HiringService._byDepartment(
                filterDomain, startDate, endDate
            ),
            "trend": HiringService._buildTrend(filterDomain, startDate, endDate),
        }

    @staticmethod
    def _averageDays(requisitions):
        days = [
            req["timeToHireDays"]
            for req in requisitions
            if req.get("timeToHireDays") is not None
        ]
        if not days:
            return None
        return round(sum(days) / len(days), 1)

    @staticmethod
    def _byDepartment(filterDomain, startDate, endDate):
        results = []
        for department in DEPARTMENTS:
            deptFilter = {**filterDomain, "department": department}
            filledReqs = Requisition.findFilledInPeriod(
                deptFilter, startDate, endDate
            )
            if not filledReqs:
                continue
            results.append(
                {
                    "department": department,
                    "avg_days": HiringService._averageDays(filledReqs),
                    "count": len(filledReqs),
                }
            )
        return sorted(results, key=lambda row: row["avg_days"] or 0, reverse=True)

    @staticmethod
    def _buildTrend(filterDomain, startDate, endDate):
        trend = []
        for monthLabel, monthEnd in monthEndDates(startDate, endDate):
            monthStart = date(monthEnd.year, monthEnd.month, 1)
            filledReqs = Requisition.findFilledByMonth(
                filterDomain, monthStart, monthEnd
            )
            avgDays = HiringService._averageDays(filledReqs)
            if avgDays is not None:
                trend.append({"month": monthLabel, "avg_days": avgDays})
        return trend
