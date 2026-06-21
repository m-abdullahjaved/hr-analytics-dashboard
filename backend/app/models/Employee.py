from datetime import date, timedelta

from app.constants import DEPARTMENTS, LOCATIONS
from app.db import getDb
from app.schemas.domain.EmployeeDomain import EmployeeDomain


def activeAsOfQuery(asOfDate, department=None, location=None):
    asOfStr = asOfDate.isoformat()
    query = {
        "hire_date": {"$lte": asOfStr},
        "$or": [
            {"termination_date": None},
            {"termination_date": {"$gt": asOfStr}},
        ],
    }
    if department:
        query["department"] = department
    if location:
        query["location"] = location
    return query


def terminationQuery(startDate, endDate, department=None, location=None):
    query = {
        "termination_date": {
            "$gte": startDate.isoformat(),
            "$lte": endDate.isoformat(),
        },
        "status": "terminated",
    }
    if department:
        query["department"] = department
    if location:
        query["location"] = location
    return query


class Employee:
    @staticmethod
    def countActiveAsOf(filterDomain, asOfDate):
        query = activeAsOfQuery(
            asOfDate,
            filterDomain.get("department"),
            filterDomain.get("location"),
        )
        return getDb().employees.count_documents(query)

    @staticmethod
    def countActiveGroupedBy(filterDomain, asOfDate, fieldName):
        matchStage = activeAsOfQuery(
            asOfDate,
            filterDomain.get("department"),
            filterDomain.get("location"),
        )
        pipeline = [
            {"$match": matchStage},
            {"$group": {"_id": f"${fieldName}", "count": {"$sum": 1}}},
            {"$sort": {"count": -1}},
        ]
        results = getDb().employees.aggregate(pipeline)
        keyName = "department" if fieldName == "department" else "location"
        return [
            {keyName: row["_id"], "count": row["count"]}
            for row in results
            if row["_id"] is not None
        ]

    @staticmethod
    def findActiveAsOf(filterDomain, asOfDate):
        query = activeAsOfQuery(
            asOfDate,
            filterDomain.get("department"),
            filterDomain.get("location"),
        )
        docs = list(getDb().employees.find(query))
        return EmployeeDomain(many=True).load(docs)

    @staticmethod
    def findTerminationsInPeriod(filterDomain, startDate, endDate):
        query = terminationQuery(
            startDate,
            endDate,
            filterDomain.get("department"),
            filterDomain.get("location"),
        )
        docs = list(getDb().employees.find(query))
        return EmployeeDomain(many=True).load(docs)

    @staticmethod
    def getDistinctDepartments():
        departments = getDb().employees.distinct("department")
        return sorted(departments) if departments else sorted(DEPARTMENTS)

    @staticmethod
    def getDistinctLocations():
        locations = getDb().employees.distinct("location")
        return sorted(locations) if locations else sorted(LOCATIONS)


def monthEndDates(startDate, endDate):
    current = date(startDate.year, startDate.month, 1)
    while current <= endDate:
        if current.month == 12:
            nextMonth = date(current.year + 1, 1, 1)
        else:
            nextMonth = date(current.year, current.month + 1, 1)
        monthEnd = nextMonth - timedelta(days=1)
        if monthEnd > endDate:
            monthEnd = endDate
        yield current.strftime("%Y-%m"), monthEnd
        current = nextMonth


def isSameCalendarMonth(startDate, endDate):
    return startDate.year == endDate.year and startDate.month == endDate.month
