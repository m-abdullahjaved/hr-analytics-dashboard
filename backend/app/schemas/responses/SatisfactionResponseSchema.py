from marshmallow import Schema, fields


class EnpsTrendSchema(Schema):
    month = fields.Str()
    enps = fields.Float()


class EngagementTrendSchema(Schema):
    month = fields.Str()
    score = fields.Float()


class SatisfactionDepartmentSchema(Schema):
    department = fields.Str()
    enps = fields.Float()
    engagement_avg = fields.Float()


class SatisfactionResponseSchema(Schema):
    enps = fields.Float()
    engagement_avg = fields.Float()
    enps_trend = fields.List(fields.Nested(EnpsTrendSchema))
    engagement_trend = fields.List(fields.Nested(EngagementTrendSchema))
    by_department = fields.List(fields.Nested(SatisfactionDepartmentSchema))
