from flask import Blueprint, jsonify, request

from app.schemas.domain.FilterDomain import FilterDomain
from app.schemas.requests.HeadcountRequestSchema import HeadcountRequestSchema
from app.schemas.responses.HeadcountResponseSchema import HeadcountResponseSchema
from app.services.HeadcountService import HeadcountService

headcountBlueprint = Blueprint("headcount", __name__)


@headcountBlueprint.route("/headcount", methods=["GET"])
def headcount():
    filterData = HeadcountRequestSchema().load(request.args)
    filterDomain = FilterDomain().load(filterData)
    result = HeadcountService.getMetrics(filterDomain)
    return jsonify(HeadcountResponseSchema().dump(result))
