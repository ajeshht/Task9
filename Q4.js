//Q4.
function firstCommenter(comments){
    const count ={}

    for(let user of comments){
        count[user] = (count[user]||0)+1;

    }

    for(let user of comments){
        if(count[user]==1){
            return console.log(user);
        }
    }
    return console.log("no unique commentor")
}

const comments1 = ['nisha', 'arjun', 'nisha', 'vicky', 'arjun', 'meera']
firstCommenter(comments1)
const comments2 = ['alex', 'alex','sam', 'sam' ]
firstCommenter(comments2)

