import React, { useEffect, useState } from "react";

import axios from "axios";
import Card from "./components/Card";
const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(0);

  let GetUserData = async () => {
    let response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=12`
    );
    setUserData(response.data);
  };

  useEffect(() => {
    GetUserData();
  }, [index]);

  let userResponse = (
    <h3 className="text-gray-300 text-lg absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      Loading...
    </h3>
  );

  if (userData.length > 0) {
    userResponse = userData.map((elem, idx) => {
      return (
        <div key={idx}>
          <Card elem={elem} />
        </div>
      );
    });
  }

  return (
    <div className="bg-black h-screen w-full overflow-auto p-4 text-white">
      <div className="flex h-[80%] flex-wrap gap-5 p-4">{userResponse}</div>

      <div className="flex justify-center items-center p-4 gap-5">
        <button
          style={{ opacity: index == 1 ? 0.5 : 1 }}
          className="bg-amber-400 text-black text-sm px-4 py-2 font-semibold rounded cursor-pointer active:scale-96"
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
              setUserData([]);
            }
          }}
        >
          Prev
        </button>
        <h3>page {index}</h3>
        <button
          className="bg-amber-400 text-black text-sm px-4 py-2 font-semibold rounded cursor-pointer active:scale-96"
          onClick={() => {
            setIndex(index + 1);
            setUserData([]);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
