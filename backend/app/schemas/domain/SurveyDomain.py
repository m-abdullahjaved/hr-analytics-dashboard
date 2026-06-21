from marshmallow import EXCLUDE, Schema, fields


class SurveyDomain(Schema):
    class Meta:
        unknown = EXCLUDE

    surveyDate = fields.Date(data_key="survey_date")
    department = fields.Str()
    enpsScore = fields.Int(data_key="enps_score")
    engagement = fields.Int()
    respondentCount = fields.Int(data_key="respondent_count")
