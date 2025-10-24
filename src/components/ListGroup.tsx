function ListGroup() {
  let items = ["San Isidro", "Burgos", "San Jose"];
  items = [];

  const message = items.length === 0 ? <p>No items found</p> : null;
  return (
    <>
      <h1> List of Baranggay</h1>
      {message}
      <ul className="list-group">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
