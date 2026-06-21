from flask import Blueprint, jsonify

from app.models.Employee import Employee
from app.schemas.responses.FiltersResponseSchema import FiltersResponseSchema

filtersBlueprint = Blueprint("filters", __name__)


@filtersBlueprint.route("/filters", methods=["GET"])
def filters():
    result = {
        "departments": Employee.getDistinctDepartments(),
        "locations": Employee.getDistinctLocations(),
    }
    return jsonify(FiltersResponseSchema().dump(result))
