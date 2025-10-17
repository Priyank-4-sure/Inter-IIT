import json
import random


with open("D:/Web projects/Post/frontend/src/data/comments.json", "r") as f:
    comments = json.load(f)

article_ids = [
  "90b3f5a1-d3e7-4c34-a9b1-2a6e4a3f7e1b",
  "1d14cb7e-097d-4a64-b75f-a5f3148c3e9d",
  "3f426d97-79cd-4c05-9108-9c3e12dafe6e",
  "f9fb5e9b-b2d9-4d71-8f0a-7c6fbb4267e4",
  "c17a1be2-62ca-45d3-9ff8-83bb8667e902"
]

# Recursive function to assign article_id to replies
def assign_article_id_replies(comment_id, article_id, comments):
    for comment in comments:
        if comment.get("parent_id") == comment_id:
            comment["article_id"] = article_id
            assign_article_id_replies(comment["id"], article_id, comments)

# Assign article_id to top-level comments and their replies
for comment in comments:
    if comment.get("parent_id") is None:
        article_id = random.choice(article_ids)
        comment["article_id"] = article_id
        assign_article_id_replies(comment["id"], article_id, comments)

# Write updated comments with article_id to new file
with open("ncomments.json", "w") as f:
    json.dump(comments, f, indent=4)

print("Done: assigned and wrote article_id to all comments and replies.")
