from app.db import getDb
from app.schemas.domain.SurveyDomain import SurveyDomain


def surveyInPeriodQuery(startDate, endDate, department=None):
    query = {
        "survey_date": {
            "$gte": startDate.isoformat(),
            "$lte": endDate.isoformat(),
        },
    }
    if department:
        query["department"] = department
    return query


class Survey:
    @staticmethod
    def findInPeriod(filterDomain, startDate, endDate):
        query = surveyInPeriodQuery(
            startDate,
            endDate,
            filterDomain.get("department"),
        )
        docs = list(getDb().surveys.find(query))
        return SurveyDomain(many=True).load(docs)

    @staticmethod
    def findByMonth(filterDomain, monthStart, monthEnd):
        query = surveyInPeriodQuery(
            monthStart,
            monthEnd,
            filterDomain.get("department"),
        )
        docs = list(getDb().surveys.find(query))
        return SurveyDomain(many=True).load(docs)
