import React from 'react'
import { getAllTracks } from '../../services/trackService'
import { useState, useEffect } from 'react'

export const NowPlaying = ({trackId}) => {

    const [track,setTrack] = useState({
        title: '',
        artist: ''
    })

    async function getPlayedOne() {
        try {
            const allTracks = await getAllTracks()
            const track = allTracks.find(track => track._id == trackId)
            console.log(track)
            setTrack(track)
            // track._id != trackId ? setTrack(track) : track
            
        } catch (err) {
            console.log(err)
        }
    }

    useEffect(()=>{
        getPlayedOne()
    }, [])
    
  return (
    <>
    <h3>Now playing: </h3>
    <p>title: {track.title}</p>
    <p>artist: {track.artist}</p>
    </>
  )
}
