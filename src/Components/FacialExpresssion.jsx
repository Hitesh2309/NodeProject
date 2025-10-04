// import React, { useEffect, useRef, useState } from 'react';
// import * as faceapi from 'face-api.js';
// import axios from 'axios';

// export default function FacialExpresssion() {
//     const videoRef = useRef();
//     const [modelsLoaded, setModelsLoaded] = useState(false);
//     const [expression, setExpression] = useState('No detection yet');
//      let [songs,setSongs]=useState([]);

//     // Load models and start video when component mounts
//     useEffect(() => {
//         const loadModels = async () => {
//             const MODEL_URL = '/models';  // Hardcoded path to models folder
//             console.log("Loading models from", MODEL_URL);
//             try {
//                 await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
//                 console.log("tinyFaceDetector loaded");
//                 await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
//                 console.log("faceExpressionNet loaded");
//                 setModelsLoaded(true);
//                 startVideo();
//             } catch (error) {
//                 console.error("Error loading models", error);
//             }
//         };

//         const startVideo = () => {
//             navigator.mediaDevices.getUserMedia({ video: true })
//                 .then((stream) => {
//                     if (videoRef.current) {
//                         videoRef.current.srcObject = stream;
//                         console.log("Video stream started");
//                     }
//                 })
//                 .catch((err) => console.error("Error accessing webcam: ", err));
//         };

//         loadModels();

//         // Cleanup on unmount
//         return () => {
//             if (videoRef.current && videoRef.current.srcObject) {
//                 videoRef.current.srcObject.getTracks().forEach(track => track.stop());
//             }
//         };
//     }, []);

//     // Function to detect expression once when button is clicked
//     const handleClick = async () => {
//         if (!modelsLoaded || !videoRef.current) {
//             console.error("Models not loaded or video not available");
//             return;
//         }

//         const options = new faceapi.TinyFaceDetectorOptions({
//             inputSize: 224,
//             scoreThreshold: 0.5
//         });

//         const detections = await faceapi
//             .detectSingleFace(videoRef.current, options)
//             .withFaceExpressions();

//         console.log("Detection result:", detections);

//         if (detections && detections.expressions) {
//             const expressions = detections.expressions;
//             const sorted = Object.entries(expressions).sort((a, b) => b[1] - a[1]);
//             const topExpression = sorted[0];
//             setExpression(`${topExpression[0]} (${(topExpression[1] * 100).toFixed(2)}%)`);
//         } else {
//             setExpression("No face detected");
//         }
//     };


//     let url = "http://localhost:3000/songs"

//     async function getSongs() {
//         let data = await axios.get(url)
//         setSongs(data.data)
//     }

//     useEffect(() => {
//         getSongs()
//     }, [])

//     let filterSongs = songs.filter((el) => el.mood == expression.split(" ")[0])
//     console.log("Filter:", filterSongs)

//     console.log(expression.split(" ")[0])
//     console.log(typeof (expression))

//     console.log(songs)

//     return (
//         <div style={{ textAlign: 'center', paddingTop: '20px' }}>
//             <h1>😃 Mood Detection</h1>
//             <video
//                 ref={videoRef}
//                 autoPlay
//                 muted
//                 width="720"
//                 height="560"
//                 style={{ borderRadius: '10px', marginBottom: '20px' }}
//             />
//             <br />
//             <button onClick={handleClick} style={{ padding: '10px 20px' }}>
//                 Detect Mood
//             </button>
//             <h2>Expression: {expression}</h2>

//             {filterSongs.map((el, i) => (
//                 <div key={i}>
//                     <p>{el.title}</p>
//                     <audio src={el.audioFile} controls></audio>
//                 </div>
//             ))}
//         </div>
//     );
// }


// 2222222222222222222222222222222222222222222222222222222222222222222222222222222222222 ai

// import React, { useEffect, useRef, useState } from 'react';
// import * as faceapi from 'face-api.js';
// import axios from 'axios';
// export default function FacialExpression() {
//     const videoRef = useRef();
//     const [modelsLoaded, setModelsLoaded] = useState(false);
//     const [expression, setExpression] = useState('No detection yet');
//     let [songs,setSongs]=useState([]);

//     // Load models and start video when component mounts
//     useEffect(() => {
//         const loadModels = async () => {
//             const MODEL_URL = '/models';  // Hardcoded path to models folder
//             console.log("Loading models from", MODEL_URL);
//             try {
//                 await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
//                 console.log("tinyFaceDetector loaded");
//                 await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
//                 console.log("faceExpressionNet loaded");
//                 setModelsLoaded(true);
//                 startVideo();
//             } catch (error) {
//                 console.error("Error loading models", error);
//             }
//         };

//         const startVideo = () => {
//             navigator.mediaDevices.getUserMedia({ video: true })
//                 .then((stream) => {
//                     if (videoRef.current) {
//                         videoRef.current.srcObject = stream;
//                         console.log("Video stream started");
//                     }
//                 })
//                 .catch((err) => console.error("Error accessing webcam: ", err));
//         };

//         loadModels();

//         // Cleanup on unmount
//         return () => {
//             if (videoRef.current && videoRef.current.srcObject) {
//                 videoRef.current.srcObject.getTracks().forEach(track => track.stop());
//             }
//         };
//     }, []);

//     // Function to detect expression once when button is clicked
//     const handleClick = async () => {
//         if (!modelsLoaded || !videoRef.current) {
//             console.error("Models not loaded or video not available");
//             return;
//         }

