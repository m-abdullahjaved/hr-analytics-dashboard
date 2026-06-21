from marshmallow import Schema, fields


class OverviewResponseSchema(Schema):
    headcount = fields.Int()
    attrition_rate = fields.Float()
    avg_time_to_hire = fields.Float(allow_none=True)
    latest_enps = fields.Float()
