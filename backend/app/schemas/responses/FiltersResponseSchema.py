from marshmallow import Schema, fields


class FiltersResponseSchema(Schema):
    departments = fields.List(fields.Str())
    locations = fields.List(fields.Str())