//         const options = new faceapi.TinyFaceDetectorOptions({
//             inputSize: 224,
//             scoreThreshold: 0.5
//         });

//         const detections = await faceapi
//             .detectSingleFace(videoRef.current, options)
//             .withFaceExpressions();

//         console.log("Detection result:", detections);

//         if (detections && detections.expressions) {
//             const expressions = detections.expressions;
//             const sorted = Object.entries(expressions).sort((a, b) => b[1] - a[1]);
//             const topExpression = sorted[0];
//             setExpression(`${topExpression[0]} (${(topExpression[1] * 100).toFixed(2)}%)`);
//         } else {
//             setExpression("No face detected");
//         }
//     };

//     let url="http://localhost:3000/songs"

//     async function getSongs(){
//         let data= await axios.get(url)
//         setSongs(data.data)
//     } 

//     useEffect(()=>{
//         getSongs()
//     },[])

//     let filterSongs=songs.filter((el)=>el.mood==expression.split(" ")[0])
//     console.log("Filter:",filterSongs)

//     console.log(expression.split(" ")[0])
//     console.log(typeof(expression))

//     console.log(songs)
//     return (
//         <div style={{ textAlign: 'center', paddingTop: '20px' }}>
//             <h1>😃 Mood Detection</h1>
//             <video
//                 ref={videoRef}
//                 autoPlay
//                 muted
//                 width="720"
//                 height="560"
//                 style={{ borderRadius: '10px', marginBottom: '20px' }}
//             />
//             <br />
//             <button onClick={handleClick} style={{ padding: '10px 20px' }}>
//                 Detect Mood
//             </button>
//             <h2>Expression: {expression}</h2>

//             {filterSongs.map((el,i)=>(
//                 <div key={i}> 
//                 <p>{el.title}</p>
//                 <audio src={el.audiofile} controls></audio>
//                 </div>
//             ))}
//         </div>
//     );
// }





import React, { useEffect, useRef, useState } from 'react';
import * as faceapi from 'face-api.js';
import axios from 'axios';
import './FacialExpression.css'

export default function FacialExpression() {
    const videoRef = useRef();
    const currentAudioRef = useRef(null); // Ref to track currently playing audio
    const [modelsLoaded, setModelsLoaded] = useState(false);
    const [expression, setExpression] = useState('No detection yet');
    const [songs, setSongs] = useState([]);

    // Load models and start webcam
    useEffect(() => {
        const loadModels = async () => {
            const MODEL_URL = '/models';
            try {
                await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
                await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
                setModelsLoaded(true);
                startVideo();
            } catch (error) {
                console.error("Error loading models", error);
            }
        };

        const startVideo = () => {
            navigator.mediaDevices.getUserMedia({ video: true })
                .then((stream) => {
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                    }
                })
                .catch((err) => console.error("Error accessing webcam: ", err));
        };

        loadModels();

        // Cleanup on unmount
        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                videoRef.current.srcObject.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    // Detect expression on button click
    const handleClick = async () => {
        if (!modelsLoaded || !videoRef.current) {
            console.error("Models not loaded or video not available");
            return;
        }

        const options = new faceapi.TinyFaceDetectorOptions({
            inputSize: 224,
            scoreThreshold: 0.5
        });

        const detections = await faceapi
            .detectSingleFace(videoRef.current, options)
            .withFaceExpressions();

        if (detections && detections.expressions) {
            const expressions = detections.expressions;
            const sorted = Object.entries(expressions).sort((a, b) => b[1] - a[1]);
            const topExpression = sorted[0];
            setExpression(`${topExpression[0]} (${(topExpression[1] * 100).toFixed(2)}%)`);
        } else {
            setExpression("No face detected");
        }
    };

    // Fetch songs from API
    const url = "http://localhost:3000/songs";
    const getSongs = async () => {
        try {
            const data = await axios.get(url);
            setSongs(data.data);
        } catch (err) {
            console.error("Error fetching songs:", err);
        }
    };

    useEffect(() => {
        getSongs();
    }, []);

    // Extract just the mood (e.g., "happy" from "happy (98%)")
    const detectedMood = expression.split(" ")[0];

    // Filter songs based on detected mood
    const filterSongs = songs.filter((el) => el.mood === detectedMood);

    return (
        <div className='facial-container'>
            <h1>😃 Mood Detection</h1>
            <div className='firstdiv'>
                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    width="50%"
                    height="100%"
                    style={{ borderRadius: '10px', marginBottom: '20px' }}
                />

                <div className='first2'>
                    <h1>Live Mood Detection</h1>
                    <p>
                        Your current mood is being analyzed in real-time.Enjoy music tailored to your feelings.
                    </p>
                    <button>
                    <div className='spin'>Start Listening</div> </button>
                    <button onClick={handleClick} style={{ padding: '10px 20px' }}>
                        Detect Mood
                    </button>
                    <hr />
                    <h2 className='expression'>Expression:- <p> {expression} </p> </h2>
                </div>
            </div>

            <br />



            <div>



                {filterSongs.length === 0 && <p>No songs available for this mood.</p>}

                {filterSongs.map((el, index) => (
                    <div key={index}>
                        <p>{el.title}</p>
                        <audio
                            src={el.audiofile}
                            controls
                            onPlay={(e) => {
                                if (currentAudioRef.current && currentAudioRef.current !== e.target) {
                                    currentAudioRef.current.pause();
                                }
                                currentAudioRef.current = e.target;
                            }}
                        ></audio>
                    </div>
                ))}
            </div>
        </div>
    );
}
