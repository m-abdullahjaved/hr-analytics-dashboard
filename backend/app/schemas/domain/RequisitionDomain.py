from marshmallow import EXCLUDE, Schema, fields


class RequisitionDomain(Schema):
    class Meta:
        unknown = EXCLUDE

    reqId = fields.Str(data_key="req_id")
    role = fields.Str()
    department = fields.Str()
    postedDate = fields.Date(data_key="posted_date")
    filledDate = fields.Date(data_key="filled_date", allow_none=True)
    timeToHireDays = fields.Int(data_key="time_to_hire_days", allow_none=True)
