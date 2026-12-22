const Students=[
    {name:"ahmed",
    age:25,
    brithdate:"2001-01-01"
},
{name:"yahye",
    age:25,
    brithdate:"2001-01-01"
},
{name:"mohamed",
    age:25,
    brithdate:"2001-01-01"
}
]

for ( let student of Students){

    for (let key in  student){

        console.log(key+":"+student[key])
    }
}