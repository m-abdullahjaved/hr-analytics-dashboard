from app.db import getDb
from app.schemas.domain.RequisitionDomain import RequisitionDomain


def filledInPeriodQuery(startDate, endDate, department=None):
    query = {
        "filled_date": {
            "$ne": None,
            "$gte": startDate.isoformat(),
            "$lte": endDate.isoformat(),
        },
    }
    if department:
        query["department"] = department
    return query


def openReqsQuery(endDate, department=None):
    query = {
        "filled_date": None,
        "posted_date": {"$lte": endDate.isoformat()},
    }
    if department:
        query["department"] = department
    return query


class Requisition:
    @staticmethod
    def findFilledInPeriod(filterDomain, startDate, endDate):
        query = filledInPeriodQuery(
            startDate,
            endDate,
            filterDomain.get("department"),
        )
        docs = list(getDb().requisitions.find(query))
        return RequisitionDomain(many=True).load(docs)

    @staticmethod
    def countOpenAsOf(filterDomain, asOfDate):
        query = openReqsQuery(asOfDate, filterDomain.get("department"))
        return getDb().requisitions.count_documents(query)

    @staticmethod
    def findFilledByMonth(filterDomain, monthStart, monthEnd):
        query = filledInPeriodQuery(
            monthStart,
            monthEnd,
            filterDomain.get("department"),
        )
        docs = list(getDb().requisitions.find(query))
        return RequisitionDomain(many=True).load(docs)
