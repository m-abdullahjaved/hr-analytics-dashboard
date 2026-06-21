from app.models.Employee import Employee, monthEndDates


class HeadcountService:
    @staticmethod
    def getMetrics(filterDomain):
        endDate = filterDomain["end"]
        startDate = filterDomain["start"]

        return {
            "total": Employee.countActiveAsOf(filterDomain, endDate),
            "by_department": Employee.countActiveGroupedBy(
                filterDomain, endDate, "department"
            ),
            "by_location": Employee.countActiveGroupedBy(
                filterDomain, endDate, "location"
            ),
            "trend": HeadcountService._buildTrend(filterDomain, startDate, endDate),
        }

    @staticmethod
    def _buildTrend(filterDomain, startDate, endDate):
        trend = []
        for monthLabel, monthEnd in monthEndDates(startDate, endDate):
            count = Employee.countActiveAsOf(filterDomain, monthEnd)
            trend.append({"month": monthLabel, "count": count})
        return trend

    @staticmethod
    def getCurrentHeadcount(filterDomain, asOfDate=None):
        asOf = asOfDate or filterDomain["end"]
        return Employee.countActiveAsOf(filterDomain, asOf)
