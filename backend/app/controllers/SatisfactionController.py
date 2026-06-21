from flask import Blueprint, jsonify, request

from app.schemas.domain.FilterDomain import FilterDomain
from app.schemas.requests.SatisfactionRequestSchema import SatisfactionRequestSchema
from app.schemas.responses.SatisfactionResponseSchema import SatisfactionResponseSchema
from app.services.SatisfactionService import SatisfactionService

satisfactionBlueprint = Blueprint("satisfaction", __name__)


@satisfactionBlueprint.route("/satisfaction", methods=["GET"])
def satisfaction():
    filterData = SatisfactionRequestSchema().load(request.args)
    filterDomain = FilterDomain().load(filterData)
    result = SatisfactionService.getMetrics(filterDomain)
    return jsonify(SatisfactionResponseSchema().dump(result))
