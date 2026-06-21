from datetime import date

from app.constants import DEPARTMENTS
from app.models.Employee import Employee, isSameCalendarMonth, monthEndDates


class AttritionService:
    @staticmethod
    def getMetrics(filterDomain):
        startDate = filterDomain["start"]
        endDate = filterDomain["end"]

        rate = AttritionService._computeRate(filterDomain, startDate, endDate)
        terminations = Employee.findTerminationsInPeriod(
            filterDomain, startDate, endDate
        )
        voluntary, involuntary = AttritionService._splitTerminations(terminations)

        return {
            "rate": rate,
            "voluntary": voluntary,
            "involuntary": involuntary,
            "by_department": AttritionService._byDepartment(
                filterDomain, startDate, endDate
            ),
            "trend": AttritionService._buildTrend(filterDomain, startDate, endDate),
        }

    @staticmethod
    def _computeRate(filterDomain, startDate, endDate):
        terminations = Employee.findTerminationsInPeriod(
            filterDomain, startDate, endDate
        )
        terminationCount = len(terminations)
        headcountStart = Employee.countActiveAsOf(filterDomain, startDate)
        headcountEnd = Employee.countActiveAsOf(filterDomain, endDate)
        averageHeadcount = (headcountStart + headcountEnd) / 2

        if averageHeadcount == 0:
            return 0.0

        rate = (terminationCount / averageHeadcount) * 100
        if isSameCalendarMonth(startDate, endDate):
            rate *= 12
        return round(rate, 2)

    @staticmethod
    def _splitTerminations(terminations):
        voluntary = 0
        involuntary = 0
        for employee in terminations:
            reason = employee.get("terminationReason") or ""
            if reason.startswith("Voluntary"):
                voluntary += 1
            elif reason.startswith("Involuntary"):
                involuntary += 1
        return voluntary, involuntary

    @staticmethod
    def _byDepartment(filterDomain, startDate, endDate):
        results = []
        for department in DEPARTMENTS:
            deptFilter = {**filterDomain, "department": department}
            terminations = Employee.findTerminationsInPeriod(
                deptFilter, startDate, endDate
            )
            voluntary, involuntary = AttritionService._splitTerminations(terminations)
            rate = AttritionService._computeRate(deptFilter, startDate, endDate)
            if voluntary + involuntary > 0 or rate > 0:
                results.append(
                    {
                        "department": department,
                        "rate": rate,
                        "voluntary": voluntary,
                        "involuntary": involuntary,
                    }
                )
        return sorted(results, key=lambda row: row["rate"], reverse=True)

    @staticmethod
    def _buildTrend(filterDomain, startDate, endDate):
        trend = []
        for monthLabel, monthEnd in monthEndDates(startDate, endDate):
            monthStart = date(monthEnd.year, monthEnd.month, 1)
            rate = AttritionService._computeRate(filterDomain, monthStart, monthEnd)
            trend.append({"month": monthLabel, "rate": rate})
        return trend
