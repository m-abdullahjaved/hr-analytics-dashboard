from marshmallow import Schema, fields


class DiversityGroupSchema(Schema):
    group = fields.Str()
    count = fields.Int()
    pct = fields.Float()


class DiversityResponseSchema(Schema):
    gender_overall = fields.List(fields.Nested(DiversityGroupSchema))
    gender_leadership = fields.List(fields.Nested(DiversityGroupSchema))
    ethnicity_overall = fields.List(fields.Nested(DiversityGroupSchema))
    ethnicity_leadership = fields.List(fields.Nested(DiversityGroupSchema))
