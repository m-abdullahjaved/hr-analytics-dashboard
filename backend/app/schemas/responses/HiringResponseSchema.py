from marshmallow import Schema, fields


class HiringDepartmentSchema(Schema):
    department = fields.Str()
    avg_days = fields.Float()
    count = fields.Int()


class HiringTrendSchema(Schema):
    month = fields.Str()
    avg_days = fields.Float()


class HiringResponseSchema(Schema):
    avg_time_to_hire = fields.Float(allow_none=True)
    open_reqs = fields.Int()
    by_department = fields.List(fields.Nested(HiringDepartmentSchema))
    trend = fields.List(fields.Nested(HiringTrendSchema))
