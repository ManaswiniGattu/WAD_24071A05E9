function Catalogue({ addToCart }) {

  const groceries = [

    {
      id: 4,
      category: "Fruits",
      name: "Banana",
      price: 60,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN5gitmWXsNGfKcXO48zZIUfvxoU-DnFT0Ag&s",
    },

    {
      id: 5,
      category: "Vegetables",
      name: "Tomato",
      price: 40,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp2-wGkyyHymPzZyVJp0RCrZoq8CWR0dsAlg&s",
    },

    {
      id: 6,
      category: "Dals",
      name: "Toor Dal",
      price: 120,
      image:
        "https://media.istockphoto.com/id/608002908/photo/toor-dal-skinned-and-split-pigeon-pea.jpg?s=612x612&w=0&k=20&c=jGCfmdkFJvJ7GwZWosJJ8vF8Jv1aNRpwB38HG7ZKsjg=",
    },

    {
      id: 7,
      category: "Dairy",
      name: "Milk",
      price: 30,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS00OCDSKYgKOYdEdWEGCooM28SbDmFfmS4mg&s",
    },

  ];

  return (

    <div className="container mt-5">

      <h2 className="text-center mb-5">
        Grocery Catalogue
      </h2>

      <div className="row">

        {groceries.map((item) => (

          <div className="col-md-3 mb-4" key={item.id}>

            <div className="card h-100 shadow">

              <img
                src={item.image}
                className="card-img-top"
                alt={item.name}
                style={{
                  height: "220px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body text-center">

                <h5 className="text-success">
                  {item.category}
                </h5>

                <h4>{item.name}</h4>

                <p className="fw-bold">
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

export default Catalogue;