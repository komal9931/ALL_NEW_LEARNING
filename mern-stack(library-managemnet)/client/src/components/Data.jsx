import React, { useEffect, useState } from "react";
import Card from "./Card";

const Data = () => {
  const [value, setValue] = useState([]);

  const dataFetch = async () => {
    const res = await fetch("http://127.0.0.1:7777/api/library");
    const data = await res.json();
    console.log(data);
    setValue(data.book);
  };
  useEffect(() => {
    dataFetch();
  }, []);
  return (
    <>
      <div className="container">
        <div className="row">
          {value.map((item) => {
            console.log(item);
            return (
              <div className="col" key={item._id}>
                <Card product={item} />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Data;
