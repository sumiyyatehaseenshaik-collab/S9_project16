import { useState } from "react";
import "./App.css";

const imageUrls = [
"https://i.pinimg.com/736x/3b/cb/fb/3bcbfbbc0f0eaf4593df3f24680734a1.jpg",
"https://i.pinimg.com/736x/af/44/cf/af44cfeb9033b43d7b45f07dde22539a.jpg",
"https://i.pinimg.com/736x/e1/c3/4b/e1c34b62d8b8a1778aa3a15c9b1276c1.jpg",
"https://i.pinimg.com/736x/e3/4e/6f/e34e6f9b1a92d808f9926e779da3f132.jpg",
"https://i.pinimg.com/1200x/5f/6a/8d/5f6a8d2d72bd9efd250fe4609c8b8d80.jpg",
"https://i.pinimg.com/736x/20/2d/fe/202dfe8e8b7e9aa99381a20b914d4e82.jpg",
"https://i.pinimg.com/736x/33/5f/09/335f09dd3457a39a0415256879d77b87.jpg",
"https://i.pinimg.com/736x/56/89/a8/5689a8f12b6bcffa6561e39bf4767ec1.jpg",
"https://i.pinimg.com/736x/27/0d/d0/270dd0149eae7857cbba7d8dba2c64a3.jpg",
"https://i.pinimg.com/736x/6c/6a/0e/6c6a0eee4b9eda6270142b679b8c0dce.jpg",
"https://i.pinimg.com/1200x/c4/70/45/c47045702baf545343f3314d4423d9fb.jpg",
"https://i.pinimg.com/1200x/81/e0/b8/81e0b830fb5e41b7351cdcbcbc49d2aa.jpg",
"https://i.pinimg.com/736x/12/a8/bf/12a8bf13000e7f2f610aac79a3b933df.jpg",
"https://i.pinimg.com/736x/f3/06/db/f306db20e163ce50f948189f07b464d9.jpg",
"https://i.pinimg.com/1200x/c4/0f/0b/c40f0b87351c5e331ae0a604dea58d6f.jpg",
"https://i.pinimg.com/1200x/37/68/77/376877745bbad895f65cf06e2d33bf03.jpg",
"https://i.pinimg.com/736x/c8/3d/7c/c83d7ce88edc1b10d39ea11c4c7b7388.jpg",
"https://i.pinimg.com/736x/d0/56/0c/d0560c68bc28e7beb5661fa77f2f32ed.jpg",
"https://i.pinimg.com/736x/df/3d/63/df3d635e1ce1365f9023b6daf67cb54b.jpg",
"https://i.pinimg.com/736x/89/43/a3/8943a3222e5989a9b92b9380c7f5f9ff.jpg"
];

function App() {

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const radius = 40;

  return (
    <div className="container">

      {/* Heading */}
      <h1 className="title">JUJUTSU KAISEN HERO ORBIT</h1>

      {/* Overlay */}
      {selectedIdx !== null && (
        <div className="overlay" onClick={() => setSelectedIdx(null)} />
      )}

      {/* Rotating stage */}
      <div className={`main-stage ${selectedIdx !== null ? "paused" : ""}`}>

        {imageUrls.map((url, index) => {

          const angle = (index / imageUrls.length) * 2 * Math.PI;
          const x = 50 + radius * Math.cos(angle);
          const y = 50 + radius * Math.sin(angle);

          return (
            <div
              key={index}
              className="image-card"
              style={{
                left: `${x}%`,
                top: `${y}%`
              }}
              onClick={() => setSelectedIdx(index)}
            >
              <div className="image-wrapper">
                <img src={url} alt={`Anime hero ${index}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Focused image OUTSIDE stage */}
      {selectedIdx !== null && (
        <div className="focused-image">
          <img src={imageUrls[selectedIdx]} alt="Selected character" />
        </div>
      )}

    </div>
  );
}

export default App;