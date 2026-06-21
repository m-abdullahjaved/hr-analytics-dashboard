from marshmallow import Schema, fields


class AttritionDepartmentSchema(Schema):
    department = fields.Str()
    rate = fields.Float()
    voluntary = fields.Int()
    involuntary = fields.Int()


class AttritionTrendSchema(Schema):
    month = fields.Str()
    rate = fields.Float()


class AttritionResponseSchema(Schema):
    rate = fields.Float()
    voluntary = fields.Int()
    involuntary = fields.Int()
    by_department = fields.List(fields.Nested(AttritionDepartmentSchema))
    trend = fields.List(fields.Nested(AttritionTrendSchema))
