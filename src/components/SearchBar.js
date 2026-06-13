import { useState } from "react";

function SearchBar({
  orders,
  setFilteredOrders,
}) {
  const [search, setSearch] =
    useState("");

  const handleSearch = (e) => {
    const value =
      e.target.value;

    setSearch(value);

    const filtered =
      orders.filter((order) =>
        order.id
          .toLowerCase()
          .includes(
            value.toLowerCase()
          )
      );

    setFilteredOrders(filtered);
  };

  return (
    <input
      type="text"
      placeholder="Search Order ID"
      value={search}
      onChange={handleSearch}
    />
  );
}

export default SearchBar;