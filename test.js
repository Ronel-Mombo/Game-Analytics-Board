const games = [
    {
        title: "Minecraft",
        genre: "Sandbox",
        rating: 9.0,
        releaseYear: 2011
    },
    {
        title: "The Witcher 3",
        genre: "RPG",
        rating: 9.5,
        releaseYear: 2015
    },
    {
        title: "FIFA 23",
        genre: "Sports",
        rating: 8.0,
        releaseYear: 2022
    },
    {
        title: "Elden Ring",
        genre: "RPG",
        rating: 9.4,
        releaseYear: 2022
    }
];

function getAverageRating(){
    const ratings = games.map(game => game.rating)
    const average_ratings = ratings.length / games.length
    return average_ratings
}

getAverageRating();