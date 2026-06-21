from flask import Blueprint, jsonify, request

from app.schemas.domain.FilterDomain import FilterDomain
from app.schemas.requests.AttritionRequestSchema import AttritionRequestSchema
from app.schemas.responses.AttritionResponseSchema import AttritionResponseSchema
from app.services.AttritionService import AttritionService

attritionBlueprint = Blueprint("attrition", __name__)


@attritionBlueprint.route("/attrition", methods=["GET"])
def attrition():
    filterData = AttritionRequestSchema().load(request.args)
    filterDomain = FilterDomain().load(filterData)
    result = AttritionService.getMetrics(filterDomain)
    return jsonify(AttritionResponseSchema().dump(result))
