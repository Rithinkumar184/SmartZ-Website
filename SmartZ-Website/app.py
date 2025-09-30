from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

@app.route("/")
def index():
    submitted = request.args.get('submitted')
    return render_template("index.html", submitted=submitted)

if __name__ == "__main__":
    app.run(debug=True)
