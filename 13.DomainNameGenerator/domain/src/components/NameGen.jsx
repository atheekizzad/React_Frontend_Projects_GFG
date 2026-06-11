import React, { useEffect, useState } from "react";
import startupNameGenerator from "@rstacruz/startup-name-generator";
import SearchBox from "./SearchBox";
import NameCard from "./NameCard";
import "./NameGen.css";
import Header from "./Header";
import Toast from "./Toast";
import FavouritesShow from "./FavouritesShow";
import Theme from "./Theme";

function NameGen() {
  const [name, setName] = useState("");
  const [genname, setGenName] = useState([]);
  const [error, setError] = useState("");
  const [headerposition, setheaderposition] = useState(true);
  const [favouites, setFavourited] = useState([]);
  const [dark, setDark] = useState(false);

  const Naming = () => {
    try {
      if (!name.trim() || name === "") {
        setGenName([]);
        return;
      } else {
        const nameGen = startupNameGenerator(name);
        setGenName(nameGen);
        setError("");
        setheaderposition(false);
      }
    } catch (e) {
      setError("An error occurred while generating the name.");
    }
  };
  useEffect(() => {
    Naming();
  }, [name]);

  return (
    <div className={dark ? "dark-mode" : "light-mode"}>
      <div className="name-gen-container">
        <Header
          header="here name it"
          position={headerposition}
          className={headerposition ? "" : "header-up"}
        ></Header>
        <Theme dark={dark} setDark={setDark}></Theme>
        <FavouritesShow favouites={favouites}></FavouritesShow>
        <SearchBox addname={setName} gen={Naming}></SearchBox>
        <div className="name-card-container">
          {genname.length === 0 ? (
            <p></p>
          ) : (
            genname.map((gen, index) => {
              return (
                <NameCard
                  key={index}
                  content={gen}
                  setFavourited={setFavourited}
                  favourite={favouites}
                ></NameCard>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default NameGen;
