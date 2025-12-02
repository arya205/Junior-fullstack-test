comments = [
    {
        "commentId": 1,
        "commentContent": "Hai",
        "replies": [
            {
                "commentId": 11,
                "commentContent": "Hai juga",
                "replies": [
                    {
                        "commentId": 111,
                        "commentContent": "Haai juga hai jugaa",
                        "replies": []
                    },
                    {
                        "commentId": 112,
                        "commentContent": "Haai juga hai jugaa",
                        "replies": []
                    }
                ]
            },
            {
                "commentId": 12,
                "commentContent": "Hai juga",
                "replies": [
                    {
                        "commentId": 121,
                        "commentContent": "Haai juga hai jugaa",
                        "replies": []
                    }
                ]
            }
        ]
    },
    {
        "commentId": 2,
        "commentContent": "Halooo",
        "replies": []
    }
]

def countComments(comments=comments):
    total = 0

    def count_replies(replies):
        nonlocal total
        for reply in replies:
            total += 1
            count_replies(reply['replies'])

    for comment in comments:
        total += 1
        count_replies(comment['replies'])

    print(total)
 
countComments()