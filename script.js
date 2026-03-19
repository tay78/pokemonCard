// 1. Start the fetch
fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
  // 2. Unpack the "shipping crate" into readable JSON
  .then((response) => response.json())

  // 3. Use the data
  .then((data) => {
    let imageUrl = data.sprites.back_shiny_female;
    document.body.innerHTML = `<img src="${imageUrl}" alt="Pikachu">`;
        let imageUrlFront = data.sprites.front_shiny_female;
    document.body.innerHTML = `<img src="${imageUrlFront}" alt="Pikachu">`;
        let name = data.species.name;
    console.log(name);
    let hp = data.stats.effort;
        console.log(hp);

  })

  // 4. Handle errors (like if the internet is down)
  .catch((error) => {
    console.error("Something went wrong!", error);
  });
