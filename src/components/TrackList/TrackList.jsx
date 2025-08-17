import React, { use } from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { getAllTracks, deleteTrack } from "../../services/trackService";
import { FadeLoader } from "react-spinners";

const TrackList = ({setFormIsShown, setTrackId, setCreated, setOnPlay, trackId}) => {
  const [isClicked, setIsClicked] = useState(false)
  const [tracks, setTracks] = useState([]);

  async function allTracks() {
    try {
      const allTracks = await getAllTracks();
      setTracks(allTracks);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    allTracks();
  }, []);

 const deleteTrackk = async (id) => {
  try {
    await deleteTrack(id)
    allTracks()
  } catch (err) {
    console.log(err)
  }
 }

 function handleClick(id){
  console.log("track clicked is " , id)
  setTrackId(id) 
  // setOnPlay(false)
 }

  return (
    <>
      <h1>All Tracks</h1>
      {tracks.length ? (
        tracks.map((track, index) => (
          <div key={index}>
            <h4>title: {track.title}</h4>
            <h4>artist: {track.artist}</h4>
            <button onClick={() => { handleClick(track._id);}}>Play</button>
            <button onClick={()=> { setTrackId(track._id);setFormIsShown(true);setCreated(true)}}>Edit</button>
            <button onClick={() => deleteTrackk(track._id)}>delete</button>
          </div>
        ))
      ) : (
        <FadeLoader color="#433d96ff"/>
      )}
    </>
  );
};

export default TrackList;
