function Home({ addToCart }) {

  const popularItems = [

    {
      id: 1,
      name: "Rice Bag",
      price: 1200,
      image:
        "https://png.pngtree.com/png-clipart/20241102/original/pngtree-a-sack-of-rice-png-image_16619792.png",
    },

    {
      id: 2,
      name: "Milk",
      price: 30,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS00OCDSKYgKOYdEdWEGCooM28SbDmFfmS4mg&s",
    },

    {
      id: 3,
      name: "Apples",
      price: 150,
      image:
        "https://hips.hearstapps.com/hmg-prod/images/apples-at-farmers-market-royalty-free-image-1627321463.jpg?crop=0.796xw:1.00xh;0.103xw,0&resize=640:*",
    },

  ];

  return (

    <div className="container mt-5">

      <h1 className="text-center mb-5">
        Popular Grocery Items
      </h1>

      <div className="row">

        {popularItems.map((item) => (

          <div className="col-md-4 mb-4" key={item.id}>

            <div className="card h-100 shadow">

              <img
                src={item.image}
                className="card-img-top"
                alt={item.name}
                style={{
                  height: "250px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body text-center">

                <h4>{item.name}</h4>

                <p className="fw-bold text-success">
                  ₹{item.price}
                </p>

                <button
                  className="btn btn-success"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Home;