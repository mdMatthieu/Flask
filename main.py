from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('Index.html')

@app.route('/Play')
def play():
    return render_template('Play.html')

@app.route('/Rules')
def rules():
    return render_template('Rules.html')

@app.route('/Connexion')
def conn():
    return render_template('Connexion.html')

@app.route('/CreateCompte')
def crea():
    return render_template('CreaCompte.html')

if __name__ == '__main__':
    app.run()