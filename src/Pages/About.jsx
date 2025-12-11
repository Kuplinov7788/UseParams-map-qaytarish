import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const About = () => {
  const [data, SetDate] = useState([]);

  const getProduct = async () => {
    let res = await fetch("https://dummyjson.com/products");
    let req = await res.json();
    SetDate(req.products);
  };
  console.log(data);

  useEffect(() => {
    getProduct();
  }, []);
  return (
    <div>
      <div className="flex items-center justify-center gap-[20px] flex-wrap">
        {data.map((e) => (
          <Link to={`/Product/${e.id}`}>
            <div
              className="shadow-2xl shadow-red-200 rounded-2xl w-[200px] p-5"
              key={e.id}
            >
              <img src={e.thumbnail} alt="" />
              <h1>{e.title}</h1>
              <p>{e.description.slice(0, 50)}</p>
              <p>{e.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default About;
