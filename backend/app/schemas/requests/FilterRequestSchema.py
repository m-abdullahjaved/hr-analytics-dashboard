from datetime import date, timedelta

from marshmallow import Schema, ValidationError, fields, post_load, pre_load, validate, validates_schema

from app.constants import DEPARTMENTS, LOCATIONS


class FilterRequestSchema(Schema):
    start = fields.Date(required=False, allow_none=True)
    end = fields.Date(required=False, allow_none=True)
    department = fields.Str(
        required=False,
        allow_none=True,
        validate=validate.OneOf(DEPARTMENTS),
    )
    location = fields.Str(
        required=False,
        allow_none=True,
        validate=validate.OneOf(LOCATIONS),
    )

    @pre_load
    def blankStringsToNone(self, data, **kwargs):
        cleaned = {}
        for key, value in data.items():
            cleaned[key] = None if value == "" else value
        return cleaned

    @validates_schema
    def validateDateRange(self, data, **kwargs):
        start = data.get("start")
        end = data.get("end")
        if start and end and end < start:
            raise ValidationError("end must be on or after start", "end")

    @post_load
    def applyDefaults(self, data, **kwargs):
        if not data.get("end"):
            data["end"] = date.today()
        if not data.get("start"):
            end = data["end"]
            try:
                data["start"] = end.replace(year=end.year - 1)
            except ValueError:
                data["start"] = end - timedelta(days=365)
        return data
