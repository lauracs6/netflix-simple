import React from "react";
import "./App.css";
import Banner from "./Components/Banner/Banner";
import Navbar from "./Components/Navbar/Navbar";
import RowPost from "./Components/RowPost/RowPost";
import {
  trending,
  originals,
  action,
  horror,
  comedy,
  romance,
  documentaries,
} from "./Constants/Constants";

export default function App() {
  return (
    <div className="App">
      <Navbar />
      <Banner />

      <RowPost title="Netflix Originals" url={originals} />
      <RowPost title="Trending Now" url={trending} />
      <RowPost title="Action Movies" url={action} />
      <RowPost title="Horror Movies" url={horror} />
      <RowPost title="Comedy Movies" url={comedy} />
      <RowPost title="Romance Movies" url={romance} />
      <RowPost title="Documentaries" url={documentaries} />
    </div>
  );
}
