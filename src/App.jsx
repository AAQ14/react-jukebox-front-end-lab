import React from "react";
import { useState } from "react";
import TrackList from "./components/TrackList/TrackList";
import TrackForm from "./components/TrackForm/TrackForm";
import { NowPlaying } from "./components/NowPlaying/NowPlaying";

const App = () => {
  const [formIsShown, setFormIsShown] = useState(false);

  const [created, setCreated] = useState(false)

  const [trackId, setTrackId] = useState('');

  const [onPlay, setOnPlay] = useState(false)

  const addBtnClicked = () => {
    setFormIsShown(true);
  };

  return (
    <>
      <button onClick={addBtnClicked}>Add track</button>
      {formIsShown ? (
        <TrackForm setFormIsShown={setFormIsShown} trackId={trackId} created={created} setCreated={setCreated} />
      ) : onPlay ? (
        <>
        <TrackList setFormIsShown={setFormIsShown} setTrackId={setTrackId}  setCreated={setCreated} trackId={trackId} setOnPlay={setOnPlay}  />
        <NowPlaying trackId={trackId} setOnPlay={setOnPlay} nowPlaying={nowPlaying}/>
        {console.log(nowPlaying)}
        </>
      ) 
      :
       <TrackList setFormIsShown={setFormIsShown} setTrackId={setTrackId}  setCreated={setCreated} trackId={trackId} setOnPlay={setOnPlay}  />}
    </>
  );
};

export default App;
