"""
Generates synthetic HR analytics data and inserts it into MongoDB.
Idempotent: drops existing collections before inserting.
"""

import random
from datetime import date, timedelta

from app.db import getDb

RANDOM_SEED = 42

DEPARTMENTS = [
    "Engineering",
    "Sales",
    "Marketing",
    "Product",
    "HR",
    "Finance",
    "Support",
    "Operations",
]

LEVELS = ["IC1", "IC2", "IC3", "IC4", "Manager", "Director", "VP", "Exec"]
LEADERSHIP_LEVELS = {"Manager", "Director", "VP", "Exec"}

GENDERS = ["Male", "Female", "Non-binary", "Undisclosed"]
ETHNICITIES = [
    "White",
    "Black",
    "Asian",
    "Hispanic",
    "Middle Eastern",
    "Mixed",
    "Undisclosed",
]
AGE_BANDS = ["20-29", "30-39", "40-49", "50-59", "60+"]
LOCATIONS = ["London", "Karachi", "NYC", "Berlin", "Remote"]
EMPLOYMENT_TYPES = ["Full-time", "Part-time", "Contract"]

VOLUNTARY_REASONS = ["Voluntary - resigned", "Voluntary - relocation"]
INVOLUNTARY_REASONS = ["Involuntary - performance", "Involuntary - layoff"]

ROLES_BY_DEPARTMENT = {
    "Engineering": [
        "Software Engineer",
        "Senior Software Engineer",
        "Staff Engineer",
        "Engineering Manager",
        "Director of Engineering",
    ],
    "Sales": [
        "Account Executive",
        "Senior Account Executive",
        "Sales Manager",
        "Director of Sales",
        "VP Sales",
    ],
    "Marketing": [
        "Marketing Specialist",
        "Content Marketer",
        "Marketing Manager",
        "Director of Marketing",
    ],
    "Product": [
        "Product Analyst",
        "Product Manager",
        "Senior Product Manager",
        "Director of Product",
    ],
    "HR": [
        "HR Coordinator",
        "HR Business Partner",
        "HR Manager",
        "Director of HR",
    ],
    "Finance": [
        "Financial Analyst",
        "Senior Financial Analyst",
        "Finance Manager",
        "Director of Finance",
    ],
    "Support": [
        "Support Specialist",
        "Senior Support Specialist",
        "Support Manager",
        "Director of Support",
    ],
    "Operations": [
        "Operations Analyst",
        "Operations Manager",
        "Director of Operations",
        "VP Operations",
    ],
}

HIRE_TIME_BY_DEPARTMENT = {
    "Engineering": (35, 90),
    "Sales": (10, 45),
    "Marketing": (20, 60),
    "Product": (25, 70),
    "HR": (20, 55),
    "Finance": (25, 65),
    "Support": (15, 50),
    "Operations": (20, 60),
}


def addDays(baseDate, days):
    return baseDate + timedelta(days=days)


def randomDateBetween(start, end):
    delta = (end - start).days
    if delta <= 0:
        return start
    return start + timedelta(days=random.randint(0, delta))


def levelForRoleIndex(roleIndex):
    if roleIndex <= 1:
        return random.choice(["IC1", "IC2", "IC3"])
    if roleIndex == 2:
        return random.choice(["IC3", "IC4", "Manager"])
    if roleIndex == 3:
        return random.choice(["Manager", "Director"])
    return random.choice(["Director", "VP", "Exec"])


def pickGender(isLeadership):
    if isLeadership:
        return random.choices(
            GENDERS,
            weights=[55, 35, 3, 7],
            k=1,
        )[0]
    return random.choices(
        GENDERS,
        weights=[48, 42, 5, 5],
        k=1,
    )[0]


def pickEthnicity(isLeadership):
    if isLeadership:
        return random.choices(
            ETHNICITIES,
            weights=[70, 8, 10, 5, 3, 2, 2],
            k=1,
        )[0]
    return random.choices(
        ETHNICITIES,
        weights=[40, 15, 22, 12, 4, 4, 3],
        k=1,
    )[0]


