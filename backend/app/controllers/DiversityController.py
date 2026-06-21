from flask import Blueprint, jsonify, request

from app.schemas.domain.FilterDomain import FilterDomain
from app.schemas.requests.DiversityRequestSchema import DiversityRequestSchema
from app.schemas.responses.DiversityResponseSchema import DiversityResponseSchema
from app.services.DiversityService import DiversityService

diversityBlueprint = Blueprint("diversity", __name__)


@diversityBlueprint.route("/diversity", methods=["GET"])
def diversity():
    filterData = DiversityRequestSchema().load(request.args)
    filterDomain = FilterDomain().load(filterData)
    result = DiversityService.getMetrics(filterDomain)
    return jsonify(DiversityResponseSchema().dump(result))
