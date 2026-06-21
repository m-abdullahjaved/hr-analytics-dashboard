from flask import Flask, jsonify
from flask_cors import CORS
from marshmallow import ValidationError

from app.config import Config
from app.controllers.AttritionController import attritionBlueprint
from app.controllers.DiversityController import diversityBlueprint
from app.controllers.FiltersController import filtersBlueprint
from app.controllers.HealthController import healthBlueprint
from app.controllers.HeadcountController import headcountBlueprint
from app.controllers.HiringController import hiringBlueprint
from app.controllers.OverviewController import overviewBlueprint
from app.controllers.SatisfactionController import satisfactionBlueprint


def createApp():
    app = Flask(__name__)
    app.config.from_object(Config)

    CORS(app, origins=Config.corsOrigins)

    app.register_blueprint(healthBlueprint, url_prefix="/api")
    app.register_blueprint(overviewBlueprint, url_prefix="/api")
    app.register_blueprint(headcountBlueprint, url_prefix="/api")
    app.register_blueprint(attritionBlueprint, url_prefix="/api")
    app.register_blueprint(hiringBlueprint, url_prefix="/api")
    app.register_blueprint(diversityBlueprint, url_prefix="/api")
    app.register_blueprint(satisfactionBlueprint, url_prefix="/api")
    app.register_blueprint(filtersBlueprint, url_prefix="/api")

    @app.errorhandler(ValidationError)
    def handleValidationError(err):
        return jsonify({"errors": err.messages}), 400

    return app
