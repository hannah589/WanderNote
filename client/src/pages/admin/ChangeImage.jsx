// import useState, useSelector, useDispatch
import { useState, useEffect } from "react";
import { useAdmin } from "../../context/AdminContext";
import Button from "../../components/Button";

function ChangeImage(){
  const { heroImage, imageList, fetchImageList, fetchImageURL } = useAdmin();

  // State to store image selected
  const [selectedImage, setSelectedImage] = useState("");
  const [message, setMessage] = useState('');

  //fetch Image list when page load
  useEffect(() => {
    fetchImageList();
  }, []);

  // handle change function
  function handleChange(e) {
    setSelectedImage(e.target.value)
    setMessage('')
  }

  // Set up the function to change the image
  async function changeFile(e) {
  e.preventDefault();

  console.log("Selected filename:", selectedImage);

  if (!selectedImage) return;

  try {
    const result = await fetchImageURL(selectedImage);

    console.log("Returned image URL:", result);
    console.log("Context hero image:", heroImage);

    setMessage('Hero image successfully changed');
  } catch (err) {
    setMessage(err.message || 'Image change failed');
    console.log('Error changing image', err);
  }
}

  return (
    <>
      <div className="headingContainer">
        <h2>Change Hero Image</h2>
      </div>
      <div className="container">
        <div className="input-group">
          <label htmlFor="fileList">Select Image:</label>
          <select 
            id="fileList" 
            value={selectedImage} 
            onChange={handleChange}
          >
            <option value="">--- Please select and image ---</option>
            {imageList.map((imageName) => (
              <option 
                key={imageName} 
                value={imageName}
              >
                {imageName}
              </option>
            ))}
          </select>
        </div>
        <div>
          <h3>Current Image</h3>
          {heroImage && <img src={heroImage} alt="Current hero image" />}
        </div>
        <div>
          <h3>Selected Image</h3>
          {selectedImage}
        </div>
          
          {message && <p>{message}</p>}
        <div className="btnContainer">
          <Button onClick={changeFile}>Change Image</Button>
        </div>
      </div>
    </>
  );
};
export default ChangeImage;