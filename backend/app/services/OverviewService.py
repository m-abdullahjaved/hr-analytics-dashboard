from datetime import date

from app.services.AttritionService import AttritionService
from app.services.HeadcountService import HeadcountService
from app.services.HiringService import HiringService
from app.services.SatisfactionService import SatisfactionService


class OverviewService:
    @staticmethod
    def getMetrics(filterDomain):
        endDate = filterDomain["end"]
        ytdStart = date(endDate.year, 1, 1)
        ytdFilter = {**filterDomain, "start": ytdStart}

        headcount = HeadcountService.getCurrentHeadcount(filterDomain, endDate)
        attritionRate = AttritionService._computeRate(ytdFilter, ytdStart, endDate)
        hiringMetrics = HiringService.getMetrics(ytdFilter)
        latestEnps = SatisfactionService.getLatestEnps(filterDomain)

        return {
            "headcount": headcount,
            "attrition_rate": attritionRate,
            "avg_time_to_hire": hiringMetrics["avg_time_to_hire"],
            "latest_enps": latestEnps,
        }
