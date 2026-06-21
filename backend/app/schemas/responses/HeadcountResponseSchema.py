from marshmallow import Schema, fields


class HeadcountBreakdownSchema(Schema):
    department = fields.Str(required=False)
    location = fields.Str(required=False)
    count = fields.Int()


class HeadcountTrendSchema(Schema):
    month = fields.Str()
    count = fields.Int()


class HeadcountResponseSchema(Schema):
    total = fields.Int()
    by_department = fields.List(fields.Nested(HeadcountBreakdownSchema))
    by_location = fields.List(fields.Nested(HeadcountBreakdownSchema))
    trend = fields.List(fields.Nested(HeadcountTrendSchema))
