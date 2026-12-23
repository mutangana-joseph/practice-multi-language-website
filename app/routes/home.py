from flask import render_template, Blueprint
home_bp = Blueprint("/","__name__")

@home_bp.route("/")
@home_bp.route("/home/")
def home():
  
    return render_template("index.html")
   

    