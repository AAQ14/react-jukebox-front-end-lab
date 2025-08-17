import React from "react";
import { useState, useEffect } from "react";
import { create, trackDetails, update } from "../../services/trackService";

const TrackForm = ({ setFormIsShown, trackId, created, setCreated}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    artist: "",
  });
  console.log(trackId);

  const getTrackDetails = async () => {
    try {
      const details = await trackDetails(trackId);
      setFormData(details);
    } catch (err) {
      console.log(err);
    }
  };

  if(created){
    useEffect(() => {
    getTrackDetails();
  }, []);
  }
  

  const handleChange = (evt) => {
    setFormData({ ...formData, [evt.target.name]: evt.target.value });
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    let res;
    if (created) {
      res = await update(trackId, formData);
      setCreated(false)
    } else {
      res = await create(formData);
    }

    if (res.status === 201 || res.status === 200) {
      setFormIsShown(false);
    }

    setIsSubmitting(false);
  };

  const backBtnClicked = () => {
    setFormIsShown(false);
  };

  console.log("this is the form data", formData);

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">title: </label>
        <input
          name="title"
          onChange={handleChange}
          value={formData.title}
        ></input>

        <label htmlFor="artist">artist: </label>
        <input
          name="artist"
          onChange={handleChange}
          value={formData.artist}
        ></input>

        <button type="submit">submit</button>
      </form>

      <button onClick={backBtnClicked}>BACK</button>
    </>
  );
};

export default TrackForm;
