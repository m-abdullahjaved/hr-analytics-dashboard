from marshmallow import EXCLUDE, Schema, fields


class EmployeeDomain(Schema):
    class Meta:
        unknown = EXCLUDE

    employeeId = fields.Str(data_key="employee_id")
    department = fields.Str()
    role = fields.Str()
    level = fields.Str()
    isLeadership = fields.Bool(data_key="is_leadership")
    gender = fields.Str()
    ethnicity = fields.Str()
    ageBand = fields.Str(data_key="age_band")
    location = fields.Str()
    employmentType = fields.Str(data_key="employment_type")
    hireDate = fields.Date(data_key="hire_date")
    terminationDate = fields.Date(data_key="termination_date", allow_none=True)
    terminationReason = fields.Str(data_key="termination_reason", allow_none=True)
    status = fields.Str()
