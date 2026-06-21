from marshmallow import Schema, fields


class FilterDomain(Schema):
    start = fields.Field(required=True)
    end = fields.Field(required=True)
    department = fields.Str(allow_none=True)
    location = fields.Str(allow_none=True)
