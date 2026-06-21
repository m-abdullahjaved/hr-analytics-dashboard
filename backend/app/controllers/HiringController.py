from flask import Blueprint, jsonify, request

from app.schemas.domain.FilterDomain import FilterDomain
from app.schemas.requests.HiringRequestSchema import HiringRequestSchema
from app.schemas.responses.HiringResponseSchema import HiringResponseSchema
from app.services.HiringService import HiringService

hiringBlueprint = Blueprint("hiring", __name__)


@hiringBlueprint.route("/hiring", methods=["GET"])
def hiring():
    filterData = HiringRequestSchema().load(request.args)
    filterDomain = FilterDomain().load(filterData)
    result = HiringService.getMetrics(filterDomain)
    return jsonify(HiringResponseSchema().dump(result))
