from collections import Counter

from app.models.Employee import Employee


class DiversityService:
    @staticmethod
    def getMetrics(filterDomain):
        asOfDate = filterDomain["end"]
        employees = Employee.findActiveAsOf(filterDomain, asOfDate)
        overall = [emp for emp in employees]
        leadership = [emp for emp in employees if emp.get("isLeadership")]

        return {
            "gender_overall": DiversityService._buildBreakdown(overall, "gender"),
            "gender_leadership": DiversityService._buildBreakdown(
                leadership, "gender"
            ),
            "ethnicity_overall": DiversityService._buildBreakdown(
                overall, "ethnicity"
            ),
            "ethnicity_leadership": DiversityService._buildBreakdown(
                leadership, "ethnicity"
            ),
        }

    @staticmethod
    def _buildBreakdown(employees, fieldName):
        if not employees:
            return []

        counts = Counter(emp.get(fieldName, "Unknown") for emp in employees)
        total = len(employees)
        breakdown = []
        for group, count in counts.most_common():
            breakdown.append(
                {
                    "group": group,
                    "count": count,
                    "pct": round((count / total) * 100, 1),
                }
            )
        return breakdown