def generateEmployees(today):
    employees = []
    employeeCount = 600
    terminationRate = random.uniform(0.12, 0.18)
    terminationCount = int(employeeCount * terminationRate)
    hireStart = addDays(today, -6 * 365)

    for index in range(employeeCount):
        department = random.choice(DEPARTMENTS)
        roles = ROLES_BY_DEPARTMENT[department]
        roleIndex = random.randint(0, len(roles) - 1)
        role = roles[roleIndex]
        level = levelForRoleIndex(roleIndex)
        isLeadership = level in LEADERSHIP_LEVELS
        hireDate = randomDateBetween(hireStart, addDays(today, -30))

        isTerminated = index < terminationCount
        terminationDate = None
        terminationReason = None
        status = "active"

        if isTerminated:
            minTermDate = max(hireDate, addDays(today, -5 * 365))
            recentWeight = random.random()
            if recentWeight < 0.5:
                minTermDate = max(minTermDate, addDays(today, -2 * 365))
            terminationDate = randomDateBetween(minTermDate, addDays(today, -1))
            isVoluntary = random.random() < 0.7
            terminationReason = random.choice(
                VOLUNTARY_REASONS if isVoluntary else INVOLUNTARY_REASONS
            )
            status = "terminated"

        employees.append(
            {
                "employee_id": f"E{index + 1:05d}",
                "department": department,
                "role": role,
                "level": level,
                "is_leadership": isLeadership,
                "gender": pickGender(isLeadership),
                "ethnicity": pickEthnicity(isLeadership),
                "age_band": random.choice(AGE_BANDS),
                "location": random.choice(LOCATIONS),
                "employment_type": random.choices(
                    EMPLOYMENT_TYPES,
                    weights=[85, 10, 5],
                    k=1,
                )[0],
                "hire_date": hireDate.isoformat(),
                "termination_date": terminationDate.isoformat() if terminationDate else None,
                "termination_reason": terminationReason,
                "status": status,
            }
        )

    return employees


def generateRequisitions(today):
    requisitions = []
    reqCount = 250
    reqStart = addDays(today, -3 * 365)

    for index in range(reqCount):
        department = random.choice(DEPARTMENTS)
        roles = ROLES_BY_DEPARTMENT[department]
        role = random.choice(roles)
        postedDate = randomDateBetween(reqStart, addDays(today, -14))
        isFilled = random.random() < 0.85
        filledDate = None
        timeToHireDays = None

        if isFilled:
            minDays, maxDays = HIRE_TIME_BY_DEPARTMENT[department]
            timeToHireDays = random.randint(minDays, maxDays)
            filledDate = addDays(postedDate, timeToHireDays)
            if filledDate > today:
                filledDate = addDays(today, -random.randint(1, 7))
                timeToHireDays = (filledDate - postedDate).days

        requisitions.append(
            {
                "req_id": f"REQ{index + 1:04d}",
                "role": role,
                "department": department,
                "posted_date": postedDate.isoformat(),
                "filled_date": filledDate.isoformat() if filledDate else None,
                "time_to_hire_days": timeToHireDays,
            }
        )

    return requisitions


def generateSurveys(today):
    surveys = []
    baseEnps = 42
    baseEngagement = 3.8

    for monthOffset in range(24):
        monthStart = date(today.year, today.month, 1)
        monthStart = addDays(monthStart, -30 * monthOffset)
        monthStart = date(monthStart.year, monthStart.month, 1)

        seasonalBump = 3 * ((monthStart.month % 6) - 2.5) / 2.5
        drift = monthOffset * 0.15
        respondentCount = random.randint(50, 150)

        for _ in range(respondentCount):
            department = random.choice(DEPARTMENTS)
            enpsScore = int(
                round(
                    random.gauss(baseEnps + seasonalBump - drift, 12)
                )
            )
            enpsScore = max(0, min(10, enpsScore))
            engagement = round(
                random.gauss(baseEngagement + seasonalBump / 10 - drift / 20, 0.6),
                1,
            )
            engagement = max(1, min(5, engagement))
            engagement = int(round(engagement))

            surveys.append(
                {
                    "survey_date": monthStart.isoformat(),
                    "department": department,
                    "enps_score": enpsScore,
                    "engagement": engagement,
                    "respondent_count": 1,
                }
            )

    return surveys


def seed():
    random.seed(RANDOM_SEED)
    today = date.today()
    db = getDb()

    db.employees.drop()
    db.requisitions.drop()
    db.surveys.drop()

    employees = generateEmployees(today)
    requisitions = generateRequisitions(today)
    surveys = generateSurveys(today)

    if employees:
        db.employees.insert_many(employees)
    if requisitions:
        db.requisitions.insert_many(requisitions)
    if surveys:
        db.surveys.insert_many(surveys)

    print("Seed complete:")
    print(f"  employees:    {len(employees)}")
    print(f"  requisitions: {len(requisitions)}")
    print(f"  surveys:      {len(surveys)}")


if __name__ == "__main__":
    seed()
