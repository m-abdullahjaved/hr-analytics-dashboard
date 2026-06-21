from collections import defaultdict
from datetime import date

from app.constants import DEPARTMENTS
from app.models.Employee import monthEndDates
from app.models.Survey import Survey


class SatisfactionService:
    @staticmethod
    def getMetrics(filterDomain):
        startDate = filterDomain["start"]
        endDate = filterDomain["end"]
        surveys = Survey.findInPeriod(filterDomain, startDate, endDate)

        return {
            "enps": SatisfactionService._computeEnps(surveys),
            "engagement_avg": SatisfactionService._computeEngagementAvg(surveys),
            "enps_trend": SatisfactionService._buildEnpsTrend(
                filterDomain, startDate, endDate
            ),
            "engagement_trend": SatisfactionService._buildEngagementTrend(
                filterDomain, startDate, endDate
            ),
            "by_department": SatisfactionService._byDepartment(
                filterDomain, startDate, endDate
            ),
        }

    @staticmethod
    def _computeEnps(surveys):
        if not surveys:
            return 0.0
        total = len(surveys)
        promoters = sum(1 for s in surveys if s["enpsScore"] >= 9)
        detractors = sum(1 for s in surveys if s["enpsScore"] <= 6)
        return round(((promoters / total) - (detractors / total)) * 100, 1)

    @staticmethod
    def _computeEngagementAvg(surveys):
        if not surveys:
            return 0.0
        total = sum(s["engagement"] for s in surveys)
        return round(total / len(surveys), 2)

    @staticmethod
    def _buildEnpsTrend(filterDomain, startDate, endDate):
        trend = []
        for monthLabel, monthEnd in monthEndDates(startDate, endDate):
            monthStart = date(monthEnd.year, monthEnd.month, 1)
            surveys = Survey.findByMonth(filterDomain, monthStart, monthEnd)
            if surveys:
                trend.append(
                    {
                        "month": monthLabel,
                        "enps": SatisfactionService._computeEnps(surveys),
                    }
                )
        return trend

    @staticmethod
    def _buildEngagementTrend(filterDomain, startDate, endDate):
        trend = []
        for monthLabel, monthEnd in monthEndDates(startDate, endDate):
            monthStart = date(monthEnd.year, monthEnd.month, 1)
            surveys = Survey.findByMonth(filterDomain, monthStart, monthEnd)
            if surveys:
                trend.append(
                    {
                        "month": monthLabel,
                        "score": SatisfactionService._computeEngagementAvg(surveys),
                    }
                )
        return trend

    @staticmethod
    def _byDepartment(filterDomain, startDate, endDate):
        results = []
        for department in DEPARTMENTS:
            deptFilter = {**filterDomain, "department": department}
            surveys = Survey.findInPeriod(deptFilter, startDate, endDate)
            if not surveys:
                continue
            results.append(
                {
                    "department": department,
                    "enps": SatisfactionService._computeEnps(surveys),
                    "engagement_avg": SatisfactionService._computeEngagementAvg(
                        surveys
                    ),
                }
            )
        return sorted(results, key=lambda row: row["enps"], reverse=True)

    @staticmethod
    def getLatestEnps(filterDomain):
        enpsTrend = SatisfactionService._buildEnpsTrend(
            filterDomain, filterDomain["start"], filterDomain["end"]
        )
        if not enpsTrend:
            return 0.0
        return enpsTrend[-1]["enps"]
