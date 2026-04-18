# import os
# import pickle
# from flask import Flask, jsonify
# from flask_cors import CORS

# app = Flask(__name__)
# CORS(app)

# BASE_DIR = os.path.dirname(os.path.abspath(__file__))
# file_path = os.path.join(BASE_DIR, 'popular.pkl')


# popular_df = pickle.load(open(file_path, 'rb'))

# @app.route('/topbooks')
# def topbooks():
#     return jsonify(popular_df.to_dict(orient='records'))

# if __name__ == '__main__':
#     app.run(debug=True)


from flask import Flask, jsonify, request
import pickle
import os
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
file_path = os.path.join(BASE_DIR, 'popular.pkl')
file_path2 = os.path.join(BASE_DIR, 'pt.pkl')
file_path3 = os.path.join(BASE_DIR, 'books.pkl')
file_path4 = os.path.join(BASE_DIR, 'similarity_scores.pkl')

popular_df = pickle.load(open(file_path, 'rb'))
pt_df = pickle.load(open(file_path2, 'rb'))
books_df = pickle.load(open(file_path3, 'rb'))
similarity_scores = pickle.load(open(file_path4, 'rb'))

@app.route('/topbooks')
def topbooks():
    return jsonify(popular_df.to_dict(orient='records'))

@app.route('/search')
def search():
    query = request.args.get('q', '').strip()

    filtered = books_df[
        books_df['Book-Title']
        .str.contains(query, case=False, na=False, regex=False)
    ]

    # remove duplicates (important)
    filtered = filtered.drop_duplicates('Book-Title')
    filtered = filtered.head(20)
    return jsonify(filtered.to_dict(orient='records'))

@app.route('/recommend')
def recommend():
    book_name = request.args.get('book')

    # find closest match
    matches = pt_df.index[pt_df.index.str.contains(book_name, case=False, na=False)]

    if len(matches) == 0:
        return jsonify([])

    book_name = matches[0]

    index = pt_df.index.get_loc(book_name)

    similar_items = sorted(
        list(enumerate(similarity_scores[index])),
        key=lambda x: x[1],
        reverse=True
    )[1:6]

    data = []
    for i in similar_items:
        temp_df = books_df[books_df['Book-Title'] == pt_df.index[i[0]]]
        temp_df = temp_df.drop_duplicates('Book-Title')

        data.append({
            "Book-Title": temp_df['Book-Title'].values[0],
            "Book-Author": temp_df['Book-Author'].values[0],
            "Image-URL-M": temp_df['Image-URL-M'].values[0]
        })

    return jsonify(data)

if __name__ == '__main__':
    app.run()