from flask import Blueprint, jsonify, request

from app.schemas.domain.FilterDomain import FilterDomain
from app.schemas.requests.FilterRequestSchema import FilterRequestSchema
from app.schemas.responses.OverviewResponseSchema import OverviewResponseSchema
from app.services.OverviewService import OverviewService

overviewBlueprint = Blueprint("overview", __name__)


@overviewBlueprint.route("/overview", methods=["GET"])
def overview():
    filterData = FilterRequestSchema().load(request.args)
    filterDomain = FilterDomain().load(filterData)
    result = OverviewService.getMetrics(filterDomain)
    return jsonify(OverviewResponseSchema().dump(result))
